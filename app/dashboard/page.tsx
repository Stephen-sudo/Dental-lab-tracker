import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

async function DashboardContent() {
  await auth.protect();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">DentalLab Tracker</h1>

      <p className="mt-2 text-muted-foreground">Welcome to your dashboard.</p>
    </main>
  );
}

export default async function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading your Dashoard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
