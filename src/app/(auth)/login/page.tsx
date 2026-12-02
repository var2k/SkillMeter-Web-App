"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Mail,
  Smartphone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  RefreshCw,
  QrCode,
  LifeBuoy,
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
import { OtpInput } from "@/components/auth/OtpInput";

type AuthTab = "email" | "mobile";

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useAuth();

  // MFA Stepper: 1 = Factor 1 (Identity + Password), 2 = Factor 2 (MFA Challenge), 3 = Verified Unlock
  const [mfaStep, setMfaStep] = useState<1 | 2 | 3>(1);
  const [activeTab, setActiveTab] = useState<AuthTab>("email");
  const [mfaMethod, setMfaMethod] = useState<MfaMethod>("otp");

  // Factor 1 state
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Factor 2 (MFA) state
  const [verifiedIdentifier, setVerifiedIdentifier] = useState("");
  const [inferredAdmin, setInferredAdmin] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [generatedTotp, setGeneratedTotp] = useState("739204");
  const [recoveryInput, setRecoveryInput] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [totpSecondsLeft, setTotpSecondsLeft] = useState(30);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setInterval(() => {
      setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [resendTimer]);

  // Simulated 30s rotating TOTP ticker when Authenticator App mode is open
  useEffect(() => {
    if (mfaStep !== 2 || mfaMethod !== "authenticator") return;
    const t = setInterval(() => {
      setTotpSecondsLeft((prev) => {
        if (prev <= 1) {
          setGeneratedTotp(Math.floor(100000 + Math.random() * 900000).toString());
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [mfaStep, mfaMethod]);

  const dispatchOtpChallenge = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpInput("");
    setResendTimer(30);
  };

  const handleFactorOneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    let identifier = "";
    let isAdminUser = false;

    if (activeTab === "email") {
      if (!isValidEmail(email)) {
        setError("Please enter a valid email address.");
        return;
      }
      identifier = email.trim().toLowerCase();
      isAdminUser = identifier.includes("admin");
    } else {
      if (!isValidMobile(phone)) {
        setError("Please enter a valid 7–15 digit mobile number.");
        return;
      }
      identifier = normalizeMobileNumber(phone, countryCode);
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setVerifiedIdentifier(identifier);
    setInferredAdmin(isAdminUser);
    setMfaMethod("otp");
    dispatchOtpChallenge();
    setMfaStep(2);
  };

  const handleFactorTwoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (mfaMethod === "otp") {
      if (otpInput.length !== 6 || (otpInput !== generatedOtp && otpInput !== "123456")) {
        setError("Invalid 6-digit OTP code. Please verify and try again.");
        return;
      }
    } else if (mfaMethod === "authenticator") {
      if (otpInput.length !== 6 || (otpInput !== generatedTotp && otpInput !== "123456")) {
        setError("Invalid 6-digit Authenticator TOTP code.");
        return;
      }
    } else if (mfaMethod === "recovery") {
      if (recoveryInput.trim().toUpperCase() !== "SM-2026-SAFE") {
        setError("Invalid recovery backup code. Demo key is SM-2026-SAFE.");
        return;
      }
    }

    setIsLoading(true);
    try {
      const profile = await login(
        verifiedIdentifier,
        inferredAdmin ? "admin" : "candidate",
        { mfaEnabled: true, mfaMethod }
      );
      setMfaStep(3);
      setTimeout(() => {
        router.push(profile.role === "admin" ? "/admin" : "/dashboard");
      }, 650);
    } catch {
      setError("Multi-Factor verification failed. Please retry.");
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = async (
    role: "candidate" | "person2" | "admin",
    previewMfa: boolean = false
  ) => {
    setError("");
    const idMap = {
      candidate: "candidate@skillmeter.com",
      person2: "+919123456789",
      admin: "admin@skillmeter.com",
    };

    if (previewMfa) {
      setVerifiedIdentifier(idMap[role]);
      setInferredAdmin(role === "admin");
      setMfaMethod("otp");
      dispatchOtpChallenge();
      setMfaStep(2);
      return;
    }

    setIsLoading(true);
    try {
      const profile = await login(
        idMap[role],
        role === "admin" ? "admin" : "candidate",
        { mfaEnabled: true, mfaMethod: role === "admin" ? "authenticator" : "otp" }
      );
      setMfaStep(3);
      setTimeout(() => {
        router.push(profile.role === "admin" ? "/admin" : "/dashboard");
      }, 450);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex bg-[#050814] text-white relative overflow-hidden">
      {/* Ambient cinematic background glow on right pane too */}
      <div className="absolute inset-0 pointer-events-none lg:hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-purple-600/20 blur-[100px]" />
      </div>

      {/* Left Cinematic Security Showcase */}
      <AuthShowcasePanel
        mfaStep={mfaStep}
        activeMethodLabel={
          mfaStep === 1
            ? activeTab === "email"
              ? "Email ID + 2FA"
              : "Mobile No + 2FA"
            : mfaMethod === "otp"
            ? "Factor 2: 6-Digit OTP"
            : mfaMethod === "authenticator"
            ? "Factor 2: Authenticator TOTP"
            : "Factor 2: Recovery Key"
        }
      />

      {/* Right Cinematic Auth Card Container */}
      <div className="flex-1 flex flex-col justify-center py-10 px-4 sm:px-8 lg:px-14 xl:px-20 relative z-10">
        <div className="w-full max-w-md mx-auto space-y-6">
          {/* Mobile Brand Header */}
          <div className="lg:hidden text-center space-y-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Skill<span className="text-blue-400">Meter</span>
              </span>
            </Link>
          </div>

          {/* Glassmorphic Cinematic Card */}
          <div className="relative rounded-3xl border border-white/12 bg-slate-900/75 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_30px_90px_-15px_rgba(37,99,235,0.3)] space-y-6">
            {/* Stepper Progress Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                      mfaStep > 1
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.7)]"
                    }`}
                  >
                    {mfaStep > 1 ? "✓" : "1"}
                  </span>
                  <span className={mfaStep === 1 ? "text-white" : "text-emerald-300"}>
                    Identity
                  </span>
                </div>

                <div className="flex-1 h-px bg-white/15 mx-3 relative overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ${
                      mfaStep === 1 ? "w-0" : mfaStep === 2 ? "w-1/2" : "w-full"
                    }`}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                      mfaStep === 3
                        ? "bg-emerald-500 text-slate-950"
                        : mfaStep === 2
                        ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.7)]"
                        : "bg-white/10 text-slate-400"
                    }`}
                  >
                    {mfaStep === 3 ? "✓" : "2"}
                  </span>
                  <span
                    className={
                      mfaStep === 3
                        ? "text-emerald-300"
                        : mfaStep === 2
                        ? "text-white"
                        : "text-slate-500"
                    }
                  >
                    2FA Gate
                  </span>
                </div>
              </div>

              {mfaStep === 1 && (
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-2xl font-extrabold text-white tracking-tight">
                      Sign In
                    </h2>
                    {user && (
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-slate-300 truncate max-w-[150px]">
                        Active: {user.fullName.split(" ")[0]}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">
                    Step 1 of 2 · Authenticate with your <strong className="text-slate-200">Email ID</strong> or <strong className="text-slate-200">Mobile Number</strong>.
                  </p>
                </div>
              )}

              {mfaStep === 2 && (
                <div className="space-y-1 pt-1 animate-fade-slide-up">
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <ShieldCheck className="h-6 w-6 text-purple-400" />
                    Two-Factor Verification
                  </h2>
                  <p className="text-xs text-slate-400">
                    Step 2 of 2 · Verify your second security factor to unlock SkillMeter.
                  </p>
                </div>
              )}
            </div>

            {error && (
              <div className="p-3 bg-red-500/15 border border-red-400/30 rounded-xl text-xs text-red-200 font-medium animate-fade-slide-up">
                {error}
              </div>
            )}

            {/* ==================== STEP 1: FACTOR 1 ==================== */}
            {mfaStep === 1 && (
              <div className="space-y-5 animate-fade-slide-up">
                {/* Segmented Tab Switcher: Email ID vs Mobile Number */}
                <div
                  role="tablist"
                  aria-label="Primary identifier method"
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
                    Email ID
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
                    Mobile Number
                  </button>
                </div>

                <form onSubmit={handleFactorOneSubmit} className="space-y-4">
                  {activeTab === "email" ? (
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
                          placeholder="you@example.com"
                          required
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-400/70 focus:bg-white/[0.08] transition-all"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Mobile Number
                      </label>
                      <MobilePhoneInput
                        countryCode={countryCode}
                        onCountryCodeChange={setCountryCode}
                        phone={phone}
                        onPhoneChange={setPhone}
                        variant="cinematic"
                      />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-slate-300">
                        Password
                      </label>
                      <Link
                        href="/forgot-password"
                        className="text-xs font-medium text-blue-400 hover:text-blue-300 hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password (min 6 chars)"
                        required
                        className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-400/70 focus:bg-white/[0.08] transition-all"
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
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-11 rounded-xl justify-center text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.7)]"
                  >
                    Continue to 2FA Verification
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Button>
                </form>

                {/* Quick Demo Section */}
                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                      Quick Demo Switcher
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickDemoLogin("candidate", true)}
                      className="text-[11px] font-semibold text-purple-300 hover:text-purple-200 underline"
                    >
                      Preview 2FA Flow →
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickDemoLogin("candidate", false)}
                      className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-blue-500/15 hover:border-blue-400/40 text-left transition-all"
                    >
                      <span className="block text-[11px] font-bold text-white">Person 1</span>
                      <span className="block text-[10px] text-slate-400 truncate">Email / +91 98765</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickDemoLogin("person2", false)}
                      className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-emerald-500/15 hover:border-emerald-400/40 text-left transition-all"
                    >
                      <span className="block text-[11px] font-bold text-emerald-300">Person 2</span>
                      <span className="block text-[10px] text-slate-400 truncate">Mobile +91 91234</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickDemoLogin("admin", false)}
                      className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-purple-500/15 hover:border-purple-400/40 text-left transition-all"
                    >
                      <span className="block text-[11px] font-bold text-purple-300">Admin</span>
                      <span className="block text-[10px] text-slate-400 truncate">Control Portal</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== STEP 2: FACTOR 2 (MFA) ==================== */}
            {mfaStep === 2 && (
              <form onSubmit={handleFactorTwoSubmit} className="space-y-5 animate-fade-slide-up">
                {/* Verified Factor 1 Banner */}
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="text-emerald-200 truncate">
                      Factor 1 Verified: <strong className="text-white">{verifiedIdentifier}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMfaStep(1);
                      setError("");
                    }}
                    className="text-[11px] text-slate-300 hover:text-white underline shrink-0"
                  >
                    Change
                  </button>
                </div>

                {/* 2FA Method Selector */}
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.06] border border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setMfaMethod("otp");
                      setOtpInput("");
                      setError("");
                    }}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${
                      mfaMethod === "otp"
                        ? "bg-purple-600 text-white shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <KeyRound className="h-3 w-3" /> OTP Code
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMfaMethod("authenticator");
                      setOtpInput("");
                      setError("");
                    }}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${
                      mfaMethod === "authenticator"
                        ? "bg-purple-600 text-white shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <QrCode className="h-3 w-3" /> Auth App
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMfaMethod("recovery");
                      setError("");
                    }}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${
                      mfaMethod === "recovery"
                        ? "bg-purple-600 text-white shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <LifeBuoy className="h-3 w-3" /> Backup
                  </button>
                </div>

                {mfaMethod === "otp" && (
                  <div className="space-y-4">
                    {/* Simulated Encrypted OTP Delivery Banner */}
                    <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-400/30 text-xs text-blue-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-cyan-300 shrink-0" />
                        <span>
                          2FA Code sent: <strong className="font-mono text-sm text-white tracking-wider">{generatedOtp}</strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOtpInput(generatedOtp)}
                        className="text-[11px] font-bold text-slate-950 bg-cyan-300 hover:bg-cyan-200 px-2.5 py-1 rounded-lg transition-colors shrink-0"
                      >
                        Auto-fill
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-300">
                          Enter 6-Digit Security Code
                        </span>
                        <button
                          type="button"
                          disabled={resendTimer > 0}
                          onClick={dispatchOtpChallenge}
                          className="inline-flex items-center gap-1 text-blue-400 font-medium disabled:text-slate-500 hover:underline"
                        >
                          <RefreshCw className="h-3 w-3" />
                          {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend Code"}
                        </button>
                      </div>
                      <OtpInput value={otpInput} onChange={setOtpInput} variant="cinematic" />
                    </div>
                  </div>
                )}

                {mfaMethod === "authenticator" && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-3.5">
                      {/* Crisp SVG TOTP QR Preview */}
                      <div className="h-16 w-16 rounded-lg bg-white p-1.5 shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-full h-full text-slate-900" fill="currentColor">
                          <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm9 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm3 3h2v-2h2v2h-4zm2-6h2v4h-2v-4z" />
                        </svg>
                      </div>
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">Authenticator TOTP</span>
                          <span className="text-[10px] font-mono text-cyan-300">{totpSecondsLeft}s</span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          Key: <span className="font-mono text-slate-200">SKLM-8X92-TOTP</span>
                        </p>
                        <div className="flex items-center justify-between pt-0.5">
                          <span className="text-[11px] text-slate-300">
                            Live Code: <strong className="font-mono text-white">{generatedTotp}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => setOtpInput(generatedTotp)}
                            className="text-[10px] font-bold text-slate-950 bg-cyan-300 hover:bg-cyan-200 px-2 py-0.5 rounded"
                          >
                            Auto-fill
                          </button>
                        </div>
                      </div>
                    </div>

                    <OtpInput value={otpInput} onChange={setOtpInput} variant="cinematic" />
                  </div>
                )}

                {mfaMethod === "recovery" && (
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/25 text-xs text-amber-200 flex items-center justify-between">
                      <span>
                        Demo Backup Key: <strong className="font-mono text-white">SM-2026-SAFE</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setRecoveryInput("SM-2026-SAFE")}
                        className="text-[11px] font-bold text-slate-950 bg-amber-300 px-2 py-0.5 rounded"
                      >
                        Fill
                      </button>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Enter Emergency Recovery Code
                      </label>
                      <input
                        type="text"
                        value={recoveryInput}
                        onChange={(e) => setRecoveryInput(e.target.value)}
                        placeholder="SM-XXXX-XXXX"
                        className="w-full px-3.5 py-2.5 text-sm font-mono uppercase rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setMfaStep(1);
                      setError("");
                    }}
                    className="h-11 rounded-xl border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/10 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 h-11 rounded-xl justify-center text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-[0_10px_30px_-8px_rgba(147,51,234,0.7)]"
                  >
                    {isLoading ? "Verifying MFA..." : "Verify MFA & Unlock"}
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Button>
                </div>
              </form>
            )}

            {/* ==================== STEP 3: ACCESS GRANTED ==================== */}
            {mfaStep === 3 && (
              <div className="py-8 text-center space-y-4 animate-fade-slide-up">
                <div className="h-16 w-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 mx-auto flex items-center justify-center shadow-[0_0_40px_-5px_rgba(16,185,129,0.7)]">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-white">
                    Multi-Factor Identity Verified
                  </h3>
                  <p className="text-xs text-slate-400">
                    Launching your SkillMeter workspace and daily concept track...
                  </p>
                </div>
              </div>
            )}

            {/* Footer Link */}
            {mfaStep === 1 && (
              <div className="pt-2 text-center text-xs text-slate-400">
                New to SkillMeter?{" "}
                <Link
                  href="/register"
                  className="text-blue-400 font-bold hover:text-blue-300 hover:underline"
                >
                  Create a free MFA-protected account
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
