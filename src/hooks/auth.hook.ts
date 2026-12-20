import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import {
  acceptInvite,
  addClubMember,
  changeAdminUserStatus,
  changeClubMemberRole,
  changePassword,
  createAdminInvite,
  forgotPassword,
  getAdminAuditLogs,
  getAdminInvites,
  getAdminUsers,
  getClub,
  getMe,
  getMyClubs,
  googleLogin,
  grantAdminRole,
  login,
  logout,
  logoutAll,
  registerAlumni,
  registerStudent,
  removeClubMember,
  resendAdminInvite,
  resendOtp,
  resetPassword,
  verifyEmail,
} from "@/api";
import type {
  AdminInvitePayload,
  AdminRolePayload,
  AdminStatusPayload,
  AdminUsersParams,
} from "@/types";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}

export function useRegisterStudent() {
  return useMutation({
    mutationFn: registerStudent,
  });
}

export function useRegisterAlumni() {
  return useMutation({
    mutationFn: registerAlumni,
  });
}

export function useVerifyEmail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifyEmail,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}

export function useResendOtp() {
  return useMutation({
    mutationFn: resendOtp,
  });
}

export function useGoogleLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: googleLogin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["user"] });
    },
  });
}

export function useLogoutAll() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutAll,
    onSuccess: () => queryClient.removeQueries({ queryKey: ["user"] }),
  });
}

export function useAcceptInvite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: acceptInvite,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["user"] }),
  });
}

export function useGetMe() {
  return useQuery({
    queryKey: ["user"],
    queryFn: getMe,
    retry: false,
  });
}

export function useChangePassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: forgotPassword,
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: resetPassword,
  });
}

export function useCreateAdminInvite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AdminInvitePayload) => createAdminInvite(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-invites"] });
    },
  });
}

export function useGetAdminUsers(params: AdminUsersParams) {
  return useQuery({
    queryKey: ["admin-users", params],
    queryFn: () => getAdminUsers(params),
  });
}

export function useSuspenseGetAdminUsers(params: AdminUsersParams) {
  return useSuspenseQuery({
    queryKey: ["admin-users", params],
    queryFn: () => getAdminUsers(params),
  });
}

export function useAdminStatusChange() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AdminStatusPayload) => changeAdminUserStatus(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });
}

export function useGrantAdminRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AdminRolePayload) => grantAdminRole(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin-users"] }),
  });
}
export function useAdminInvites(
  params: { page?: number; limit?: number } = {},
) {
  return useQuery({
    queryKey: ["admin-invites", params],
    queryFn: () => getAdminInvites(params),
  });
}
export function useResendAdminInvite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: resendAdminInvite,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin-invites"] }),
  });
}
export function useAdminAuditLogs(
  params: Record<string, string | number | undefined> = {},
) {
  return useQuery({
    queryKey: ["admin-audit-logs", params],
    queryFn: () => getAdminAuditLogs(params),
  });
}

export function useHasPermission(permission: string) {
  const { data } = useGetMe();
  return Boolean(data?.data.permissions.includes(permission));
}
export function useMyClubs() {
  return useQuery({ queryKey: ["my-clubs"], queryFn: getMyClubs });
}
export function useClub(clubId: string) {
  return useQuery({
    queryKey: ["club", clubId],
    queryFn: () => getClub(clubId),
    enabled: Boolean(clubId),
  });
}
export function useAddClubMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      clubId,
      payload,
    }: {
      clubId: string;
      payload: {
        userId?: string;
        email?: string;
        role?: "PRESIDENT" | "ADMIN" | "MEMBER";
      };
    }) => addClubMember(clubId, payload),
    onSuccess: (_data, variables) =>
      queryClient.invalidateQueries({ queryKey: ["club", variables.clubId] }),
  });
}
export function useChangeClubMemberRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      clubId,
      userId,
      role,
    }: {
      clubId: string;
      userId: string;
      role: "PRESIDENT" | "ADMIN" | "MEMBER";
    }) => changeClubMemberRole(clubId, userId, role),
    onSuccess: (_data, variables) =>
      queryClient.invalidateQueries({ queryKey: ["club", variables.clubId] }),
  });
}
export function useRemoveClubMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ clubId, userId }: { clubId: string; userId: string }) =>
      removeClubMember(clubId, userId),
    onSuccess: (_data, variables) =>
      queryClient.invalidateQueries({ queryKey: ["club", variables.clubId] }),
  });
}
