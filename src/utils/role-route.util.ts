import type { AuthUserSummary, UserRole, UserStatus } from "@/types";

const DASHBOARD_PATH_BY_ROLE: Record<UserRole, string> = {
  STUDENT: "/student",
  TEACHER: "/teacher",
  ALUMNI: "/alumni",
  MODERATOR: "/moderator",
  ADMIN: "/admin",
};

const priority: UserRole[] = [
  "ADMIN",
  "MODERATOR",
  "TEACHER",
  "ALUMNI",
  "STUDENT",
];

export function getPrimaryDashboardPath(roles: UserRole[]): string {
  return getDashboardPathByRole(
    priority.find((role) => roles.includes(role)) || "STUDENT",
  );
}

export function getPostAuthPath(
  user: Pick<AuthUserSummary, "roles" | "status"> | null | undefined,
): string {
  if (user?.status === ("PENDING_APPROVAL" as UserStatus))
    return "/pending-approval";
  return user?.roles ? getPrimaryDashboardPath(user.roles) : "/";
}

export function getDashboardPathByRole(role: UserRole): string {
  return DASHBOARD_PATH_BY_ROLE[role] || "/student";
}

export function formatRoleLabel(role: UserRole): string {
  return role
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");
}
