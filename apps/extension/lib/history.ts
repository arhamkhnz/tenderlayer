import { storage } from "wxt/utils/storage";
import { z } from "zod";

import { withStorageRetry } from "./storage-retry";

export const submissionSchema = z.object({
  referenceNumber: z.string().trim().min(1),
  submittedAt: z.iso.datetime({ offset: true }),
  bidId: z.string().optional(),
  name: z.string().optional(),
  organization: z.string().optional(),
  installationId: z.string().optional(),
});

export type Submission = z.infer<typeof submissionSchema>;

const legacy = storage.defineItem<Submission[]>("local:submissions");
const channelName = "tracker-history";
let connection: Promise<IDBDatabase> | undefined;

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("tenderlayer-tracker", 1);
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore("submissions");
      store.createIndex("submittedAt", "submittedAt");
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      db.onclose = db.onversionchange = () => {
        connection = undefined;
        db.close();
      };
      resolve(db);
    };
  });
}

// Queue all lookups and inserts inside one transaction so overlapping restores and
// live confirmations cannot overwrite each other. Older records may lack an organization.
function merge(db: IDBDatabase, records: Submission[]) {
  const groups = new Map<string, Map<string, Submission>>();
  for (const record of records) {
    const reference = record.referenceNumber.toUpperCase();
    const organization = record.organization?.trim().toLowerCase() ?? "";
    const group = groups.get(reference) ?? new Map<string, Submission>();
    if (!group.has(organization)) group.set(organization, record);
    groups.set(reference, group);
  }

  return new Promise<number>((resolve, reject) => {
    const tx = db.transaction("submissions", "readwrite", { durability: "strict" });
    const store = tx.objectStore("submissions");
    let added = 0;
    tx.onabort = () => reject(tx.error ?? new Error("History update aborted"));
    tx.oncomplete = () => resolve(added);
    for (const [reference, group] of groups) {
      const existing = store.getAllKeys(IDBKeyRange.bound([reference], [reference, []]));
      existing.onsuccess = () => {
        const organizations = new Set(existing.result.map((key) => (key as string[])[1]));
        if (organizations.has("")) return;
        for (const [organization, record] of group) {
          if (organizations.has(organization) || (!organization && (organizations.size || group.size > 1))) continue;
          store.add({ ...record, submittedAt: new Date(record.submittedAt).toISOString() }, [reference, organization]);
          added++;
        }
      };
    }
  });
}

async function initialize() {
  const db = await openDatabase();
  try {
    const previous = await legacy.getValue();
    if (previous !== null) {
      const records = submissionSchema.array().parse(previous);
      await merge(db, records);
      // A restart between commit and removal safely repeats the merge.
      await legacy.removeValue().catch(() => console.warn("Tracker will retry previous history cleanup on restart."));
    }
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}

function database() {
  connection ??= initialize().catch((error) => {
    connection = undefined;
    throw error;
  });
  return connection;
}

export function watchSubmissions(onChange: () => void) {
  const channel = new BroadcastChannel(channelName);
  channel.onmessage = onChange;
  return () => channel.close();
}

export async function mergeSubmissions(records: Submission[]) {
  const added = await withStorageRetry(async () => merge(await database(), records));
  if (added) {
    const channel = new BroadcastChannel(channelName);
    channel.postMessage("changed");
    channel.close();
  }
  return added;
}

export function loadSubmissions(day?: Date) {
  return withStorageRetry(async () => {
    const db = await database();
    const store = db.transaction("submissions").objectStore("submissions");
    const range =
      day &&
      IDBKeyRange.bound(
        new Date(day.getFullYear(), day.getMonth(), day.getDate()).toISOString(),
        new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1).toISOString(),
        false,
        true,
      );
    const request = store.index("submittedAt").getAll(range);
    const count = store.count();
    return new Promise<{ records: Submission[]; total: number }>((resolve, reject) => {
      store.transaction.onabort = () => reject(store.transaction.error);
      store.transaction.oncomplete = () => resolve({ records: request.result.reverse(), total: count.result });
    });
  });
}
