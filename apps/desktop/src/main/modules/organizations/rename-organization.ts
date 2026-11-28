import { and, eq, isNull, ne, sql } from "drizzle-orm";

import { getDatabase } from "@db/client";
import { organizations } from "@db/schema/organizations";
import type { SaveOrganizationResult } from "@shared/contracts/organizations";
import type { RenameOrganizationInput } from "@shared/schemas/organizations";

export function renameOrganization({ organizationId, name }: RenameOrganizationInput): SaveOrganizationResult {
  return getDatabase().transaction<SaveOrganizationResult>(
    (transaction) => {
      const scope = and(eq(organizations.id, organizationId), isNull(organizations.deletedAt));
      const organization = transaction.select({ name: organizations.name }).from(organizations).where(scope).get();
      if (!organization) return { ok: false, fieldErrors: [], formError: "This organization is no longer available." };
      if (organization.name === name) return { ok: true, organizationId };

      const existing = transaction
        .select({ id: organizations.id })
        .from(organizations)
        .where(
          and(
            isNull(organizations.deletedAt),
            ne(organizations.id, organizationId),
            sql`lower(${organizations.name}) = lower(${name})`,
          ),
        )
        .get();

      if (existing) {
        return {
          ok: false,
          fieldErrors: [{ field: "name", message: "An organization with this name already exists" }],
        };
      }

      transaction
        .update(organizations)
        .set({ name, updatedAt: sql`(unixepoch() * 1000)`, revision: sql`${organizations.revision} + 1` })
        .where(scope)
        .run();

      return { ok: true, organizationId };
    },
    { behavior: "immediate" },
  );
}
