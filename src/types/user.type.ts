export type UserRole =
  | "STUDENT"
  | "TEACHER"
  | "ALUMNI"
  | "MODERATOR"
  | "ADMIN";

export type ClubRole = "PRESIDENT" | "ADMIN" | "MEMBER";

export type UserStatus =
  | "ACTIVE"
  | "PENDING_APPROVAL"
  | "SUSPENDED"
  | "PENDING_VERIFICATION"
  | "DEACTIVATED"
  | "REJECTED";

export interface StudentProfile {
  id: string;
  userId: string;
  studentId: string;
  department: string;
  batch: string;
  semester?: string | null;
  cgpa?: number | null;
  skills: string[];
  careerGoal?: string | null;
  bio?: string | null;
  cvUrl?: string | null;
  cvPublicId?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TeacherProfile {
  id: string;
  userId: string;
  employeeId?: string | null;
  department: string;
  designation: string;
  specialization: string[];
  officeRoom?: string | null;
  bio?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AlumniProfile {
  id: string;
  userId: string;
  studentId?: string | null;
  department: string;
  graduationYear: number;
  currentCompany?: string | null;
  designation?: string | null;
  industry?: string | null;
  skills: string[];
  linkedinUrl?: string | null;
  isAvailableForMentorship: boolean;
  bio?: string | null;
  approvedById?: string | null;
  approvedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  roles: UserRole[];
  permissions: string[];
  clubRoles: { clubId: string; clubName: string; clubSlug: string; role: ClubRole }[];
  status: UserStatus;
  emailVerified: boolean;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  profiles?: { student?: StudentProfile | null; teacher?: TeacherProfile | null; alumni?: AlumniProfile | null };
  teacherProfile?: TeacherProfile | null;
  alumniProfile?: AlumniProfile | null;
}
