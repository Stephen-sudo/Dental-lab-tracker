import {
  pgTable,
  pgEnum,
  text,
  timestamp,
  uuid,
  integer,
} from "drizzle-orm/pg-core";

import { labOrders } from "./lab-orders";

export const labWorkTypeEnum = pgEnum("lab_work_type", [
  "crown",
  "bridge",
  "implant",
  "dentures",
  "veneers",
  "whitening-kit",
]);

export const labOrderItems = pgTable("lab_order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  labOrderId: uuid("lab_order_id")
    .references(() => labOrders.id, { onDelete: "cascade" })
    .notNull(),
  workType: labWorkTypeEnum("work_type").notNull(),
  description: text("description"),
  quantity: integer("quantity").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
