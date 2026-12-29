import { laboratories } from "./laboratories";
import {
  pgTable,
  text,
  index,
  pgEnum,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { labOrders } from "./lab-orders";
import { users } from "./users";

export const labOrderEventTypeEnum = pgEnum("lab_order_event_type", [
  "created",
  "sent",
  "status_changed",
  "ready_for_collection",
  "received",
  "cancelled",
  "note_added",
]);

export const labOrderEvents = pgTable(
  "lab_order_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    labOrderId: uuid("lab_order_id")
      .notNull()
      .references(() => labOrders.id, { onDelete: "cascade" }),

    laboratoryId: uuid("laboratory_id")
      .notNull()
      .references(() => laboratories.id, { onDelete: "cascade" }),

    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    eventType: labOrderEventTypeEnum("event_type").notNull(),

    description: text("description"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("lab_order_events_order_id_idx").on(table.labOrderId)],
);
