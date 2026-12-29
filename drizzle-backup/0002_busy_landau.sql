ALTER TABLE "branch_members" DROP CONSTRAINT "branch_members_branch_id_branches_id_fk";
--> statement-breakpoint
ALTER TABLE "branch_members" DROP CONSTRAINT "branch_members_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "branch_members" ADD COLUMN "company_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "branch_members" ADD CONSTRAINT "branch_members_company_branch_fk" FOREIGN KEY ("company_id","branch_id") REFERENCES "public"."branches"("company_id","id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "branch_members" ADD CONSTRAINT "branch_members_company_user_fk" FOREIGN KEY ("company_id","user_id") REFERENCES "public"."company_members"("company_id","user_id") ON DELETE no action ON UPDATE no action;