import {
  pgTable,
  pgEnum,
  text,
  timestamp,
  uuid,
  integer,
  index,
  check,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";
import { labOrders } from "./lab-orders";

export const labWorkTypeEnum = pgEnum("lab_work_type", [
  "crown",
  "bridge",
  "implant",
  "denture",
  "veneer",
  "orthodontic_appliance",
  "repair",
  "whitening_kit",
  "other",
]);

export const labOrderItems = pgTable(
  "lab_order_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    labOrderId: uuid("lab_order_id")
      .notNull()
      .references(() => labOrders.id, {
        onDelete: "cascade",
      }),

    workType: labWorkTypeEnum("work_type").notNull(),

    description: text("description"),

    quantity: integer("quantity").notNull().default(1),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("lab_order_items_order_id_idx").on(table.labOrderId),

    check("lab_order_items_quantity_positive", sql`${table.quantity} > 0`),
  ],
);
