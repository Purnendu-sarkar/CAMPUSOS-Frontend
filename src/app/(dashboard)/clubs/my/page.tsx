"use client";

import Link from "next/link";
import AuthGuard from "@/components/auth/auth-guard";
import { useMyClubs } from "@/hooks";

export default function MyClubsPage() {
  const { data, isLoading } = useMyClubs();
  const clubs = data?.data ?? [];
  return (
    <AuthGuard>
      <main className="space-y-5 p-6">
        <div>
          <h1 className="text-2xl font-semibold">My clubs</h1>
          <p className="text-sm text-muted-foreground">
            Clubs where you hold a membership or management role.
          </p>
        </div>
        {isLoading ? (
          <p>Loading clubs…</p>
        ) : clubs.length === 0 ? (
          <p className="rounded-lg border p-6 text-sm text-muted-foreground">
            No clubs found.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {clubs.map((club) => (
              <article className="rounded-lg border bg-card p-4" key={club.id}>
                <h2 className="font-semibold">{club.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {club.description || "No description"}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                  {club.status}
                </p>
                <Link
                  className="mt-4 inline-block rounded border px-3 py-2 text-sm hover:bg-muted"
                  href={`/clubs/${club.id}/manage`}
                >
                  Manage club
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>
    </AuthGuard>
  );
}
