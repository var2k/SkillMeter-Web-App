import { z } from "zod";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MOBILE_DIGITS_REGEX = /^\d{7,15}$/;

export function normalizeMobileNumber(rawPhone: string, countryCode: string = "+91"): string {
  const trimmed = rawPhone.trim();
  if (trimmed.startsWith("+")) {
    return "+" + trimmed.slice(1).replace(/\D/g, "");
  }
  const digits = trimmed.replace(/\D/g, "");
  const cleanCode = countryCode.startsWith("+") ? countryCode : `+${countryCode}`;
  return `${cleanCode}${digits}`;
}

export function isValidEmail(val: string): boolean {
  return EMAIL_REGEX.test(val.trim());
}

export function isValidMobile(val: string): boolean {
  const digits = val.replace(/\D/g, "");
  return MOBILE_DIGITS_REGEX.test(digits);
}

export const loginEmailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginMobilePasswordSchema = z.object({
  phone: z.string().refine(isValidMobile, "Please enter a valid 7-15 digit mobile number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  phone: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  targetRole: z.string().optional(),
});

export const forgotPasswordSchema = z.object({
  identifier: z
    .string()
    .refine(
      (val) => isValidEmail(val) || isValidMobile(val),
      "Enter a valid email address or mobile number"
    ),
});

export type LoginEmailInput = z.infer<typeof loginEmailSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
