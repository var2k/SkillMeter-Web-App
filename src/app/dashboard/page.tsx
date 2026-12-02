"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Award,
  ArrowRight,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  Flame,
  Calendar,
  FastForward,
  RotateCcw,
  Users,
} from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";
import { AssessmentService } from "@/services/assessment.service";
import { StreakService, STREAK_UPDATED_EVENT } from "@/services/streak.service";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { PerformanceReport } from "@/types/assessment";
import { UserStreakState } from "@/types/streak";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function CandidateDashboardPage() {
  const { user, isLoading } = useAuth();
  const [reports, setReports] = useState<PerformanceReport[]>([]);
  const [streak, setStreak] = useState<UserStreakState | null>(null);
  const [effectiveDate, setEffectiveDate] = useState<string>("");
  const [simOffset, setSimOffset] = useState<number>(0);

  const refreshDashboard = useCallback(() => {
    if (isLoading) return;
    const uid = user?.id || "guest";
    setReports(AssessmentService.getAllReports(uid));
    setStreak(StreakService.getUserStreak(uid));
    setEffectiveDate(StreakService.getEffectiveDateStr());
    setSimOffset(StreakService.getSimulatedDayOffset());
  }, [user?.id, isLoading]);

  useEffect(() => {
    refreshDashboard();
    window.addEventListener(STREAK_UPDATED_EVENT, refreshDashboard);
    return () => window.removeEventListener(STREAK_UPDATED_EVENT, refreshDashboard);
  }, [refreshDashboard]);

  const handleSimulateNextDay = () => {
    StreakService.advanceSimulatedDay(1);
    refreshDashboard();
  };

  const handleResetClock = () => {
    StreakService.resetSimulatedDay();
    refreshDashboard();
  };

  const totalCompleted = reports.length;
  const uniqueSkills = new Set(reports.map((r) => r.skillId)).size;
  const averageScore =
    totalCompleted > 0
      ? Math.round(reports.reduce((acc, r) => acc + r.rawScorePercentage, 0) / totalCompleted)
      : 0;
  const expertBadges = reports.filter((r) => r.skillLevel === "Expert").length;

  const latestReport = reports[0];
  const activeDay = streak?.activeConceptDay || 1;
  const excelConcept = AssessmentService.getDayConcept("skill-excel", activeDay);
  const pythonConcept = AssessmentService.getDayConcept("skill-python", activeDay);
  const sqlConcept = AssessmentService.getDayConcept("skill-sql", activeDay);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Banner */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                <span>Verified Candidate Profile</span>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {user?.email || user?.phone || "guest"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome back, {user?.fullName || "Candidate"}
            </h1>
            <p className="text-xs text-slate-500 max-w-xl">
              Target Role: <strong className="text-slate-800">{user?.targetRole || "Full Stack Engineer"}</strong>. Your profile tracks independent daily streaks and concept progression.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <Link href="/login">
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <Users className="h-3.5 w-3.5" /> Switch User
              </Button>
            </Link>
            <Link href="/dashboard/history">
              <Button variant="outline" size="sm" className="text-xs">
                View History
              </Button>
            </Link>
            <Link href="/skills">
              <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700 shadow-sm text-xs">
                Take New Assessment <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Daily Streak Policy & Concept Rotation Card */}
        {streak && (
          <Card className="border-amber-200/90 shadow-sm bg-white overflow-hidden">
            <div className="bg-gradient-to-r from-amber-50 via-orange-50/60 to-blue-50/70 p-6 border-b border-amber-100">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="warning" className="text-xs font-bold gap-1 px-2.5 py-0.5">
                      <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-600" />
                      Daily Streak Policy
                    </Badge>
                    <Badge variant="default" className="text-xs font-bold gap-1 px-2.5 py-0.5">
                      <Calendar className="h-3.5 w-3.5" />
                      Your Active Track: Day {activeDay}
                    </Badge>
                    <span className="text-[11px] font-mono text-slate-500">
                      Effective Date: {effectiveDate}
                    </span>
                  </div>

                  <h2 className="text-xl font-extrabold text-slate-900">
                    {streak.completedToday
                      ? `Today's Streak Secured! (${streak.currentStreak} Day Streak 🔥)`
                      : streak.currentStreak > 0
                      ? `Complete 1 test today to extend your streak to ${streak.currentStreak + 1} Days!`
                      : "Complete any test today to start your Day 1 Streak!"}
                  </h2>
                  <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                    Under the SkillMeter Streak Policy, completing an assessment today awards 1 streak and covers <strong>Day {activeDay} concepts</strong>. Logging in on a new day automatically unlocks <strong>Day {activeDay + (streak.completedToday ? 1 : 0)} concepts</strong> and rotates to brand-new questions. Every new candidate starts fresh on their own Day 1.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 bg-white p-3.5 rounded-xl border border-amber-200/70 shrink-0 text-center">
                  <div className="px-2">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Current Streak
                    </span>
                    <span className="text-2xl font-black text-amber-600">
                      {streak.currentStreak} 🔥
                    </span>
                  </div>
                  <div className="px-2 border-x border-slate-100">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Best Streak
                    </span>
                    <span className="text-2xl font-black text-slate-900">
                      {streak.longestStreak}
                    </span>
                  </div>
                  <div className="px-2">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Concept Day
                    </span>
                    <span className="text-2xl font-black text-blue-600">
                      Day {activeDay}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Active Day Concept Cards */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Your Day {activeDay} Active Concepts (Questions Rotate Automatically Each Day):
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: "skill-excel", name: "Microsoft Excel", concept: excelConcept },
                    { id: "skill-python", name: "Python", concept: pythonConcept },
                    { id: "skill-sql", name: "SQL & Databases", concept: sqlConcept },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-slate-900">{item.name}</span>
                          <Badge variant="purple" className="text-[10px]">
                            Day {activeDay}
                          </Badge>
                        </div>
                        <p className="text-xs font-semibold text-blue-700">
                          {item.concept.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                          {item.concept.description}
                        </p>
                      </div>
                      <Link href={`/assessment/${item.id}/instructions`}>
                        <Button size="sm" variant="outline" className="w-full text-xs gap-1.5 bg-white">
                          Take Day {activeDay} Test <ArrowRight className="h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* QA / Demo Day Simulator Bar */}
              <div className="p-3.5 rounded-xl bg-slate-100/80 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="text-slate-600">
                  <strong className="text-slate-900">Test Multi-Day Streak & Question Rotation:</strong>{" "}
                  Simulated Date is <span className="font-mono font-bold text-slate-900">{effectiveDate}</span>
                  {simOffset > 0 && (
                    <span className="ml-1.5 text-blue-600 font-semibold">
                      (+{simOffset} day{simOffset === 1 ? "" : "s"} ahead of real today)
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleSimulateNextDay}
                    className="h-8 text-xs gap-1.5 bg-white hover:bg-blue-50"
                  >
                    <FastForward className="h-3.5 w-3.5 text-blue-600" />
                    Simulate Next Day Login (+1 Day)
                  </Button>
                  {simOffset > 0 && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={handleResetClock}
                      className="h-8 text-xs gap-1 text-slate-600"
                    >
                      <RotateCcw className="h-3 w-3" /> Reset Today
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Overview Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Completed Tests
              </span>
              <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <FileText className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">
              {totalCompleted}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Submitted by {user?.fullName?.split(" ")[0] || "you"}</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Skills Evaluated
              </span>
              <div className="h-8 w-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">
              {uniqueSkills}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Unique technical competencies</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Average Score
              </span>
              <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <TrendingUp className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-emerald-600 mt-2">
              {averageScore}%
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Across your attempts</p>
          </Card>

          <Card className="p-5 border-slate-200/90 shadow-xs bg-white">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Expert Badges
              </span>
              <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Award className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-amber-600 mt-2">
              {expertBadges}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Passed Practical Competency Gate</p>
          </Card>
        </div>

        {/* Recent Assessment Attempts Table */}
        <Card className="border-slate-200/90 shadow-sm bg-white overflow-hidden">
          <CardHeader className="p-6 pb-4 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base text-slate-900">
                Your Assessment Evaluations
              </CardTitle>
              <p className="text-xs text-slate-500 mt-0.5">
                Every attempt tracks your Concept Day, proficiency level, mistake taxonomy, and roadmap.
              </p>
            </div>
            <Link href="/dashboard/history" className="text-xs text-blue-600 font-semibold hover:underline">
              View all
            </Link>
          </CardHeader>

          <CardContent className="p-0 overflow-x-auto">
            {reports.length > 0 ? (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="p-4 pl-6">Skill Domain</th>
                    <th className="p-4">Day & Concept</th>
                    <th className="p-4">Score</th>
                    <th className="p-4">Proficiency Tier</th>
                    <th className="p-4">Date Evaluated</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reports.slice(0, 5).map((rep) => {
                    const dateStr = new Date(rep.completedAt).toLocaleDateString();

                    return (
                      <tr key={rep.attemptId} className="hover:bg-slate-50/60 transition-colors">
                        <td className="p-4 pl-6 font-semibold text-slate-900">
                          {rep.skillName}
                        </td>
                        <td className="p-4">
                          <Badge variant="default" className="text-[10px]">
                            Day {rep.conceptDay || 1}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-slate-900">{rep.rawScorePercentage}%</span>
                          <span className="text-slate-400 text-[10px] ml-1">
                            ({rep.correctCount}/{rep.totalQuestions})
                          </span>
                        </td>
                        <td className="p-4">
                          <Badge
                            variant={
                              rep.skillLevel === "Expert"
                                ? "success"
                                : rep.skillLevel === "Advanced"
                                ? "purple"
                                : rep.skillLevel === "Intermediate"
                                ? "warning"
                                : "destructive"
                            }
                            className="text-[10px] font-bold"
                          >
                            {rep.skillLevel}
                          </Badge>
                        </td>
                        <td className="p-4 text-slate-500">{dateStr}</td>
                        <td className="p-4 pr-6 text-right space-x-2">
                          <Link href={`/analysis/${rep.attemptId}`}>
                            <Button variant="outline" size="sm" className="text-[11px] h-7 px-2">
                              Analysis
                            </Button>
                          </Link>
                          <Link href={`/roadmap/${rep.skillId}`}>
                            <Button size="sm" className="text-[11px] h-7 px-2 bg-blue-600 hover:bg-blue-700">
                              Roadmap
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center space-y-3">
                <p className="text-sm font-semibold text-slate-700">
                  No completed assessments for {user?.fullName || "this account"} yet.
                </p>
                <p className="text-xs text-slate-500">
                  Start your Day {activeDay} assessment to earn your first streak and generate a performance report.
                </p>
                <Link href="/assessment/skill-excel/instructions">
                  <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                    Start Day {activeDay} Excel Assessment
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Strengths & Weaknesses Grid from Latest Attempt */}
        {latestReport && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-slate-200/90 shadow-sm bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Demonstrated Technical Strengths
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Topics where you scored ≥ 75% accuracy in {latestReport.skillName}
                  </p>
                </div>
              </div>
              <ul className="space-y-2 text-xs">
                {latestReport.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-50/60 text-emerald-900 border border-emerald-100">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium">{str}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-slate-200/90 shadow-sm bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    High Priority Knowledge Gaps
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Topics requiring targeted study to elevate your tier
                  </p>
                </div>
              </div>
              <ul className="space-y-2 text-xs">
                {latestReport.weaknesses.map((wk, idx) => (
                  <li key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-red-50/60 text-red-900 border border-red-100">
                    <AlertCircle className="h-3.5 w-3.5 text-red-600 shrink-0" />
                    <span className="font-medium">{wk}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}

        {/* Recommended Next Assessments */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Recommended Next Assessments
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Complementary technical skills aligned with your career trajectory.
              </p>
            </div>
            <Link href="/skills">
              <Button variant="outline" size="sm" className="text-xs">
                Browse All Skills
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {ALL_SKILLS.filter((s) => s.popular && !reports.some((r) => r.skillId === s.id))
              .slice(0, 3)
              .map((skill) => (
                <div
                  key={skill.id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 flex flex-col justify-between space-y-3 transition-colors"
                >
                  <div>
                    <Badge variant="secondary" className="text-[10px] mb-1">
                      {skill.categoryName}
                    </Badge>
                    <h4 className="text-sm font-bold text-slate-900">{skill.name}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {skill.description}
                    </p>
                  </div>
                  <Link href={`/assessment/${skill.id}/instructions`}>
                    <Button size="sm" className="w-full text-xs gap-1.5 bg-blue-600 hover:bg-blue-700">
                      Start Day {activeDay} Test <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
