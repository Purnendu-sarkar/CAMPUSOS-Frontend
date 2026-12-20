import apiClient from "@/lib/apiClient";
import type { ApiResponse } from "@/types/api.type";
import type {
  AdminConvertPayload,
  AdminInvite,
  AdminInvitePayload,
  AdminRolePayload,
  AdminStatusPayload,
  AdminUsersParams,
  AlumniRegisterPayload,
  ChangePasswordPayload,
  ClubDetail,
  ClubSummary,
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponseData,
  ResendOtpPayload,
  ResetPasswordPayload,
  StudentRegisterPayload,
  VerifyEmailResponseData,
  VerifyOtpPayload,
} from "@/types/auth.type";
import type { User, UserRole } from "@/types/user.type";

export const login = (payload: LoginPayload) =>
  apiClient<ApiResponse<LoginResponseData>>("/auth/login", {
    method: "POST",
    body: payload,
  });
export const registerStudent = (payload: StudentRegisterPayload) =>
  apiClient<ApiResponse<null>>("/auth/register/student", {
    method: "POST",
    body: payload,
  });
export const registerAlumni = (payload: AlumniRegisterPayload) =>
  apiClient<ApiResponse<null>>("/auth/register/alumni", {
    method: "POST",
    body: payload,
  });
export const verifyEmail = (payload: VerifyOtpPayload) =>
  apiClient<ApiResponse<VerifyEmailResponseData>>("/auth/verify-email", {
    method: "POST",
    body: payload,
  });
export const resendOtp = (payload: ResendOtpPayload) =>
  apiClient<ApiResponse<null>>("/auth/resend-otp", {
    method: "POST",
    body: payload,
  });
export const googleLogin = (payload: { idToken: string }) =>
  apiClient<ApiResponse<LoginResponseData>>("/auth/google", {
    method: "POST",
    body: payload,
  });
export const logout = () =>
  apiClient<ApiResponse<null>>("/auth/logout", { method: "POST" });
export const logoutAll = () =>
  apiClient<ApiResponse<null>>("/auth/logout-all", { method: "POST" });
export const acceptInvite = (payload: {
  token: string;
  email: string;
  name: string;
  password: string;
}) =>
  apiClient<ApiResponse<LoginResponseData>>("/auth/accept-invite", {
    method: "POST",
    body: payload,
  });
export const getMe = () => apiClient<ApiResponse<User>>("/auth/me");
export const changePassword = (payload: ChangePasswordPayload) =>
  apiClient<ApiResponse<null>>("/auth/change-password", {
    method: "POST",
    body: payload,
  });
export const forgotPassword = (payload: ForgotPasswordPayload) =>
  apiClient<ApiResponse<null>>("/auth/forgot-password", {
    method: "POST",
    body: payload,
  });
export const resetPassword = (payload: ResetPasswordPayload) =>
  apiClient<ApiResponse<null>>("/auth/reset-password", {
    method: "POST",
    body: payload,
  });

export const getAdminUsers = (params: AdminUsersParams) =>
  apiClient<ApiResponse<User[]>>("/admin/users", { params });
export const getAdminUser = (userId: string) =>
  apiClient<ApiResponse<User>>(`/admin/users/${userId}`);
export const changeAdminUserStatus = ({
  userId,
  action,
  reason,
}: AdminStatusPayload) =>
  apiClient<ApiResponse<unknown>>(`/admin/users/${userId}/${action}`, {
    method: "POST",
    body: { reason },
  });
export const grantAdminRole = ({ userId, role, profile }: AdminRolePayload) =>
  apiClient<ApiResponse<User>>(`/admin/users/${userId}/roles`, {
    method: "POST",
    body: { role, profile },
  });
export const revokeAdminRole = (userId: string, role: UserRole) =>
  apiClient<ApiResponse<User>>(`/admin/users/${userId}/roles/${role}`, {
    method: "DELETE",
  });
export const convertStudentToAlumni = ({
  userId,
  ...body
}: AdminConvertPayload) =>
  apiClient<ApiResponse<User>>(`/admin/users/${userId}/convert-to-alumni`, {
    method: "POST",
    body,
  });
export const createAdminInvite = (payload: AdminInvitePayload) =>
  apiClient<ApiResponse<unknown>>("/admin/invites", {
    method: "POST",
    body: payload,
  });
export const getAdminInvites = (params: { page?: number; limit?: number }) =>
  apiClient<ApiResponse<AdminInvite[]>>("/admin/invites", { params });
export const resendAdminInvite = (id: string) =>
  apiClient<ApiResponse<unknown>>(`/admin/invites/${id}/resend`, {
    method: "POST",
  });
export const getAdminAuditLogs = (
  params: Record<string, string | number | undefined>,
) => apiClient<ApiResponse<unknown[]>>("/admin/audit-logs", { params });

export const getMyClubs = () =>
  apiClient<ApiResponse<ClubSummary[]>>("/clubs/my");
export const getClub = (clubId: string) =>
  apiClient<ApiResponse<ClubDetail>>(`/clubs/${clubId}`);
export const createClub = (payload: {
  name: string;
  slug?: string;
  description?: string;
}) =>
  apiClient<ApiResponse<unknown>>("/clubs", { method: "POST", body: payload });
export const addClubMember = (
  clubId: string,
  payload: {
    userId?: string;
    email?: string;
    role?: "PRESIDENT" | "ADMIN" | "MEMBER";
  },
) =>
  apiClient<ApiResponse<unknown>>(`/clubs/${clubId}/members`, {
    method: "POST",
    body: payload,
  });
export const changeClubMemberRole = (
  clubId: string,
  userId: string,
  role: "PRESIDENT" | "ADMIN" | "MEMBER",
) =>
  apiClient<ApiResponse<unknown>>(`/clubs/${clubId}/members/${userId}`, {
    method: "PATCH",
    body: { role },
  });
export const removeClubMember = (clubId: string, userId: string) =>
  apiClient<ApiResponse<unknown>>(`/clubs/${clubId}/members/${userId}`, {
    method: "DELETE",
  });
