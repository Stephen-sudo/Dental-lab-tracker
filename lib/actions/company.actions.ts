"use server";

import { createCompany } from "@/lib/services/company.service";
import {
  companySchema,
  type CompanyFormValues,
} from "@/lib/validations/company.schema";

export async function createCompanyAction(input: CompanyFormValues) {
  // 1. Validate the incoming form data
  const validatedInput = companySchema.safeParse(input);

  if (!validatedInput.success) {
    return {
      success: false,
      error:
        validatedInput.error.issues[0]?.message ?? "Invalid company details.",
    };
  }

  try {
    // 2. Call the company service
    const result = await createCompany(validatedInput.data);

    // 3. Return the result to the frontend
    return {
      success: true,
      companyId: result.companyId,
      organizationId: result.organizationId,
    };
  } catch (error) {
    console.error("Company creation failed:", error);

    return {
      success: false,
      error:
        "Something went wrong while creating your company. Please try again.",
    };
  }
}
