"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Compass,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowLeft,
  Check,
} from "lucide-react";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { AssessmentService } from "@/services/assessment.service";
import { useAuth } from "@/lib/auth/auth-context";
import { PerformanceReport, LearningRecommendationItem } from "@/types/assessment";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function SkillRoadmapPage() {
  const params = useParams();
  const { user, isLoading } = useAuth();
  const skillId = (params?.skillId as string) || "skill-excel";
  const skill = ALL_SKILLS.find((s) => s.id === skillId) || ALL_SKILLS[0];

  const [report, setReport] = useState<PerformanceReport | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isLoading) return;
    const all = AssessmentService.getAllReports(user?.id);
    const matching = all.find((r) => r.skillId === skillId);
    if (matching) {
      setReport(matching);
    } else {
      setReport(null);
    }
  }, [skillId, user?.id, isLoading]);

  const toggleTask = (taskId: string) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  // Generate modules from report recommendations or fallback to default skill topics
  const modules: LearningRecommendationItem[] =
    report && report.recommendations.length > 0
      ? report.recommendations
      : skill.topics.map((t, idx) => ({
          id: `mod-${idx + 1}`,
          topic: t,
          title: `Core Sprint: ${t}`,
          learningObjectives: [
            `Master essential patterns and syntax in ${t}.`,
            `Eliminate common anti-patterns and performance bottlenecks.`,
            `Solve 5 practical scenario exercises.`,
          ],
          estimatedStudyTime: "2.5 Hours",
          practiceTasks: [
            `Complete hands-on exercise covering ${t}.`,
            `Review official documentation reference.`,
            `Retake assessment to verify mastery.`,
          ],
          recommendedResources: [
            {
              title: `${t} Official Learning Guide`,
              url: "https://developer.mozilla.org",
              type: "documentation",
            },
          ],
        }));

  const totalTasks = modules.reduce((acc, m) => acc + m.practiceTasks.length, 0);
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb & Navigation */}
        <div className="space-y-3">
          <Link
            href="/skills"
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Skills Catalog
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold mb-2">
                <Compass className="h-3.5 w-3.5 text-purple-600" />
                <span>Personalized Learning Roadmap</span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {skill.name} Mastery Curriculum
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                {report
                  ? `Engineered based on your ${report.skillLevel} assessment performance (${report.rawScorePercentage}%).`
                  : `Structured curriculum spanning all core topics evaluated for ${skill.name}.`}
              </p>
            </div>

            <Link href={`/assessment/${skill.id}/instructions`}>
              <Button size="sm" className="gap-1.5 text-xs bg-blue-600 hover:bg-blue-700">
                <RotateCcw className="h-3.5 w-3.5" /> Retake Assessment
              </Button>
            </Link>
          </div>
        </div>

        {/* Progress Tracker Card */}
        <Card className="border-slate-200/90 shadow-sm bg-white p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Roadmap Completion Status
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1">
                {completedCount} of {totalTasks} Practice Tasks Completed
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-purple-600">
                {progressPercent}%
              </span>
            </div>
          </div>

          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-purple-600 h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </Card>

        {/* Modules Roadmap Pipeline */}
        <div className="space-y-6">
          {modules.map((module, idx) => (
            <Card
              key={module.id}
              className="border-slate-200/90 shadow-sm bg-white overflow-hidden"
            >
              <CardHeader className="p-6 pb-3 bg-slate-50/70 border-b border-slate-100 flex flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-purple-100 text-purple-700 font-black text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </div>
                  <div>
                    <Badge variant="purple" className="text-[10px] mb-1">
                      {module.topic}
                    </Badge>
                    <CardTitle className="text-base text-slate-900">
                      {module.title}
                    </CardTitle>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  <Clock className="h-3.5 w-3.5 text-purple-600" />
                  <span>Est: {module.estimatedStudyTime}</span>
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-5">
                {/* Learning Objectives */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Key Learning Objectives:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {module.learningObjectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Practice Tasks with Interactive Checkboxes */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Actionable Practice Exercises:
                  </h4>
                  <div className="space-y-2">
                    {module.practiceTasks.map((task, i) => {
                      const taskId = `${module.id}-task-${i}`;
                      const isChecked = !!completedTasks[taskId];

                      return (
                        <div
                          key={taskId}
                          onClick={() => toggleTask(taskId)}
                          className={`flex items-start gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                            isChecked
                              ? "bg-emerald-50/60 border-emerald-200 text-slate-700"
                              : "bg-white border-slate-200/80 text-slate-800 hover:bg-slate-50"
                          }`}
                        >
                          <div
                            className={`h-4 w-4 rounded border mt-0.5 flex items-center justify-center shrink-0 ${
                              isChecked
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                          </div>
                          <span className={isChecked ? "line-through text-slate-400" : "font-medium"}>
                            {task}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Curated Resources */}
                {module.recommendedResources.length > 0 && (
                  <div className="pt-3 border-t border-slate-100">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Verified Reference Material:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {module.recommendedResources.map((res, i) => (
                        <a
                          key={i}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-medium transition-colors"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                          <span>{res.title}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
