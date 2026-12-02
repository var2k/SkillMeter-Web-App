"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  User,
  Mail,
  Smartphone,
  Lock,
  Eye,
  EyeOff,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  QrCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/auth-context";
import { MfaMethod } from "@/types/user";
import {
  isValidEmail,
  isValidMobile,
  normalizeMobileNumber,
} from "@/lib/validations/auth";
import { AuthShowcasePanel } from "@/components/auth/AuthShowcasePanel";
import { MobilePhoneInput } from "@/components/auth/MobilePhoneInput";

type SignupTab = "email" | "mobile";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [activeTab, setActiveTab] = useState<SignupTab>("email");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [targetRole, setTargetRole] = useState("Software Developer");
  const [mfaMethod, setMfaMethod] = useState<MfaMethod>("otp");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const passwordStrength =
    password.length === 0
      ? 0
      : password.length < 6
      ? 1
      : password.length < 10
      ? 2
      : 3;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (fullName.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (activeTab === "email") {
      if (!isValidEmail(email)) {
        setError("Please enter a valid email address.");
        return;
      }
      if (phone.trim() && !isValidMobile(phone)) {
        setError("Optional mobile number must be 7–15 digits.");
        return;
      }
    } else {
      if (!isValidMobile(phone)) {
        setError("Please enter a valid 7–15 digit mobile number.");
        return;
      }
      if (email.trim() && !isValidEmail(email)) {
        setError("Optional email address is invalid.");
        return;
      }
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);
    try {
      const normalizedPhone = phone.trim()
        ? normalizeMobileNumber(phone, countryCode)
        : undefined;

      await register({
        fullName: fullName.trim(),
        email: email.trim() || undefined,
        phone: normalizedPhone,
        targetRole,
        authMethod: activeTab,
        mfaEnabled: true,
        mfaMethod,
      });

      router.push("/dashboard");
    } catch {
      setError("Failed to create account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex bg-[#050814] text-white relative overflow-hidden">
      <AuthShowcasePanel mfaStep={1} activeMethodLabel="MFA Enrollment · Day 1 Ready" />

      <div className="flex-1 flex flex-col justify-center py-10 px-4 sm:px-8 lg:px-14 xl:px-20 relative z-10">
        <div className="w-full max-w-md mx-auto space-y-6">
          <div className="lg:hidden text-center">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Skill<span className="text-blue-400">Meter</span>
              </span>
            </Link>
          </div>

          <div className="rounded-3xl border border-white/12 bg-slate-900/75 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_30px_90px_-15px_rgba(37,99,235,0.3)] space-y-5 animate-fade-slide-up">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Create your account
              </h2>
              <p className="text-xs text-slate-400">
                Enroll in MFA protection and begin your <strong className="text-slate-200">Day 1</strong> skill evaluation track.
              </p>
            </div>

            {/* Segmented Signup Method Switcher */}
            <div
              role="tablist"
              aria-label="Registration method"
              className="grid grid-cols-2 p-1 rounded-xl bg-white/[0.06] border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "email"}
                onClick={() => {
                  setActiveTab("email");
                  setError("");
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold transition-all ${
                  activeTab === "email"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Sign up with Email
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "mobile"}
                onClick={() => {
                  setActiveTab("mobile");
                  setError("");
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold transition-all ${
                  activeTab === "mobile"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                Sign up with Mobile
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-500/15 border border-red-400/30 rounded-xl text-xs text-red-200 font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jordan Vance"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:bg-white/[0.08]"
                  />
                </div>
              </div>

              {activeTab === "email" ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        required
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:bg-white/[0.08]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Mobile Number <span className="text-slate-500 font-normal">(Optional — enables mobile login & SMS 2FA)</span>
                    </label>
                    <MobilePhoneInput
                      countryCode={countryCode}
                      onCountryCodeChange={setCountryCode}
                      phone={phone}
                      onPhoneChange={setPhone}
                      required={false}
                      variant="cinematic"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Mobile Number
                    </label>
                    <MobilePhoneInput
                      countryCode={countryCode}
                      onCountryCodeChange={setCountryCode}
                      phone={phone}
                      onPhoneChange={setPhone}
                      required={true}
                      variant="cinematic"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address <span className="text-slate-500 font-normal">(Optional — for reports)</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:bg-white/[0.08]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Target Role / Career Goal
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
                  <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white focus:outline-none focus:ring-2 focus:ring-blue-500/70 [&>option]:bg-slate-900 [&>option]:text-white"
                  >
                    <option value="Software Developer">Software Developer</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Frontend Engineer">Frontend Engineer</option>
                    <option value="Backend Engineer">Backend Engineer</option>
                    <option value="Database Administrator">Database Administrator</option>
                    <option value="Cloud Architect">Cloud Architect</option>
                    <option value="Product Manager">Product Manager</option>
                    <option value="Student / Fresh Graduate">Student / Fresh Graduate</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-300">
                    Password
                  </label>
                  {password.length > 0 && (
                    <span
                      className={`text-[11px] font-semibold ${
                        passwordStrength === 1
                          ? "text-red-400"
                          : passwordStrength === 2
                          ? "text-amber-400"
                          : "text-emerald-400"
                      }`}
                    >
                      {passwordStrength === 1
                        ? "Too short"
                        : passwordStrength === 2
                        ? "Fair"
                        : "Strong"}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    required
                    minLength={6}
                    className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {password.length > 0 && (
                  <div className="grid grid-cols-3 gap-1.5 mt-2">
                    <div className={`h-1 rounded-full ${passwordStrength >= 1 ? "bg-red-500" : "bg-white/10"}`} />
                    <div className={`h-1 rounded-full ${passwordStrength >= 2 ? "bg-amber-500" : "bg-white/10"}`} />
                    <div className={`h-1 rounded-full ${passwordStrength >= 3 ? "bg-emerald-500" : "bg-white/10"}`} />
                  </div>
                )}
              </div>

              {/* Preferred 2FA Method Enrollment */}
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Preferred 2FA Method
                  </span>
                  <span className="text-[10px] text-emerald-300 font-semibold">Enabled</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMfaMethod("otp")}
                    className={`py-2 px-2.5 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      mfaMethod === "otp"
                        ? "bg-purple-600/30 border-purple-400 text-white"
                        : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    <KeyRound className="h-3.5 w-3.5" /> SMS / Email OTP
                  </button>
                  <button
                    type="button"
                    onClick={() => setMfaMethod("authenticator")}
                    className={`py-2 px-2.5 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      mfaMethod === "authenticator"
                        ? "bg-purple-600/30 border-purple-400 text-white"
                        : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    <QrCode className="h-3.5 w-3.5" /> Authenticator App
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 rounded-xl justify-center text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.7)]"
              >
                {isLoading ? "Creating MFA Account..." : "Create Account & Start Day 1"}
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Button>
            </form>

            <div className="pt-2 text-center text-xs text-slate-400 border-t border-white/10">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-400 font-bold hover:text-blue-300 hover:underline"
              >
                Sign in with 2FA
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
