"use client";

import React from "react";
import Link from "next/link";
import {
  BarChart3,
  ArrowLeft,
  TrendingUp,
  Brain,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AdminAnalyticsPage() {
  const tierDistribution = [
    { tier: "Beginner (0-39%)", percentage: 22, count: 184, color: "bg-red-500" },
    { tier: "Intermediate (40-64%)", percentage: 46, count: 382, color: "bg-amber-500" },
    { tier: "Advanced (65-84%)", percentage: 24, count: 200, color: "bg-purple-500" },
    { tier: "Expert (85-100% + Gate)", percentage: 8, count: 68, color: "bg-emerald-500" },
  ];

  const mistakeBreakdown = [
    { kind: "Conceptual Mistakes", share: 38, count: 412, note: "Fundamental misunderstanding of core paradigm" },
    { kind: "Logical Mistakes", share: 26, count: 284, note: "Flaws in deduction and unhandled edge cases" },
    { kind: "Application Mistakes", share: 18, count: 196, note: "Choosing sub-optimal pattern for practical task" },
    { kind: "Syntax Mistakes", share: 11, count: 120, note: "Minor grammatical and parameter ordering errors" },
    { kind: "Calculation Mistakes", share: 7, count: 76, note: "Arithmetic, percentage or frame errors" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <Link
            href="/admin"
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Admin Overview
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Platform Assessment Analytics
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Evaluation distribution, mistake diagnostics frequency, and practical gate enforcement metrics.
              </p>
            </div>
            <Badge variant="secondary" className="text-xs font-mono">
              Live Cohort Data
            </Badge>
          </div>
        </div>

        {/* Top Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Total Cohort Evaluated
            </span>
            <div className="text-2xl font-black text-slate-900 mt-1">834 Candidates</div>
            <p className="text-[10px] text-slate-500 mt-1">Active evaluation sessions</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Practical Gate Pass Rate
            </span>
            <div className="text-2xl font-black text-blue-600 mt-1">31.2%</div>
            <p className="text-[10px] text-slate-500 mt-1">Scored ≥80% on practical tasks</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Median Score
            </span>
            <div className="text-2xl font-black text-purple-600 mt-1">58.4%</div>
            <p className="text-[10px] text-slate-500 mt-1">Across all assessment topics</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Expert Verification
            </span>
            <div className="text-2xl font-black text-emerald-600 mt-1">68 Badges</div>
            <p className="text-[10px] text-slate-500 mt-1">Only 8.1% earn Expert status</p>
          </Card>
        </div>

        {/* Tier Distribution Bar Breakdown */}
        <Card className="border-slate-200/90 shadow-sm bg-white p-6 space-y-6">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base text-slate-900">
              Candidate Proficiency Tier Distribution
            </CardTitle>
            <span className="text-xs text-slate-400 font-medium">
              4-Tier Taxonomy Standard
            </span>
          </div>

          <div className="space-y-4">
            {tierDistribution.map((t) => (
              <div key={t.tier} className="space-y-1.5 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-slate-800">{t.tier}</span>
                  <span className="text-slate-600 font-mono">
                    {t.count} Candidates ({t.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div className={`h-full ${t.color}`} style={{ width: `${t.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Mistake Taxonomy Frequency */}
        <Card className="border-slate-200/90 shadow-sm bg-white p-6 space-y-6">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base text-slate-900 flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-600" />
              Most Frequent Candidate Mistake Categories
            </CardTitle>
            <span className="text-xs text-slate-400">
              Diagnostic Frequency Analysis
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mistakeBreakdown.map((m) => (
              <div
                key={m.kind}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{m.kind}</span>
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {m.share}% ({m.count} logs)
                  </Badge>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">{m.note}</p>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-600 h-full" style={{ width: `${m.share * 2}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
