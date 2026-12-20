"use client";

import { useAdminAuditLogs } from "@/hooks";

export default function Page() {
  const { data, isLoading } = useAdminAuditLogs({ limit: 50 });
  const logs = data?.data ?? [];
  return (
    <main className="space-y-4 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Audit logs</h1>
        <p className="text-sm text-muted-foreground">
          Administrative security events.
        </p>
      </div>
      <div className="rounded-lg border bg-card">
        {isLoading ? (
          <p className="p-4 text-sm">Loading audit logs…</p>
        ) : logs.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">
            No audit logs found.
          </p>
        ) : (
          logs.map((log, index) => (
            <pre
              className="overflow-auto border-b p-3 text-xs last:border-0"
              key={String((log as { id?: string }).id ?? index)}
            >
              {JSON.stringify(log, null, 2)}
            </pre>
          ))
        )}
      </div>
    </main>
  );
}
