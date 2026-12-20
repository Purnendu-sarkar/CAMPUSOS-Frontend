import type { User, UserRole, UserStatus } from "./user.type";

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface StudentRegisterPayload {
  name: string;
  email: string;
  password: string;
  studentId: string;
  department: string;
  batch: string;
  semester?: string;
}

export interface AlumniRegisterPayload {
  name: string;
  email: string;
  password: string;
  department: string;
  graduationYear: number;
  studentId?: string;
  currentCompany?: string;
  designation?: string;
  linkedinUrl?: string;
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface ResendOtpPayload {
  email: string;
  purpose?: "EMAIL_VERIFICATION" | "PASSWORD_RESET";
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface AdminInvitePayload {
  email: string;
  role: "TEACHER" | "MODERATOR" | "ADMIN";
  profile?: Record<string, unknown>;
}

export interface AdminUsersParams {
  page?: number;
  limit?: number;
  role?: UserRole;
  status?: UserStatus;
  search?: string;
  sortBy?: "createdAt" | "name" | "email";
  sortOrder?: "asc" | "desc";
}

export interface AdminStatusPayload {
  userId: string;
  action: "approve" | "reject" | "suspend" | "activate" | "deactivate";
  reason?: string;
}
export interface AdminRolePayload {
  userId: string;
  role: UserRole;
  profile?: Record<string, unknown>;
}
export interface AdminConvertPayload {
  userId: string;
  graduationYear: number;
  currentCompany?: string;
  designation?: string;
}
export interface AdminInvite {
  id: string;
  email: string;
  role: UserRole;
  expiresAt: string;
  createdAt: string;
}

export interface ClubSummary {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  status: string;
  advisorId?: string | null;
}
export interface ClubMember {
  clubId: string;
  userId: string;
  role: string;
  user?: { id: string; name: string; email: string };
}
export interface ClubDetail extends ClubSummary {
  members?: ClubMember[];
}

export interface AuthUserSummary {
  id: string;
  name: string;
  email: string;
  roles: UserRole[];
  status: UserStatus;
  imageUrl?: string | null;
}

export interface LoginResponseData {
  user: AuthUserSummary;
}

export interface VerifyEmailResponseData {
  user: User;
}
