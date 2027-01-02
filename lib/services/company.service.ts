import "server-only";

import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { companies, companyMembers, users } from "@/db/schema";
import {
  companySchema,
  type CompanyFormValues,
} from "@/lib/validations/company.schema";
import { getCurrentUserCompanyMemberships } from "./membership.service";
export async function createCompany(input: CompanyFormValues) {
  const validatedInput = companySchema.parse(input);
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to create a company.");
  }
  const existingMemberships = await getCurrentUserCompanyMemberships();
  if (existingMemberships.length > 0) {
    throw new Error("You are already a member of a company.");
  }

  const clerkUser = await currentUser();

  if (!clerkUser) {
    throw new Error("Unable to retrieve your user profile.");
  }

  const email = clerkUser.primaryEmailAddress?.emailAddress;

  if (!email) {
    throw new Error("Your account must have a verified email address.");
  }

  const name = clerkUser.fullName ?? clerkUser.firstName ?? email;
  const client = await clerkClient();

  let organizationId: string | undefined;
  let companyId: string | undefined;

  try {
    const organization = await client.organizations.createOrganization({
      name: validatedInput.name,
      createdBy: userId,
    });

    organizationId = organization.id;

    const [company] = await db
      .insert(companies)
      .values({
        name: validatedInput.name,
        clerkOrganizationId: organization.id,
      })
      .returning({
        id: companies.id,
      });

    companyId = company.id;

    const [existingUser] = await db
      .select({
        id: users.id,
        clerkUserId: users.clerkUserId,
      })
      .from(users)
      .where(eq(users.clerkUserId, userId))
      .limit(1);

    let internalUserId: string;

    if (existingUser) {
      internalUserId = existingUser.id;
    } else {
      const [newUser] = await db
        .insert(users)
        .values({
          name,
          email,
          clerkUserId: userId,
        })
        .returning({
          id: users.id,
        });

      internalUserId = newUser.id;
    }

    await db.insert(companyMembers).values({
      companyId: company.id,
      userId: internalUserId,
      role: "administrator",
    });

    return {
      success: true,
      companyId: company.id,
      organizationId: organization.id,
    };
  } catch (error) {
    if (companyId) {
      await db
        .delete(companies)
        .where(eq(companies.id, companyId))
        .catch((cleanupError) => {
          console.error("Company cleanup failed:", cleanupError);
        });
    }

    if (organizationId) {
      await client.organizations
        .deleteOrganization(organizationId)
        .catch((cleanupError) => {
          console.error("Clerk organization cleanup failed:", cleanupError);
        });
    }

    throw error;
  }
}
