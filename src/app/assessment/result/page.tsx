"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  ShieldAlert,
  Brain,
  Compass,
  RotateCcw,
  BookOpen,
  Gauge,
  Sparkles,
  Flame,
  Calendar,
} from "lucide-react";
import { AssessmentService } from "@/services/assessment.service";
import { PerformanceReport } from "@/types/assessment";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const attemptId = searchParams.get("id");
  const [report, setReport] = useState<PerformanceReport | null>(null);

  useEffect(() => {
    if (attemptId) {
      const data = AssessmentService.getReport(attemptId);
      if (data) {
        setReport(data);
      } else {
        // Fallback: check most recent report
        const all = AssessmentService.getAllReports();
        if (all.length > 0) {
          setReport(all[0]);
        }
      }
    } else {
      const all = AssessmentService.getAllReports();
      if (all.length > 0) {
        setReport(all[0]);
      }
    }
  }, [attemptId]);

  if (!report) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <p className="text-sm text-slate-500">Loading performance report...</p>
          <Link href="/skills">
            <Button size="sm">Browse Assessments</Button>
          </Link>
        </div>
      </div>
    );
  }

  const badgeVariants: Record<string, "destructive" | "warning" | "purple" | "success"> = {
    Beginner: "destructive",
    Intermediate: "warning",
    Advanced: "purple",
    Expert: "success",
  };

  const minutes = Math.floor(report.totalTimeSpentSeconds / 60);
  const seconds = report.totalTimeSpentSeconds % 60;

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-2">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>Verified Assessment Result</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {report.skillName} Performance Report
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Assessment Attempt ID: <span className="font-mono">{report.attemptId}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href={`/assessment/${report.skillId}/instructions`}>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <RotateCcw className="h-3.5 w-3.5" /> Retake Test
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm" className="gap-1.5 text-xs bg-slate-900 hover:bg-slate-800">
                <Gauge className="h-3.5 w-3.5" /> My Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* Primary Classification Hero Card */}
        <Card className="border-slate-200/90 shadow-card bg-white overflow-hidden">
          <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold tracking-wider uppercase text-blue-200 block">
                  Overall Verified Classification
                </span>
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                    {report.skillLevel}
                  </h2>
                  <Badge
                    variant={badgeVariants[report.skillLevel] || "default"}
                    className="text-xs px-3 py-1 font-bold"
                  >
                    Tier {report.skillLevel === "Expert" ? "IV" : report.skillLevel === "Advanced" ? "III" : report.skillLevel === "Intermediate" ? "II" : "I"}
                  </Badge>
                </div>
                <p className="text-xs text-blue-100 max-w-xl leading-relaxed pt-1">
                  {report.levelExplanation}
                </p>
              </div>

              {/* Score circle badge */}
              <div className="flex flex-col items-center justify-center h-28 w-28 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shrink-0 text-center">
                <span className="text-3xl font-black text-white">
                  {report.rawScorePercentage}%
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-200">
                  Total Score
                </span>
              </div>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-slate-50 border-b border-slate-100 text-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Correct Answers
              </span>
              <span className="text-lg font-black text-emerald-600 flex items-center justify-center gap-1 mt-0.5">
                <CheckCircle2 className="h-4 w-4" /> {report.correctCount} / {report.totalQuestions}
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Incorrect Answers
              </span>
              <span className="text-lg font-black text-red-600 flex items-center justify-center gap-1 mt-0.5">
                <XCircle className="h-4 w-4" /> {report.incorrectCount}
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Accuracy Rate
              </span>
              <span className="text-lg font-black text-blue-600 mt-0.5 block">
                {report.rawScorePercentage}%
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Time Taken
              </span>
              <span className="text-lg font-black text-slate-700 flex items-center justify-center gap-1 mt-0.5">
                <Clock className="h-4 w-4 text-slate-400" /> {minutes}m {seconds}s
              </span>
            </div>
          </div>

          {/* Streak Policy & Concept Day Banner */}
          {report.conceptDay && (
            <div className="p-4 mx-6 mt-6 rounded-xl bg-gradient-to-r from-amber-50 via-orange-50/70 to-blue-50 border border-amber-200/90 text-xs text-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Flame className="h-5 w-5 fill-amber-500 text-amber-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <strong className="text-slate-900 font-bold">
                      Daily Streak: {report.streakAfterCompletion || 1} Day{(report.streakAfterCompletion || 1) === 1 ? "" : "s"}
                    </strong>
                    <Badge variant="default" className="text-[10px] gap-1">
                      <Calendar className="h-2.5 w-2.5" />
                      Day {report.conceptDay} Concept Completed
                    </Badge>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Concept: <strong>{report.conceptTitle}</strong>. Log in tomorrow and complete a test to extend your streak to Day {(report.streakAfterCompletion || 1) + 1} with a brand-new set of questions!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Practical Gate Notification if applicable */}
          {report.practicalGateNote && (
            <div className="p-4 mx-6 mt-6 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold">Practical Gate Alert:</strong>
                <p className="mt-0.5 leading-relaxed">{report.practicalGateNote}</p>
              </div>
            </div>
          )}

          {/* Deep Navigation CTAs */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href={`/analysis/${report.attemptId}`}>
              <Card className="h-full border-blue-200 bg-blue-50/50 hover:bg-blue-50 transition-colors p-5 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="h-8 w-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                      <Brain className="h-4 w-4" />
                    </span>
                    <Badge variant="default" className="text-[10px]">
                      {report.mistakes.length} Items to Review
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Detailed Mistake Diagnostic
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Review each incorrect answer categorized by Conceptual, Logical, Syntax, or Application errors with explanations.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-blue-100 flex items-center text-xs font-semibold text-blue-600">
                  Open Diagnostic Analysis <ArrowRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>

            <Link href={`/roadmap/${report.skillId}`}>
              <Card className="h-full border-purple-200 bg-purple-50/50 hover:bg-purple-50 transition-colors p-5 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="h-8 w-8 rounded-lg bg-purple-600 text-white flex items-center justify-center">
                      <Compass className="h-4 w-4" />
                    </span>
                    <Badge variant="purple" className="text-[10px]">
                      {report.recommendations.length} Action Modules
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                    Personalized Learning Roadmap
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Get an actionable curriculum targeting your exact weak topics with practice tasks and recommended resources.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-purple-100 flex items-center text-xs font-semibold text-purple-600">
                  View Customized Roadmap <ArrowRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>
          </div>
        </Card>

        {/* Topic Breakdown Summary */}
        <Card className="border-slate-200/90 shadow-sm bg-white p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Curriculum Topic Performance
          </h3>
          <div className="space-y-3">
            {report.topicBreakdowns.map((tb) => (
              <div key={tb.topic} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{tb.topic}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-mono">
                      {tb.correctQuestions}/{tb.totalQuestions}
                    </span>
                    <span
                      className={`font-bold ${
                        tb.status === "strength"
                          ? "text-emerald-600"
                          : tb.status === "weakness"
                          ? "text-red-600"
                          : "text-amber-600"
                      }`}
                    >
                      {tb.accuracyPercentage}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      tb.status === "strength"
                        ? "bg-emerald-500"
                        : tb.status === "weakness"
                        ? "bg-red-500"
                        : "bg-amber-500"
                    }`}
                    style={{ width: `${tb.accuracyPercentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function AssessmentResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 py-16 text-center text-slate-500 text-sm">
          Loading Result...
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
