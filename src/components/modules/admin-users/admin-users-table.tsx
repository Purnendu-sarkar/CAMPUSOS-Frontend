"use client";

import { SearchX } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import { useAdminStatusChange, useSuspenseGetAdminUsers } from "@/hooks";
import type { AdminUsersParams, UserStatus } from "@/types";
import { formatRoleLabel } from "@/utils";

interface Props extends AdminUsersParams {
  handlePageChange: Dispatch<SetStateAction<number>>;
}

const statusVariant: Record<
  UserStatus,
  "success" | "warning" | "destructive" | "secondary"
> = {
  ACTIVE: "success",
  PENDING_VERIFICATION: "warning",
  PENDING_APPROVAL: "warning",
  SUSPENDED: "secondary",
  DEACTIVATED: "destructive",
  REJECTED: "destructive",
};

export default function AdminUsersTable({
  handlePageChange,
  ...params
}: Props) {
  const { data } = useSuspenseGetAdminUsers(params);

  const users = data?.data ?? [];
  const totalPages = data?.meta?.totalPages ?? 0;
  const statusChange = useAdminStatusChange();

  const actionFor = (status: UserStatus) =>
    status === "PENDING_APPROVAL"
      ? (["approve", "reject"] as const)
      : status === "ACTIVE"
        ? (["suspend"] as const)
        : (["activate"] as const);

  return (
    <>
      <div className="overflow-hidden rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead>Actions</TableHead>
              <TableHead className="text-right">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7}>
                  <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
                    <span className="rounded-full bg-muted p-3">
                      <SearchX className="size-5 text-muted-foreground" />
                    </span>
                    <p className="font-medium">No users found</p>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Try adjusting your role, status, or search filter.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {user.roles?.map(formatRoleLabel).join(", ")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[user.status]}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {user.emailVerified ? "Yes" : "No"}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {actionFor(user.status).map((action) => (
                        <button
                          className="rounded border px-2 py-1 text-xs hover:bg-muted"
                          disabled={statusChange.isPending}
                          key={action}
                          type="button"
                          onClick={() =>
                            statusChange.mutate({ userId: user.id, action })
                          }
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {totalPages > 1 && (
        <div className="my-5">
          <TablePagination
            page={params.page ?? 1}
            totalPages={totalPages}
            handlePageChange={handlePageChange}
          />
        </div>
      )}
    </>
  );
}
