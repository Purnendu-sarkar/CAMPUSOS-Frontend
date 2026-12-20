"use client";

import type { ReactNode } from "react";
import { useHasPermission } from "@/hooks";
import AccessDenied from "./access-denied";
import AuthGuard from "./auth-guard";

export default function PermissionGuard({
  permission,
  children,
}: {
  permission: string;
  children: ReactNode;
}) {
  const allowed = useHasPermission(permission);
  return <AuthGuard>{allowed ? children : <AccessDenied />}</AuthGuard>;
}
