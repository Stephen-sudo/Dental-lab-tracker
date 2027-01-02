import "server-only";

import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { companyMembers, companies, users } from "@/db/schema";

export async function getCurrentUserCompanyMemberships() {
  // 1. Get the currently authenticated Clerk user
  const { userId } = await auth();

  if (!userId) {
    return [];
  }

  // 2. Find the user's company memberships
  const memberships = await db
    .select({
      companyId: companyMembers.companyId,
      companyName: companies.name,
      organizationId: companies.clerkOrganizationId,
      role: companyMembers.role,
    })
    .from(companyMembers)
    .innerJoin(users, eq(companyMembers.userId, users.id))
    .innerJoin(companies, eq(companyMembers.companyId, companies.id))
    .where(eq(users.clerkUserId, userId));

  return memberships;
}
