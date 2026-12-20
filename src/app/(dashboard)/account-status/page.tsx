import AuthGuard from "@/components/auth/auth-guard";

export default function AccountStatusPage() {
	return <AuthGuard><main className="mx-auto max-w-xl p-10"><h1 className="text-2xl font-semibold">Account status</h1><p className="mt-3 text-muted-foreground">Your account is not currently active. Please contact a CampusOS administrator.</p></main></AuthGuard>;
}
