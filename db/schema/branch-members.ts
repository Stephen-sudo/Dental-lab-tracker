import {
  pgTable,
  unique,
  uuid,
  timestamp,
  text,
  pgEnum,
} from "drizzle-orm/pg-core";
import { branches } from "./branches";
import { users } from "./users";

export const branchRoleEnum = pgEnum("branch_role", [
  "manager",
  "receptionist",
  "dentist",
]);

export const branchMembers = pgTable(
  "branch_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    branchId: text("branch_id")
      .notNull()
      .references(() => branches.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: branchRoleEnum("role").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [unique().on(table.branchId, table.userId)],
);
