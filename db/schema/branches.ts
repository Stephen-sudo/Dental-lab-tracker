import { pgTable, uuid, timestamp, text, unique } from "drizzle-orm/pg-core";

import { companies } from "./companies";

export const branches = pgTable(
  "branches",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),

    name: text("name").notNull(),
    address: text("address").notNull(),
    postcode: text("postcode").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    unique("branches_company_id_id_unique").on(table.companyId, table.id),
  ],
);
