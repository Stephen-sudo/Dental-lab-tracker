import { z } from "zod";

export const companySchema = z.object({
  name: z
    .string()
    .trim()
    .min(5, "Company name must contain at least 5 characters.")
    .max(50, "Company name cannot exceed 50 characters."),
});

export type CompanyFormValues = z.infer<typeof companySchema>;
