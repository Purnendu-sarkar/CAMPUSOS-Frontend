import { redirect } from "next/navigation";
import type { ReactNode } from "react";

export default function ClubAdminLayout({ children }: { children: ReactNode }) {
  void children;
  redirect("/clubs/my");
}
