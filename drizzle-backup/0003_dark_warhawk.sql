ALTER TABLE "branch_members" DROP CONSTRAINT "branch_members_company_branch_fk";
--> statement-breakpoint
ALTER TABLE "branch_members" DROP CONSTRAINT "branch_members_company_user_fk";
--> statement-breakpoint
ALTER TABLE "branch_members" ADD CONSTRAINT "branch_members_company_branch_fk" FOREIGN KEY ("company_id","branch_id") REFERENCES "public"."branches"("company_id","id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "branch_members" ADD CONSTRAINT "branch_members_company_user_fk" FOREIGN KEY ("company_id","user_id") REFERENCES "public"."company_members"("company_id","user_id") ON DELETE cascade ON UPDATE no action;