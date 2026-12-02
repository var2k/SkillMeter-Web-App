"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  BookOpen,
  FileQuestion,
  Users,
  BarChart3,
  ArrowRight,
  PlusCircle,
  Sparkles,
  Layers,
  Award,
} from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";
import { ALL_SKILLS, SKILL_CATEGORIES } from "@/lib/constants/skills-data";
import { QUESTION_BANK } from "@/lib/constants/question-bank";
import { DAY_2_QUESTION_BANK } from "@/lib/constants/day-concept-questions";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminPortalPage() {
  const { user } = useAuth();

  const totalQuestions =
    Object.values(QUESTION_BANK).reduce((acc, arr) => acc + arr.length, 0) +
    Object.values(DAY_2_QUESTION_BANK).reduce((acc, arr) => acc + arr.length, 0);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
              <span>Platform Administration & Evaluation Governance</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              SkillMeter Admin Control Center
            </h1>
            <p className="text-xs text-slate-300 max-w-xl">
              Manage question banks, answer keys, difficulty calibrations, category hierarchies, and system-wide candidate evaluation analytics.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/admin/questions">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-xs gap-1.5">
                <PlusCircle className="h-3.5 w-3.5" /> Manage Questions
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="border-slate-700 text-white hover:bg-slate-800 text-xs">
                Candidate View
              </Button>
            </Link>
          </div>
        </div>

        {/* Admin Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Active Question Bank
            </span>
            <div className="text-3xl font-black text-slate-900 mt-2">
              {totalQuestions}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Verified across Excel, Python & SQL</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Registered Skills
            </span>
            <div className="text-3xl font-black text-purple-600 mt-2">
              {ALL_SKILLS.length}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Across 7 standardized categories</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Categories Defined
            </span>
            <div className="text-3xl font-black text-blue-600 mt-2">
              {SKILL_CATEGORIES.length}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Office, Programming, Cloud, etc.</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Practical Gate Rule
            </span>
            <div className="text-3xl font-black text-emerald-600 mt-2">
              80% Min
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Enforced on scenario/debugging</p>
          </Card>
        </div>

        {/* Admin Modules Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/admin/questions">
            <Card className="h-full border-slate-200/90 hover:border-blue-400 hover:shadow-card transition-all p-6 flex flex-col justify-between group bg-white">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <FileQuestion className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  Question Bank & Answer Keys
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Review, edit, and add questions with secure server-side answers, difficulty weights, and mistake classifications.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-blue-600">
                Manage Questions <ArrowRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/skills">
            <Card className="h-full border-slate-200/90 hover:border-purple-400 hover:shadow-card transition-all p-6 flex flex-col justify-between group bg-white">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                  Skills & Category Architect
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Define new skills, configure time limits, customize passing thresholds, and specify key syllabus topics.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-purple-600">
                Manage Skills <ArrowRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/analytics">
            <Card className="h-full border-slate-200/90 hover:border-emerald-400 hover:shadow-card transition-all p-6 flex flex-col justify-between group bg-white">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  Platform Evaluation Analytics
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Monitor candidate scoring percentiles, most frequent mistake categories, and assessment completion rates.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-emerald-600">
                View Analytics <ArrowRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/users">
            <Card className="h-full border-slate-200/90 hover:border-amber-400 hover:shadow-card transition-all p-6 flex flex-col justify-between group bg-white">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  Candidate & Role Governance
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Manage candidate profiles, assign evaluator or admin permissions, and inspect candidate attempt logs.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-amber-600">
                Manage Users <ArrowRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
