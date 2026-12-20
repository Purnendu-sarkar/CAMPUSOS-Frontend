import type { UserRole } from "@/types";
import CampusOSWorkspace from "./campusos-workspace";

export default function WorkspacePlaceholder({
  workspaceRole,
  section,
}: {
  workspaceRole: UserRole;
  section: string;
}) {
  return <CampusOSWorkspace workspaceRole={workspaceRole} section={section} />;
}
