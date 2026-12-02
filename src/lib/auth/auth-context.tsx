"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MfaMethod, UserProfile, UserRole } from "@/types/user";
import { isValidEmail, normalizeMobileNumber } from "@/lib/validations/auth";

export interface RegisterPayload {
  fullName: string;
  email?: string;
  phone?: string;
  targetRole?: string;
  authMethod?: "email" | "mobile";
  mfaEnabled?: boolean;
  mfaMethod?: MfaMethod;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  login: (
    identifier: string,
    role?: UserRole,
    mfaOptions?: { mfaMethod?: MfaMethod; mfaEnabled?: boolean }
  ) => Promise<UserProfile>;
  register: (
    fullNameOrPayload: string | RegisterPayload,
    email?: string,
    targetRole?: string
  ) => Promise<UserProfile>;
  updateProfile: (
    updates: Partial<
      Pick<UserProfile, "fullName" | "phone" | "targetRole" | "bio" | "mfaEnabled" | "mfaMethod">
    >
  ) => void;
  logout: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => ({
    id: "",
    email: "",
    fullName: "",
    role: "candidate",
    createdAt: "",
    updatedAt: "",
  }),
  register: async () => ({
    id: "",
    email: "",
    fullName: "",
    role: "candidate",
    createdAt: "",
    updatedAt: "",
  }),
  updateProfile: () => {},
  logout: async () => {},
  isAdmin: false,
});

const USER_REGISTRY_KEY = "skillmeter_user_registry_v2";
const ACTIVE_USER_KEY = "skillmeter_active_user";

