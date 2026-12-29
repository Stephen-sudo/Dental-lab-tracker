import {
  pgTable,
  text,
  timestamp,
  unique,
  date,
  uuid,
} from "drizzle-orm/pg-core";

import { companies } from "./companies";

export const patients = pgTable(
  "patients",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id),

    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    dateOfBirth: date("date_of_birth").notNull(),

    patientReference: text("patient_reference"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    unique("patients_company_id_patient_reference_unique").on(
      table.companyId,
      table.patientReference,
    ),

    unique("patients_company_id_id_unique").on(table.companyId, table.id),
  ],
);
