"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Clock,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Award,
  ArrowRight,
  RotateCcw,
  BookOpen,
} from "lucide-react";
import { AssessmentService } from "@/services/assessment.service";
import { useAuth } from "@/lib/auth/auth-context";
import { PerformanceReport } from "@/types/assessment";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AssessmentHistoryPage() {
  const { user, isLoading } = useAuth();
  const [reports, setReports] = useState<PerformanceReport[]>([]);

  useEffect(() => {
    if (isLoading) return;
    const data = AssessmentService.getAllReports(user?.id);
    setReports(data);
  }, [user?.id, isLoading]);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Candidate Dashboard
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Assessment History & Attempts
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Full chronological archive of your technical evaluations and mistake diagnostics.
              </p>
            </div>
            <Link href="/skills">
              <Button size="sm" className="gap-1.5 text-xs bg-blue-600 hover:bg-blue-700">
                New Assessment <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        <Card className="border-slate-200/90 shadow-sm bg-white overflow-hidden">
          {reports.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {reports.map((report) => {
                const date = new Date(report.completedAt).toLocaleString();
                const minutes = Math.floor(report.totalTimeSpentSeconds / 60);
                const seconds = report.totalTimeSpentSeconds % 60;

                return (
                  <div
                    key={report.attemptId}
                    className="p-6 hover:bg-slate-50/60 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-base text-slate-900">
                          {report.skillName}
                        </span>
                        <Badge
                          variant={
                            report.skillLevel === "Expert"
                              ? "success"
                              : report.skillLevel === "Advanced"
                              ? "purple"
                              : report.skillLevel === "Intermediate"
                              ? "warning"
                              : "destructive"
                          }
                          className="text-[10px] font-bold"
                        >
                          {report.skillLevel} Tier
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" /> {date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {minutes}m {seconds}s
                        </span>
                        <span>
                          Score: <strong>{report.rawScorePercentage}%</strong> ({report.correctCount}/{report.totalQuestions} correct)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <Link href={`/assessment/result?id=${report.attemptId}`}>
                        <Button variant="outline" size="sm" className="text-xs">
                          Summary
                        </Button>
                      </Link>
                      <Link href={`/analysis/${report.attemptId}`}>
                        <Button variant="outline" size="sm" className="text-xs">
                          Mistakes ({report.mistakes.length})
                        </Button>
                      </Link>
                      <Link href={`/roadmap/${report.skillId}`}>
                        <Button size="sm" className="text-xs bg-purple-600 hover:bg-purple-700">
                          Roadmap
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 p-6 space-y-3">
              <CheckCircle2 className="h-10 w-10 text-slate-300 mx-auto" />
              <p className="text-sm text-slate-600 font-semibold">No assessment attempts recorded yet.</p>
              <Link href="/skills">
                <Button size="sm" className="mt-2 text-xs">
                  Take Your First Assessment
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
