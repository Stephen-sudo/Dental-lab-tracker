"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  companySchema,
  type CompanyFormValues,
} from "@/lib/validations/company.schema";
import { createCompanyAction } from "@/lib/actions/company.actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CreateCompanyForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: "",
    },
  });

  async function onSubmit(values: CompanyFormValues) {
    setServerError(null);

    try {
      const result = await createCompanyAction(values);

      if (!result.success) {
        setServerError(
          result.error ?? "Something went wrong. Please try again.",
        );
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">Dental practice name</Label>

        <Input
          id="name"
          placeholder="e.g. Bright Smile Dental Practice"
          {...register("name")}
          disabled={isSubmitting}
        />

        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        className="w-full bg-[#2563EB] hover:bg-[#1D4ED8]"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating practice..." : "Create practice"}
      </Button>
    </form>
  );
}
