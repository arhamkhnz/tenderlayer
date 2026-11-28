import { and, eq, isNull, sql } from "drizzle-orm";

import { getDatabase } from "@db/client";
import { organizations } from "@db/schema/organizations";
import type { DeleteOrganizationInput } from "@shared/schemas/organizations";

export function deleteOrganization({ organizationId }: DeleteOrganizationInput) {
  const timestamp = sql`(unixepoch() * 1000)`;
  const result = getDatabase()
    .update(organizations)
    .set({ deletedAt: timestamp, updatedAt: timestamp, revision: sql`${organizations.revision} + 1` })
    .where(and(eq(organizations.id, organizationId), isNull(organizations.deletedAt)))
    .run();

  return result.changes === 1;
}
