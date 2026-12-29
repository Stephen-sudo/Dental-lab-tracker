import { pgTable, text, timestamp, uuid, unique } from "drizzle-orm/pg-core";

import { companies } from "./companies";

export const dentists = pgTable(
  "dentists",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id),

    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    email: text("email"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    unique("dentists_company_id_id_unique").on(table.companyId, table.id),
  ],
);
