"use client";
import { Bell, ChevronDown, MessageCircle, Search } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import type { UserRole } from "@/types";
import { DashboardSidebar } from "./dashboard-sidebar";

export default function DashboardShell({
  children,
  workspaceRole,
}: {
  children: ReactNode;
  workspaceRole: UserRole;
}) {
  const titles: Record<UserRole, [string, string]> = {
    STUDENT: ["Dashboard", "Student workspace / Overview"],
    TEACHER: ["Dashboard", "Teacher workspace / Overview"],
    ALUMNI: ["Dashboard", "Alumni workspace / Overview"],
    MODERATOR: ["Dashboard", "Moderation workspace / Overview"],
    ADMIN: ["Dashboard", "Admin workspace / Overview"],
  };
  const [title, breadcrumb] = titles[workspaceRole];
  const messageHref =
    workspaceRole === "STUDENT"
      ? "/student/messages"
      : workspaceRole === "ALUMNI"
        ? "/alumni/messages"
        : "/teacher/messages";
  const person =
    workspaceRole === "ALUMNI"
      ? ["Alex Morgan", "AM", "Alumni · 2018"]
      : workspaceRole === "TEACHER"
        ? ["Istiaque A.", "IA", "Computer Science"]
        : ["Purnendu S.", "PS", "Computer Science · Year 3"];
  return (
    <SidebarProvider className="bg-[#F6F8FB]">
      <DashboardSidebar workspaceRole={workspaceRole} />
      <SidebarInset className="bg-[#F6F8FB]">
        <header className="sticky top-0 z-20 flex min-h-[62px] shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-7">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="text-slate-500 lg:hidden" />
            <div>
              <h1 className="text-[17px] font-semibold text-[#152743]">
                {title}
              </h1>
              <p className="hidden text-[10px] text-slate-400 sm:block">
                {breadcrumb}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-5">
            <div className="hidden md:block">
              <div className="flex h-9 w-[250px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-400">
                <Search className="size-3.5" />
                <span className="flex-1">Search courses, jobs, events...</span>
                <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px]">
                  ⌘ K
                </kbd>
              </div>
            </div>
            <button
              type="button"
              className="relative text-slate-500 hover:text-[#1D63ED]"
            >
              <Bell className="size-[17px]" />
              <span className="absolute -right-1 -top-1 size-1.5 rounded-full bg-orange-500" />
            </button>
            <Link
              href={messageHref}
              className="text-slate-500 hover:text-[#1D63ED]"
            >
              <MessageCircle className="size-[17px]" />
            </Link>
            <button
              type="button"
              className="flex items-center gap-2 border-l border-slate-200 pl-3"
            >
              <span className="grid size-8 place-items-center rounded-full bg-[#E7F0FF] text-[10px] font-semibold text-[#1D63ED]">
                {person[1]}
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-[11px] font-semibold text-[#152743]">
                  {person[0]}
                </span>
                <span className="block text-[9px] text-slate-400">
                  {person[2]}
                </span>
              </span>
              <ChevronDown className="hidden size-3 text-slate-400 sm:block" />
            </button>
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
