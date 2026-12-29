"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Building2,
  ClipboardList,
  GitBranch,
  LayoutDashboard,
  Stethoscope,
  Users,
} from "lucide-react";

import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { DashboardUserButton } from "./dashboard-user-button";

const navigation = [
  {
    name: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Lab Orders",
    href: "/dashboard/lab-orders",
    icon: ClipboardList,
  },
  {
    name: "Patients",
    href: "/dashboard/patients",
    icon: Users,
  },
  {
    name: "Laboratories",
    href: "/dashboard/laboratories",
    icon: Building2,
  },
  {
    name: "Dentists",
    href: "/dashboard/dentists",
    icon: Stethoscope,
  },
  {
    name: "Branches",
    href: "/dashboard/branches",
    icon: GitBranch,
  },
];

export const DashboardSidebar = () => {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="px-2 py-3">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Image
            src="/logo-icon.png"
            alt="DentalLab Tracker"
            width={40}
            height={40}
            className="shrink-0 object-contain"
          />

          <p className="text-2xl font-semibold tracking-tight text-[#111827]">
            DentalLab
            <span className="text-[#7C3AED]">.</span>
          </p>
        </Link>
      </SidebarHeader>

      <div className="px-4 py-2">
        <Separator className="bg-[#7C3AED]/20" />
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(`${item.href}/`));

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={`h-10 rounded-lg px-3 text-sm font-medium transition-all ${
                        isActive
                          ? "border border-[#2563EB]/20 bg-[#EFF6FF] text-[#2563EB] hover:bg-[#EFF6FF]"
                          : "text-[#111827] hover:border-[#2563EB]/20 hover:bg-linear-to-r/oklch hover:from-sidebar-accent hover:via-sidebar/50 hover:to-sidebar/50"
                      }`}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center gap-3"
                      >
                        <item.icon className="size-4 shrink-0" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <DashboardUserButton />
      </SidebarFooter>
    </Sidebar>
  );
};
