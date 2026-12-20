import type { ReactNode } from "react";
import PermissionGuard from "@/components/auth/permission-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <PermissionGuard permission="USER_MANAGE">
      <DashboardShell workspaceRole="ADMIN">{children}</DashboardShell>
    </PermissionGuard>
  );
}
