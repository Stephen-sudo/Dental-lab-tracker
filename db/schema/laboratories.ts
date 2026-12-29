import { pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

import { companies } from "./companies";

export const laboratories = pgTable(
  "laboratories",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id),

    name: text("name").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    unique("laboratories_company_id_name_unique").on(
      table.companyId,
      table.name,
    ),

    unique("laboratories_company_id_id_unique").on(table.companyId, table.id),
  ],
);
