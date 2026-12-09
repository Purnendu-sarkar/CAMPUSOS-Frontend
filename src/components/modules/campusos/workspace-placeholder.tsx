import CampusOSWorkspace from "./campusos-workspace";
import type { UserRole } from "@/types";

export default function WorkspacePlaceholder({ role, section }: { role: UserRole; section: string }) {
  return <CampusOSWorkspace role={role} section={section} />;
}
