import { pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

import { companies } from "./companies";

export const laboratories = pgTable(
  "laboratories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    companyId: uuid("company_id")
      .references(() => companies.id)
      .notNull(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [unique().on(table.companyId, table.name)],
);
