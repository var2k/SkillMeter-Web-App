"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Mail,
  Smartphone,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { isValidEmail, isValidMobile, normalizeMobileNumber } from "@/lib/validations/auth";
import { AuthShowcasePanel } from "@/components/auth/AuthShowcasePanel";
import { MobilePhoneInput } from "@/components/auth/MobilePhoneInput";

export default function ForgotPasswordPage() {
  const [method, setMethod] = useState<"email" | "mobile">("email");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (method === "email" && !isValidEmail(email)) {
      setError("Please enter a valid registered email address.");
      return;
    }
    if (method === "mobile" && !isValidMobile(phone)) {
      setError("Please enter a valid registered mobile number.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 500);
  };

  const displayTarget =
    method === "email" ? email : normalizeMobileNumber(phone, countryCode);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex bg-[#050814] text-white relative overflow-hidden">
      <AuthShowcasePanel mfaStep={1} activeMethodLabel="MFA Credential Recovery" />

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

          <div className="rounded-3xl border border-white/12 bg-slate-900/75 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_30px_90px_-15px_rgba(37,99,235,0.3)] space-y-6 animate-fade-slide-up">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Reset your password
              </h2>
              <p className="text-xs text-slate-400">
                Recover access securely via your registered Email ID or Mobile Number.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-4 space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white">
                    {method === "email" ? "Recovery Link Sent" : "Reset OTP Dispatched"}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We sent password recovery instructions to{" "}
                    <strong className="text-white">{displayTarget}</strong>.
                  </p>
                </div>
                <Link href="/login" className="block">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full h-10 rounded-xl text-xs font-semibold border-white/15 bg-white/[0.05] text-white hover:bg-white/10"
                  >
                    Return to Sign In
                  </Button>
                </Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 p-1 rounded-xl bg-white/[0.06] border border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setMethod("email");
                      setError("");
                    }}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      method === "email"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email ID
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMethod("mobile");
                      setError("");
                    }}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      method === "mobile"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile Number
                  </button>
                </div>

                {error && (
                  <div className="p-3 bg-red-500/15 border border-red-400/30 rounded-xl text-xs text-red-200 font-medium">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {method === "email" ? (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Registered Email ID
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          required
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/70"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Registered Mobile Number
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

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 rounded-xl justify-center text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-[0_10px_30px_-8px_rgba(79,70,229,0.7)]"
                  >
                    {isLoading
                      ? "Sending..."
                      : method === "email"
                      ? "Send Reset Link"
                      : "Send Reset OTP"}
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Button>
                </form>
              </>
            )}

            <div className="pt-2 border-t border-white/10 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs text-blue-400 font-semibold hover:text-blue-300 hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
