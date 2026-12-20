"use client";

import { CircleHelp, LogOut, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/assets/svg/Logo";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useLogout } from "@/hooks";
import {
  adminRoutes,
  alumniRoutes,
  moderatorRoutes,
  studentRoutes,
  teacherRoutes,
} from "@/routes";
import type { UserRole } from "@/types";
import type { SidebarItems } from "@/types/sidebar.type";
import { formatRoleLabel } from "@/utils";

const sidebarRoutes: Record<UserRole, SidebarItems> = {
  STUDENT: studentRoutes,
  TEACHER: teacherRoutes,
  ALUMNI: alumniRoutes,
  MODERATOR: moderatorRoutes,
  ADMIN: adminRoutes,
};

export function DashboardSidebar({
  workspaceRole,
}: {
  workspaceRole: UserRole;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { mutate: logout, isPending } = useLogout();
  const routes: SidebarItems = sidebarRoutes[workspaceRole] || [];

  return (
    <Sidebar className="border-slate-200 bg-white">
      <SidebarHeader className="border-b border-slate-100 px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="size-9" />
          <div className="flex flex-col">
            <span className="text-[17px] font-bold leading-none tracking-tight text-[#152743]">
              Campus<span className="text-[#1D63ED]">OS</span>
            </span>
            <span className="mt-1 text-[8px] text-slate-400">
              One Platform. Your Entire Campus Life.
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-2 py-3">
        {routes.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="px-2 text-[9px] font-medium uppercase tracking-[0.08em] text-slate-400">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      className="h-9 rounded-xl text-[12px] text-[#253754] data-[active=true]:bg-[#EFF6FF] data-[active=true]:font-medium data-[active=true]:text-[#1D63ED]"
                      render={<Link href={item.url} />}
                      isActive={pathname === item.url}
                    >
                      {item.title}
                      {item.title.toLowerCase().includes("message") && (
                        <span className="ml-auto grid size-4 place-items-center rounded-full bg-blue-50 text-[9px] text-[#1D63ED]">
                          3
                        </span>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="space-y-3 border-t border-slate-100 p-3">
        <Link
          href={`${workspaceRole === "STUDENT" ? "/student" : workspaceRole === "ALUMNI" ? "/alumni" : workspaceRole === "TEACHER" ? "/teacher" : "/admin"}/help`}
          className="block rounded-2xl border border-blue-100 bg-[#EFF6FF] p-3"
        >
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#1D63ED]">
            <CircleHelp className="size-3.5" />
            Here to help you
          </div>
          <p className="mt-1 text-[9px] leading-4 text-slate-500">
            Your campus support, one click away.
          </p>
          <span className="mt-1 block text-[9px] font-medium text-[#1D63ED]">
            Visit help center →
          </span>
        </Link>
        <div className="flex items-center gap-2 px-1">
          <div className="grid size-8 place-items-center rounded-full bg-[#0F2342] text-[10px] font-semibold text-white">
            {workspaceRole === "ALUMNI"
              ? "AM"
              : workspaceRole === "TEACHER"
                ? "IA"
                : "PS"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-semibold text-[#203452]">
              {workspaceRole === "ALUMNI"
                ? "Alex Morgan"
                : workspaceRole === "TEACHER"
                  ? "Istiaque Ahmed"
                  : "Purnendu S."}
            </p>
            <p className="truncate text-[9px] text-slate-400">
              {formatRoleLabel(workspaceRole)}
            </p>
          </div>
          <MessageCircle className="size-3 text-slate-400" />
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-destructive"
          disabled={isPending}
          onClick={() =>
            logout(undefined, { onSuccess: () => router.push("/login") })
          }
        >
          <LogOut />
          Logout
        </Button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
