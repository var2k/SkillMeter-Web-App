"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Compass,
  Flame,
  Calendar,
} from "lucide-react";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { useAuth } from "@/lib/auth/auth-context";
import { StreakService } from "@/services/streak.service";
import { AssessmentService } from "@/services/assessment.service";
import { UserStreakState, DayConceptMetadata } from "@/types/streak";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AssessmentInstructionsPage() {
  const params = useParams();
  const { user, isLoading } = useAuth();
  const skillId = (params?.skillId as string) || "skill-excel";
  const skill = ALL_SKILLS.find((s) => s.id === skillId) || ALL_SKILLS[0];

  const [streak, setStreak] = useState<UserStreakState | null>(null);
  const [concept, setConcept] = useState<DayConceptMetadata | null>(null);

  useEffect(() => {
    if (isLoading) return;
    const s = StreakService.getUserStreak(user?.id);
    setStreak(s);
    setConcept(AssessmentService.getDayConcept(skillId, s.activeConceptDay));
  }, [user?.id, isLoading, skillId]);

  const activeDay = streak?.activeConceptDay || 1;

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/skills"
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium mb-3"
          >
            ← Back to All Skills
          </Link>
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-semibold mb-2">
                <Compass className="h-3 w-3 text-blue-600" />
                Assessment Blueprint · Day {activeDay}
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {skill.name} Assessment
              </h1>
            </div>
            <Badge variant="secondary" className="text-xs px-3 py-1">
              {skill.categoryName}
            </Badge>
          </div>
        </div>

        <Card className="border-slate-200/90 shadow-sm bg-white overflow-hidden">
          <CardHeader className="p-6 bg-slate-900 text-white">
            <CardTitle className="text-xl text-white flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-blue-400" />
              Standard Examination Instructions & Rules
            </CardTitle>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Please review your active Day Concept and evaluation rules carefully before starting.
            </p>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            {/* Streak & Daily Concept Banner */}
            {concept && streak && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 via-blue-50/60 to-purple-50 border border-amber-200/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="warning" className="text-[11px] font-bold gap-1">
                      <Flame className="h-3 w-3 fill-amber-500 text-amber-600" />
                      Streak: {streak.currentStreak} Day{streak.currentStreak === 1 ? "" : "s"}
                    </Badge>
                    <Badge variant="default" className="text-[11px] font-bold gap-1">
                      <Calendar className="h-3 w-3" />
                      Your Day {activeDay} Concept
                    </Badge>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600">
                    {streak.completedToday
                      ? "Today's streak already secured!"
                      : "Complete this test to earn today's streak!"}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  {concept.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {concept.description}
                </p>
              </div>
            )}

            {/* Metric badges */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-center">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Questions
                </span>
                <span className="text-xl font-black text-slate-900">
                  {skill.totalQuestions} Items
                </span>
              </div>
              <div className="border-x border-slate-200">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Time Allowed
                </span>
                <span className="text-xl font-black text-slate-900">
                  {skill.durationMinutes} Minutes
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Passing Score
                </span>
                <span className="text-xl font-black text-emerald-600">
                  {skill.passingScore}%
                </span>
              </div>
            </div>

            {/* Assessment Rules */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Exam Protocol & Guidelines:
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Daily Concept & Question Rotation:</strong> Every active day delivers a distinct concept and question set tailored to your personal progression (Day 1 → Day 2 → Day 3).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Daily Streak Policy:</strong> Completing an assessment today records your streak for the day. Log in tomorrow and complete another test to extend your consecutive streak and unlock new questions.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldAlert className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Practical Competency Gate for Expert Tier:</strong> Achieving an overall score ≥ 85% is not sufficient alone for Expert. You must also score ≥ 80% on practical/debugging/scenario items.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Independent Server Scoring:</strong> Answers are evaluated server-side. No correct answers are available in client memory until final submission.
                  </span>
                </li>
              </ul>
            </div>

            {/* Covered topics */}
            <div className="pt-2 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {concept ? `Day ${activeDay} Focus Topics:` : "Curriculum Topics Evaluated:"}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {(concept?.focusTopics || skill.topics).map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-6 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 text-center sm:text-left">
              The timer begins immediately upon clicking Start.
            </div>
            <Link href={`/assessment/${skill.id}`} className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-blue-600 hover:bg-blue-700 font-bold shadow-md">
                Start Day {activeDay} Assessment
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
