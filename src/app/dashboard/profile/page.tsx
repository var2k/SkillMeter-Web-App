"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Smartphone,
  Briefcase,
  ArrowLeft,
  Check,
  LogOut,
  ShieldCheck,
  KeyRound,
  QrCode,
  LifeBuoy,
} from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";
import { MfaMethod } from "@/types/user";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CandidateProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || "Alex Taylor");
  const [phone, setPhone] = useState(user?.phone || "");
  const [targetRole, setTargetRole] = useState(user?.targetRole || "Full Stack Engineer");
  const [bio, setBio] = useState(
    user?.bio || "Preparing for technical interviews and senior developer assessments."
  );
  const [mfaEnabled, setMfaEnabled] = useState<boolean>(user?.mfaEnabled ?? true);
  const [mfaMethod, setMfaMethod] = useState<MfaMethod>(user?.mfaMethod ?? "otp");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setPhone(user.phone || "");
      setTargetRole(user.targetRole || "");
      setBio(user.bio || "");
      setMfaEnabled(user.mfaEnabled ?? true);
      setMfaMethod(user.mfaMethod ?? "otp");
    }
  }, [user]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName,
      phone: phone.trim() || undefined,
      targetRole,
      bio,
      mfaEnabled,
      mfaMethod,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Dashboard
          </Link>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Candidate Profile & MFA Security
            </h1>
            <div className="flex items-center gap-2">
              {mfaEnabled && (
                <Badge variant="success" className="text-xs gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" /> 2FA Active
                </Badge>
              )}
              {user?.authMethod && (
                <Badge variant="default" className="text-xs capitalize">
                  Signed in via {user.authMethod}
                </Badge>
              )}
              <Badge variant="secondary" className="text-xs capitalize">
                Role: {user?.role || "candidate"}
              </Badge>
            </div>
          </div>
        </div>

        <Card className="border-slate-200/90 shadow-sm bg-white">
          <CardHeader className="p-6 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-slate-900">Personal Information</CardTitle>
              <p className="text-xs text-slate-500 mt-0.5">
                Link both Email ID and Mobile Number and configure your Multi-Factor Authentication factor.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="text-xs text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200 gap-1.5"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </Button>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={handleSave} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      value={user?.email || "Not linked (Mobile-only account)"}
                      disabled
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+919876543210"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Technical Role
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Professional Bio / Background
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full p-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>

              {/* Multi-Factor Authentication Security Block */}
              <div className="p-5 rounded-2xl bg-slate-950 text-white space-y-4 border border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Multi-Factor Authentication (2FA)
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        Protect your streak, assessments, and verified badges with a second factor.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMfaEnabled(!mfaEnabled)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      mfaEnabled
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                        : "bg-slate-800 text-slate-400 border border-slate-700"
                    }`}
                  >
                    {mfaEnabled ? "Enabled" : "Disabled"}
                  </button>
                </div>

                {mfaEnabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setMfaMethod("otp")}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${
                        mfaMethod === "otp"
                          ? "bg-blue-600/25 border-blue-400 text-white"
                          : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]"
                      }`}
                    >
                      <KeyRound className="h-4 w-4 text-cyan-400 mb-1.5" />
                      <div className="font-bold">SMS / Email OTP</div>
                      <div className="text-[10px] text-slate-400">6-digit one-time code</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMfaMethod("authenticator")}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${
                        mfaMethod === "authenticator"
                          ? "bg-purple-600/25 border-purple-400 text-white"
                          : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]"
                      }`}
                    >
                      <QrCode className="h-4 w-4 text-purple-400 mb-1.5" />
                      <div className="font-bold">Authenticator App</div>
                      <div className="text-[10px] text-slate-400">30s rotating TOTP</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMfaMethod("recovery")}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${
                        mfaMethod === "recovery"
                          ? "bg-amber-600/25 border-amber-400 text-white"
                          : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]"
                      }`}
                    >
                      <LifeBuoy className="h-4 w-4 text-amber-400 mb-1.5" />
                      <div className="font-bold">Recovery Key</div>
                      <div className="text-[10px] text-slate-400 font-mono">SM-2026-SAFE</div>
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-2 flex items-center justify-between">
                {saved ? (
                  <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <Check className="h-4 w-4" /> Profile & MFA settings updated!
                  </span>
                ) : (
                  <span />
                )}
                <Button type="submit" size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