function normalizeEmailId(email: string): string {
  return (
    "usr-" +
    email
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

function normalizePhoneId(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `usr-mob-${digits}`;
}

export const DEMO_USERS: Record<string, UserProfile> = {
  candidate: {
    id: normalizeEmailId("candidate@skillmeter.com"),
    email: "candidate@skillmeter.com",
    phone: "+919876543210",
    authMethod: "email",
    mfaEnabled: true,
    mfaMethod: "otp",
    mfaVerifiedAt: new Date().toISOString(),
    fullName: "Alex Taylor (Person 1)",
    role: "candidate",
    targetRole: "Full Stack Engineer",
    bio: "Computer Science graduate preparing for senior technical assessments.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  person2: {
    id: normalizeEmailId("newperson@skillmeter.com"),
    email: "newperson@skillmeter.com",
    phone: "+919123456789",
    authMethod: "mobile",
    mfaEnabled: true,
    mfaMethod: "otp",
    mfaVerifiedAt: new Date().toISOString(),
    fullName: "Sam Rivera (Person 2)",
    role: "candidate",
    targetRole: "Data Analyst",
    bio: "New candidate starting Day 1 skill assessment journey.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  admin: {
    id: normalizeEmailId("admin@skillmeter.com"),
    email: "admin@skillmeter.com",
    phone: "+919999900000",
    authMethod: "email",
    mfaEnabled: true,
    mfaMethod: "authenticator",
    mfaVerifiedAt: new Date().toISOString(),
    fullName: "Sarah Connor (Admin)",
    role: "admin",
    targetRole: "Assessment Lead",
    bio: "SkillMeter Principal Curriculum Architect & Evaluation Administrator.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
};

interface UserRegistry {
  byEmail: Record<string, UserProfile>;
  byPhone: Record<string, UserProfile>;
}

function readRegistry(): UserRegistry {
  if (typeof window === "undefined") return { byEmail: {}, byPhone: {} };
  try {
    const raw = localStorage.getItem(USER_REGISTRY_KEY);
    if (!raw) return { byEmail: {}, byPhone: {} };
    const parsed = JSON.parse(raw) as UserRegistry;
    return {
      byEmail: parsed.byEmail || {},
      byPhone: parsed.byPhone || {},
    };
  } catch {
    return { byEmail: {}, byPhone: {} };
  }
}

function saveToRegistry(profile: UserProfile): void {
  if (typeof window === "undefined") return;
  try {
    const reg = readRegistry();
    if (profile.email) {
      reg.byEmail[profile.email.trim().toLowerCase()] = profile;
    }
    if (profile.phone) {
      const normalizedDigits = profile.phone.replace(/\D/g, "");
      if (normalizedDigits) {
        reg.byPhone[normalizedDigits] = profile;
        if (normalizedDigits.length >= 10) {
          reg.byPhone[normalizedDigits.slice(-10)] = profile;
        }
      }
    }
    localStorage.setItem(USER_REGISTRY_KEY, JSON.stringify(reg));
  } catch {
    // ignore storage errors
  }
}

function seedDemoUsers(): void {
  Object.values(DEMO_USERS).forEach((demo) => {
    const reg = readRegistry();
    const exists = demo.email && reg.byEmail[demo.email.toLowerCase()];
    if (!exists) {
      saveToRegistry(demo);
    }
  });
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      seedDemoUsers();
      const savedUser = localStorage.getItem(ACTIVE_USER_KEY);
      if (savedUser) {
        const parsed = JSON.parse(savedUser) as UserProfile;
        setUser(parsed);
      } else {
        setUser(DEMO_USERS.candidate);
        localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(DEMO_USERS.candidate));
      }
    } catch (e) {
      console.warn("Auth initialization fallback:", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Unified MFA-aware login supporting either Email ID or Mobile Number.
   */
  const login = async (
    identifier: string,
    role: UserRole = "candidate",
    mfaOptions?: { mfaMethod?: MfaMethod; mfaEnabled?: boolean }
  ): Promise<UserProfile> => {
    setIsLoading(true);
    try {
      seedDemoUsers();
      const trimmed = identifier.trim();
      const isEmailLogin = isValidEmail(trimmed) || trimmed.includes("@");
      const registry = readRegistry();
      const nowIso = new Date().toISOString();

      let profile: UserProfile | undefined;

      if (isEmailLogin) {
        const normalizedEmail = trimmed.toLowerCase();
        profile = registry.byEmail[normalizedEmail];

        if (!profile) {
          const inferredAdmin = normalizedEmail.includes("admin") || role === "admin";
          profile = {
            id: normalizeEmailId(normalizedEmail),
            email: normalizedEmail,
            authMethod: "email",
            mfaEnabled: mfaOptions?.mfaEnabled ?? true,
            mfaMethod: mfaOptions?.mfaMethod ?? "otp",
            mfaVerifiedAt: nowIso,
            fullName: normalizedEmail.split("@")[0].replace(/[._-]+/g, " "),
            role: inferredAdmin ? "admin" : role,
            targetRole: inferredAdmin ? "Platform Administrator" : "Technical Professional",
            createdAt: nowIso,
            updatedAt: nowIso,
          };
        } else {
          profile = {
            ...profile,
            authMethod: "email",
            mfaEnabled: mfaOptions?.mfaEnabled ?? profile.mfaEnabled ?? true,
            mfaMethod: mfaOptions?.mfaMethod ?? profile.mfaMethod ?? "otp",
            mfaVerifiedAt: nowIso,
            updatedAt: nowIso,
          };
        }
      } else {
        const normalizedPhone = normalizeMobileNumber(trimmed);
        const rawDigits = normalizedPhone.replace(/\D/g, "");
        const last10 = rawDigits.length >= 10 ? rawDigits.slice(-10) : rawDigits;

        profile = registry.byPhone[rawDigits] || registry.byPhone[last10];

        if (!profile) {
          profile = {
            id: normalizePhoneId(normalizedPhone),
            email: "",
            phone: normalizedPhone,
            authMethod: "mobile",
            mfaEnabled: mfaOptions?.mfaEnabled ?? true,
            mfaMethod: mfaOptions?.mfaMethod ?? "otp",
            mfaVerifiedAt: nowIso,
            fullName: `Candidate ${last10.slice(-4)}`,
            role,
            targetRole: "Technical Professional",
            createdAt: nowIso,
            updatedAt: nowIso,
          };
        } else {
          profile = {
            ...profile,
            authMethod: "mobile",
            mfaEnabled: mfaOptions?.mfaEnabled ?? profile.mfaEnabled ?? true,
            mfaMethod: mfaOptions?.mfaMethod ?? profile.mfaMethod ?? "otp",
            mfaVerifiedAt: nowIso,
            updatedAt: nowIso,
          };
        }
      }

      saveToRegistry(profile);
      setUser(profile);
      localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(profile));
      return profile;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    fullNameOrPayload: string | RegisterPayload,
    emailArg?: string,
    targetRoleArg?: string
  ): Promise<UserProfile> => {
    setIsLoading(true);
    try {
      const payload: RegisterPayload =
        typeof fullNameOrPayload === "string"
          ? {
              fullName: fullNameOrPayload,
              email: emailArg || "",
              targetRole: targetRoleArg,
              authMethod: "email",
              mfaEnabled: true,
              mfaMethod: "otp",
            }
          : fullNameOrPayload;

      const normalizedEmail = payload.email ? payload.email.trim().toLowerCase() : "";
      const normalizedPhone = payload.phone ? normalizeMobileNumber(payload.phone) : "";
      const nowIso = new Date().toISOString();

      const deterministicId = normalizedEmail
        ? normalizeEmailId(normalizedEmail)
        : normalizePhoneId(normalizedPhone || String(Date.now()));

      const profile: UserProfile = {
        id: deterministicId,
        email: normalizedEmail,
        phone: normalizedPhone || undefined,
        authMethod: payload.authMethod || (normalizedEmail ? "email" : "mobile"),
        mfaEnabled: payload.mfaEnabled ?? true,
        mfaMethod: payload.mfaMethod ?? "otp",
        mfaVerifiedAt: nowIso,
        fullName: payload.fullName.trim(),
        role: "candidate",
        targetRole: payload.targetRole || "Software Developer",
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      saveToRegistry(profile);
      setUser(profile);
      localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(profile));
      return profile;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = (
    updates: Partial<
      Pick<UserProfile, "fullName" | "phone" | "targetRole" | "bio" | "mfaEnabled" | "mfaMethod">
    >
  ) => {
    if (!user) return;
    const updated: UserProfile = {
      ...user,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    saveToRegistry(updated);
    setUser(updated);
    localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(updated));
  };

  const logout = async (): Promise<void> => {
    setUser(null);
    localStorage.removeItem(ACTIVE_USER_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        updateProfile,
        logout,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
