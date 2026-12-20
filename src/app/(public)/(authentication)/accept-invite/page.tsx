import AuthSplitShell from "@/components/auth/auth-split-shell";
import AcceptInviteForm from "@/components/form/accept-invite-form";
import { Suspense } from "react";

export default function AcceptInvitePage() {
	return <AuthSplitShell eyebrow="INVITATION" title="Join CampusOS" subtitle="Accept your secure invitation."><Suspense fallback={null}><AcceptInviteForm /></Suspense></AuthSplitShell>;
}
