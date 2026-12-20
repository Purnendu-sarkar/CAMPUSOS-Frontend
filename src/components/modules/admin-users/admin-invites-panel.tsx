"use client";

import { useAdminInvites, useResendAdminInvite } from "@/hooks";

export default function AdminInvitesPanel() {
  const { data } = useAdminInvites({ limit: 10 });
  const resend = useResendAdminInvite();
  const invites = data?.data ?? [];
  return (
    <section className="rounded-lg border bg-card p-4">
      <h2 className="font-semibold">Pending invitations</h2>
      <div className="mt-3 space-y-2">
        {invites.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No pending invitations.
          </p>
        ) : (
          invites.map((invite) => (
            <div
              className="flex items-center justify-between gap-3 border-b py-2 text-sm last:border-0"
              key={invite.id}
            >
              <span>
                {invite.email} · {invite.role}
              </span>
              <button
                className="rounded border px-2 py-1 text-xs hover:bg-muted"
                disabled={resend.isPending}
                type="button"
                onClick={() => resend.mutate(invite.id)}
              >
                Resend
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
