"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Flame,
  Lock,
  CheckCircle2,
  KeyRound,
  Fingerprint,
} from "lucide-react";

interface AuthShowcasePanelProps {
  mfaStep?: 1 | 2 | 3;
  activeMethodLabel?: string;
}

export function AuthShowcasePanel({
  mfaStep = 1,
  activeMethodLabel = "Email / Mobile + 2FA",
}: AuthShowcasePanelProps) {
  return (
    <div className="hidden lg:flex lg:w-[48%] xl:w-1/2 relative overflow-hidden bg-[#040712] text-white flex-col justify-between p-12 xl:p-16 border-r border-white/10">
      {/* Cinematic animated aurora & spotlight layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-blue-600/25 blur-[110px] animate-aurora" />
        <div className="absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-purple-600/25 blur-[110px] animate-aurora-delayed" />
        <div className="absolute -bottom-28 left-1/3 w-[22rem] h-[22rem] rounded-full bg-cyan-500/15 blur-[100px]" />
        {/* Subtle studio grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      {/* Top Brand Header */}
      <div className="relative z-10 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-3 group">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-[0_0_25px_-4px_rgba(59,130,246,0.7)] group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-tight text-white">
              Skill<span className="text-blue-400">Meter</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
              Zero-Trust Engine
            </span>
          </div>
        </Link>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[11px] font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          MFA Protected
        </div>
      </div>

      {/* Center Cinematic Headline & Live MFA Security Telemetry */}
      <div className="relative z-10 space-y-8 my-auto py-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-blue-200 text-xs font-medium backdrop-blur-md">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
            <span>Multi-Factor Authentication · {activeMethodLabel}</span>
          </div>

          <h1 className="text-3xl xl:text-[2.65rem] font-extrabold tracking-tight leading-[1.12]">
            Verified Identity.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
              Authentic Skill Mastery
            </span>
            .
          </h1>
          <p className="text-sm text-slate-300/90 max-w-md leading-relaxed">
            Every SkillMeter session is guarded by two-step Multi-Factor Authentication, server-side scoring integrity, and personalized Day-by-Day concept rotation.
          </p>
        </div>

        {/* Live Cinematic MFA Verification Pipeline Card */}
        <div className="relative max-w-md rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-5 overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]">
          {/* Light sweep animation */}
          <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent animate-scan-sweep pointer-events-none" />

          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Live Security Pipeline
            </span>
            <span className="text-[11px] font-mono text-cyan-300">
              {mfaStep === 1
                ? "STAGE 01 / 02"
                : mfaStep === 2
                ? "STAGE 02 / 02"
                : "ACCESS GRANTED"}
            </span>
          </div>

          <div className="space-y-3">
            {/* Stage 1 */}
            <div
              className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                mfaStep > 1
                  ? "bg-emerald-500/10 border-emerald-400/30"
                  : "bg-blue-500/10 border-blue-400/35 shadow-[0_0_20px_-6px_rgba(59,130,246,0.5)]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                    mfaStep > 1
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-blue-500/20 text-blue-300"
                  }`}
                >
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">
                    Factor 1 · Primary Credential
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Email ID or Mobile Number + Password
                  </div>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  mfaStep > 1
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-blue-500/20 text-blue-200"
                }`}
              >
                {mfaStep > 1 ? "Verified" : "Active"}
              </span>
            </div>

            {/* Stage 2 */}
            <div
              className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                mfaStep === 3
                  ? "bg-emerald-500/10 border-emerald-400/30"
                  : mfaStep === 2
                  ? "bg-purple-500/15 border-purple-400/45 shadow-[0_0_25px_-6px_rgba(168,85,247,0.55)]"
                  : "bg-white/[0.02] border-white/10 opacity-70"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                    mfaStep === 3
                      ? "bg-emerald-500/20 text-emerald-300"
                      : mfaStep === 2
                      ? "bg-purple-500/25 text-purple-300"
                      : "bg-white/10 text-slate-400"
                  }`}
                >
                  <KeyRound className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">
                    Factor 2 · MFA Challenge
                  </div>
                  <div className="text-[11px] text-slate-400">
                    6-Digit OTP, Authenticator TOTP, or Backup Key
                  </div>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  mfaStep === 3
                    ? "bg-emerald-500/20 text-emerald-300"
                    : mfaStep === 2
                    ? "bg-purple-500/25 text-purple-200 animate-pulse"
                    : "bg-white/10 text-slate-400"
                }`}
              >
                {mfaStep === 3 ? "Passed" : mfaStep === 2 ? "Pending" : "Standby"}
              </span>
            </div>

            {/* Stage 3 */}
            <div
              className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                mfaStep === 3
                  ? "bg-cyan-500/15 border-cyan-400/45 shadow-[0_0_25px_-6px_rgba(34,211,238,0.5)]"
                  : "bg-white/[0.02] border-white/10 opacity-60"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center">
                  <Flame className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">
                    Streak & Day Concept Unlock
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Daily Question Rotation & Verified Reports
                  </div>
                </div>
              </div>
              <Fingerprint
                className={`h-4 w-4 ${
                  mfaStep === 3 ? "text-cyan-300" : "text-slate-500"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="relative z-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 border-t border-white/10 pt-6">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          2FA Enforced
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          Email & Mobile Synced
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          Practical Competency Gate
        </span>
      </div>
    </div>
  );
}
