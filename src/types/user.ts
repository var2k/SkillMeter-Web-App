export type UserRole = "candidate" | "admin" | "evaluator";
export type MfaMethod = "otp" | "authenticator" | "recovery";

export interface UserProfile {
  id: string;
  email: string;
  phone?: string;
  authMethod?: "email" | "mobile";
  mfaEnabled?: boolean;
  mfaMethod?: MfaMethod;
  mfaVerifiedAt?: string;
  fullName: string;
  avatarUrl?: string;
  role: UserRole;
  targetRole?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserStats {
  totalAssessments: number;
  skillsEvaluated: number;
  averageScore: number;
  highestScore: number;
  expertSkillsCount: number;
  advancedSkillsCount: number;
  intermediateSkillsCount: number;
  beginnerSkillsCount: number;
}
