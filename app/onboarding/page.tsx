import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { getCurrentUserCompanyMemberships } from "@/lib/services/membership.service";
import { redirect } from "next/navigation";

import { CreateCompanyForm } from "@/components/onboarding/create-company-form";

async function OnboardingContent() {
  await auth.protect();

  const memberships = await getCurrentUserCompanyMemberships();
  if (memberships.length > 0) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-[#111827]">
            Set up your dental practice
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Enter your practice name to get started with DentalLab Tracker.
          </p>
        </div>

        <CreateCompanyForm />
      </div>
    </main>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <OnboardingContent />
    </Suspense>
  );
}
