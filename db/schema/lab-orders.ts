import {
  pgTable,
  text,
  date,
  pgEnum,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import { laboratories } from "./laboratories";
import { dentists } from "./dentists";
import { companies } from "./companies";
import { patients } from "./patients";
import { users } from "./users";
import { branches } from "./branches";

export const labOrderStatusEnum = pgEnum("lab_order_status", [
  "pending",
  "sent",
  "in_progress",
  "completed",
  "due",
]);

export const labOrders = pgTable("lab_orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id")
    .references(() => companies.id)
    .notNull(),
  laboratoryId: uuid("laboratory_id")
    .references(() => laboratories.id)
    .notNull(),
  dentistId: uuid("dentist_id")
    .references(() => dentists.id)
    .notNull(),
  patientId: uuid("patient_id")
    .references(() => patients.id)
    .notNull(),
  branchId: uuid("branch_id")
    .references(() => branches.id)
    .notNull(),
  createdBy: uuid("created_by")
    .references(() => users.id)
    .notNull(),
  sentAt: timestamp("sent_at"),
  notes: text("notes"),
  expectedAt: date("expected_at"),
  receivedAt: timestamp("received_at"),
  status: labOrderStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
