import { pgTable, unique, uuid, timestamp, pgEnum } from "drizzle-orm/pg-core";

import { companies } from "./companies";
import { users } from "./users";

export const companyRoleEnum = pgEnum("company_role", ["administrator"]);

export const companyMembers = pgTable(
  "company_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),

    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    role: companyRoleEnum("role").notNull().default("administrator"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    unique("company_members_company_id_user_id_unique").on(
      table.companyId,
      table.userId,
    ),
  ],
);
