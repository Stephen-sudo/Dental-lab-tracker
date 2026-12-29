"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export function DashboardHeader() {
  return (
    <header className="flex h-16 items-center gap-3 border-b bg-white px-4">
      <SidebarTrigger />

      <Separator orientation="vertical" className="h-5" />

      <h1 className="text-sm font-semibold text-[#111827]">
        DentalLab Tracker
      </h1>
    </header>
  );
}
