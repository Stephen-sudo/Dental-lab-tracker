import {
  pgTable,
  unique,
  uuid,
  timestamp,
  text,
  pgEnum,
} from "drizzle-orm/pg-core";
import { companies } from "./companies";
import { users } from "./users";

export const companyRoleEnum = pgEnum("company_role", ["adminstrator"]);

export const comapnyMembers = pgTable(
  "company_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    companyId: text("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: companyRoleEnum("role").notNull().default("adminstrator"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [unique().on(table.companyId, table.userId)],
);
