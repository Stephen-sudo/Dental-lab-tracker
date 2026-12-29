import {
  pgTable,
  text,
  date,
  pgEnum,
  timestamp,
  uuid,
  unique,
  foreignKey,
} from "drizzle-orm/pg-core";

import { laboratories } from "./laboratories";
import { dentists } from "./dentists";
import { companies } from "./companies";
import { patients } from "./patients";
import { users } from "./users";
import { branches } from "./branches";

export const labOrderStatusEnum = pgEnum("lab_order_status", [
  "draft",
  "sent",
  "in_progress",
  "ready_for_collection",
  "received",
  "cancelled",
]);

export const labOrders = pgTable(
  "lab_orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id),

    branchId: uuid("branch_id").notNull(),

    laboratoryId: uuid("laboratory_id").notNull(),

    dentistId: uuid("dentist_id").notNull(),

    patientId: uuid("patient_id").notNull(),

    createdBy: uuid("created_by")
      .notNull()
      .references(() => users.id),

    orderNumber: text("order_number").notNull(),

    sentAt: timestamp("sent_at"),

    notes: text("notes"),

    expectedAt: date("expected_at"),

    receivedAt: timestamp("received_at"),

    status: labOrderStatusEnum("status").default("draft").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    unique("lab_orders_company_id_order_number_unique").on(
      table.companyId,
      table.orderNumber,
    ),

    foreignKey({
      name: "lab_orders_company_branch_fk",
      columns: [table.companyId, table.branchId],
      foreignColumns: [branches.companyId, branches.id],
    }),

    foreignKey({
      name: "lab_orders_company_patient_fk",
      columns: [table.companyId, table.patientId],
      foreignColumns: [patients.companyId, patients.id],
    }),

    foreignKey({
      name: "lab_orders_company_dentist_fk",
      columns: [table.companyId, table.dentistId],
      foreignColumns: [dentists.companyId, dentists.id],
    }),

    foreignKey({
      name: "lab_orders_company_laboratory_fk",
      columns: [table.companyId, table.laboratoryId],
      foreignColumns: [laboratories.companyId, laboratories.id],
    }),
  ],
);
