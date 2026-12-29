import {
  pgTable,
  unique,
  uuid,
  timestamp,
  pgEnum,
  foreignKey,
} from "drizzle-orm/pg-core";

import { branches } from "./branches";
import { companyMembers } from "./company-members";

export const branchRoleEnum = pgEnum("branch_role", [
  "manager",
  "receptionist",
  "dentist",
]);

export const branchMembers = pgTable(
  "branch_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    companyId: uuid("company_id").notNull(),

    branchId: uuid("branch_id").notNull(),

    userId: uuid("user_id").notNull(),

    role: branchRoleEnum("role").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    unique("branch_members_branch_id_user_id_unique").on(
      table.branchId,
      table.userId,
    ),

    foreignKey({
      name: "branch_members_company_branch_fk",
      columns: [table.companyId, table.branchId],
      foreignColumns: [branches.companyId, branches.id],
    }).onDelete("cascade"),

    foreignKey({
      name: "branch_members_company_user_fk",
      columns: [table.companyId, table.userId],
      foreignColumns: [companyMembers.companyId, companyMembers.userId],
    }).onDelete("cascade"),
  ],
);
