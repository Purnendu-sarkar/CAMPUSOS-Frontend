"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import AccessDenied from "@/components/auth/access-denied";
import AuthGuard from "@/components/auth/auth-guard";
import { Input } from "@/components/ui/input";
import {
  useAddClubMember,
  useChangeClubMemberRole,
  useClub,
  useGetMe,
  useRemoveClubMember,
} from "@/hooks";

export default function ClubManagePage() {
  const params = useParams<{ clubId: string }>();
  const clubId = params.clubId;
  const { data: userResponse } = useGetMe();
  const { data: clubResponse, isLoading } = useClub(clubId);
  const addMember = useAddClubMember();
  const changeRole = useChangeClubMemberRole();
  const removeMember = useRemoveClubMember();
  const [memberEmail, setMemberEmail] = useState("");
  const user = userResponse?.data;
  const club = clubResponse?.data;
  const canManage = Boolean(
    user?.roles.includes("ADMIN") ||
      user?.clubRoles.some(
        (item) =>
          item.clubId === clubId && ["PRESIDENT", "ADMIN"].includes(item.role),
      ),
  );
  if (!canManage && user) return <AccessDenied />;
  return (
    <AuthGuard>
      <main className="space-y-5 p-6">
        {isLoading || !club ? (
          <p>Loading club…</p>
        ) : (
          <>
            <div>
              <h1 className="text-2xl font-semibold">Manage {club.name}</h1>
              <p className="text-sm text-muted-foreground">
                Advisor: {club.advisorId || "Not assigned"}
              </p>
            </div>
            <section className="rounded-lg border bg-card p-4">
              <h2 className="font-semibold">Members</h2>
              <div className="mt-3 space-y-2">
                {(club.members ?? []).length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No members returned.
                  </p>
                ) : (
                  (club.members ?? []).map((member) => (
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 border-b py-2 last:border-0"
                      key={member.userId}
                    >
                      <span className="text-sm">
                        {member.user?.name || member.userId} · {member.role}
                      </span>
                      <span className="flex gap-1">
                        <button
                          className="rounded border px-2 py-1 text-xs"
                          type="button"
                          onClick={() =>
                            changeRole.mutate({
                              clubId,
                              userId: member.userId,
                              role:
                                member.role === "MEMBER" ? "ADMIN" : "MEMBER",
                            })
                          }
                        >
                          Change role
                        </button>
                        <button
                          className="rounded border px-2 py-1 text-xs"
                          type="button"
                          onClick={() =>
                            removeMember.mutate({
                              clubId,
                              userId: member.userId,
                            })
                          }
                        >
                          Remove
                        </button>
                      </span>
                    </div>
                  ))
                )}
              </div>
              <div className="mt-4 flex gap-2">
                <Input
                  aria-label="Member email"
                  placeholder="member@university.edu"
                  value={memberEmail}
                  onChange={(event) => setMemberEmail(event.target.value)}
                />
                <button
                  className="rounded border px-3 py-2 text-sm"
                  type="button"
                  disabled={!memberEmail || addMember.isPending}
                  onClick={() =>
                    addMember.mutate(
                      {
                        clubId,
                        payload: { email: memberEmail, role: "MEMBER" },
                      },
                      { onSuccess: () => setMemberEmail("") },
                    )
                  }
                >
                  Add member
                </button>
              </div>
            </section>
          </>
        )}
      </main>
    </AuthGuard>
  );
}
