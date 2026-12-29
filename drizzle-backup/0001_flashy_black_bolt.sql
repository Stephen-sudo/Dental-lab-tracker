ALTER TABLE "lab_orders" DROP CONSTRAINT "lab_orders_branch_id_branches_id_fk";
--> statement-breakpoint
ALTER TABLE "lab_orders" DROP CONSTRAINT "lab_orders_laboratory_id_laboratories_id_fk";
--> statement-breakpoint
ALTER TABLE "lab_orders" DROP CONSTRAINT "lab_orders_dentist_id_dentists_id_fk";
--> statement-breakpoint
ALTER TABLE "lab_orders" DROP CONSTRAINT "lab_orders_patient_id_patients_id_fk";
--> statement-breakpoint
ALTER TABLE "lab_orders" ADD CONSTRAINT "lab_orders_company_branch_fk" FOREIGN KEY ("company_id","branch_id") REFERENCES "public"."branches"("company_id","id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lab_orders" ADD CONSTRAINT "lab_orders_company_patient_fk" FOREIGN KEY ("company_id","patient_id") REFERENCES "public"."patients"("company_id","id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lab_orders" ADD CONSTRAINT "lab_orders_company_dentist_fk" FOREIGN KEY ("company_id","dentist_id") REFERENCES "public"."dentists"("company_id","id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lab_orders" ADD CONSTRAINT "lab_orders_company_laboratory_fk" FOREIGN KEY ("company_id","laboratory_id") REFERENCES "public"."laboratories"("company_id","id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "branches" ADD CONSTRAINT "branches_company_id_id_unique" UNIQUE("company_id","id");--> statement-breakpoint
ALTER TABLE "dentists" ADD CONSTRAINT "dentists_company_id_id_unique" UNIQUE("company_id","id");--> statement-breakpoint
ALTER TABLE "patients" ADD CONSTRAINT "patients_company_id_id_unique" UNIQUE("company_id","id");--> statement-breakpoint
ALTER TABLE "laboratories" ADD CONSTRAINT "laboratories_company_id_id_unique" UNIQUE("company_id","id");