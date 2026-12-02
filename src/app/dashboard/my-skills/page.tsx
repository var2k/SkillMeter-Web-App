"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, ArrowLeft, ArrowRight, RotateCcw, ShieldCheck, Compass, Sparkles } from "lucide-react";
import { AssessmentService } from "@/services/assessment.service";
import { useAuth } from "@/lib/auth/auth-context";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { PerformanceReport } from "@/types/assessment";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function MySkillsPage() {
  const { user, isLoading } = useAuth();
  const [reports, setReports] = useState<PerformanceReport[]>([]);

  useEffect(() => {
    if (isLoading) return;
    setReports(AssessmentService.getAllReports(user?.id));
  }, [user?.id, isLoading]);

  // Group by skillId and find highest attempt
  const skillSummaryMap: Record<string, PerformanceReport> = {};
  reports.forEach((rep) => {
    const existing = skillSummaryMap[rep.skillId];
    if (!existing || rep.rawScorePercentage > existing.rawScorePercentage) {
      skillSummaryMap[rep.skillId] = rep;
    }
  });

  const evaluatedSkills = Object.values(skillSummaryMap);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Dashboard
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                My Evaluated Skills & Badges
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Verified proficiency levels calculated under strict practical gate criteria.
              </p>
            </div>
            <Link href="/skills">
              <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                Explore Skills Catalog
              </Button>
            </Link>
          </div>
        </div>

        {evaluatedSkills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {evaluatedSkills.map((report) => (
              <Card
                key={report.skillId}
                className="border-slate-200/90 shadow-sm bg-white flex flex-col justify-between"
              >
                <CardHeader className="p-6 pb-3">
                  <div className="flex items-center justify-between mb-2">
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
                      className="text-xs font-bold"
                    >
                      {report.skillLevel}
                    </Badge>
                    <span className="text-xl font-black text-slate-900">
                      {report.rawScorePercentage}%
                    </span>
                  </div>
                  <CardTitle className="text-lg text-slate-900">{report.skillName}</CardTitle>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {report.levelExplanation}
                  </p>
                </CardHeader>

                <CardContent className="p-6 pt-0 space-y-4">
                  <div className="p-3 bg-slate-50 rounded-lg text-xs space-y-1">
                    <div className="flex justify-between text-slate-600">
                      <span>Practical Gate:</span>
                      <strong className={report.passedPracticalGate ? "text-emerald-600" : "text-amber-600"}>
                        {report.passedPracticalGate ? "Satisfied (≥80%)" : "Pending Practical Gate"}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link href={`/assessment/${report.skillId}/instructions`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full text-xs">
                        Retake
                      </Button>
                    </Link>
                    <Link href={`/roadmap/${report.skillId}`} className="flex-1">
                      <Button size="sm" className="w-full text-xs bg-purple-600 hover:bg-purple-700">
                        Roadmap
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200/80 p-8 space-y-3">
            <Award className="h-12 w-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">
              No Skills Evaluated Yet
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Take an assessment in Excel, Python, or SQL to earn your verified proficiency badge.
            </p>
            <Link href="/skills">
              <Button size="sm" className="mt-2 text-xs bg-blue-600 hover:bg-blue-700">
                Browse Skills
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
