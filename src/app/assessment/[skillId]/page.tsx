"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Clock,
  Flag,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Code2,
  Terminal,
  FileSpreadsheet,
  Check,
  Send,
  Sparkles,
} from "lucide-react";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { AssessmentService } from "@/services/assessment.service";
import { StreakService } from "@/services/streak.service";
import { ClientQuestion } from "@/types/question";
import { UserAnswerInput } from "@/types/assessment";
import { DayConceptMetadata } from "@/types/streak";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth/auth-context";

export default function AssessmentRunnerPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const skillId = (params?.skillId as string) || "skill-excel";
  const skill = ALL_SKILLS.find((s) => s.id === skillId) || ALL_SKILLS[0];

  const [questions, setQuestions] = useState<ClientQuestion[]>([]);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [dayConcept, setDayConcept] = useState<DayConceptMetadata | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(
    (skill.durationMinutes || 25) * 60
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [startTime] = useState<number>(Date.now());

  // Load client questions on mount once user & active concept day are resolved
  useEffect(() => {
    if (authLoading) return;
    const streakState = StreakService.getUserStreak(user?.id);
    const resolvedDay = streakState.activeConceptDay;
    setActiveDay(resolvedDay);
    setDayConcept(AssessmentService.getDayConcept(skillId, resolvedDay));

    const clientQs = AssessmentService.getClientQuestions(skillId, resolvedDay);
    setQuestions(clientQs);
    setCurrentIndex(0);
    setSelectedAnswers({});
  }, [skillId, user?.id, authLoading]);

  // Countdown timer
  useEffect(() => {
    if (timeRemainingSeconds <= 0) {
      handleFinalSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemainingSeconds]);

  const currentQuestion = questions[currentIndex];

  const formatTimer = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleSelectOption = (optionId: string) => {
    if (!currentQuestion) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const toggleFlagCurrent = () => {
    if (!currentQuestion) return;
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(currentQuestion.id)) {
        next.delete(currentQuestion.id);
      } else {
        next.add(currentQuestion.id);
      }
      return next;
    });
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = flaggedQuestions.size;
  const progressPercent = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;

  const handleFinalSubmit = () => {
    setIsSubmitting(true);
    const totalTimeSpent = Math.round((Date.now() - startTime) / 1000);

    const answersInput: UserAnswerInput[] = questions.map((q) => ({
      questionId: q.id,
      selectedOptionId: selectedAnswers[q.id] || "",
      timeSpentSeconds: Math.round(totalTimeSpent / (questions.length || 1)),
    }));

    const report = AssessmentService.submitAssessment(
      skillId,
      answersInput,
      user?.id,
      totalTimeSpent,
      activeDay
    );

    router.push(`/assessment/result?id=${report.attemptId}`);
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
        Loading assessment questions...
      </div>
    );
  }

  const isCurrentFlagged = flaggedQuestions.has(currentQuestion.id);

  return (
    <div className="min-h-screen bg-slate-100/60 pb-16">
      {/* Top Fixed Control Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Skill identity */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-bold text-base text-slate-900 hidden sm:inline">
                {skill.name}
              </span>
              <Badge variant="default" className="text-[11px] font-bold">
                Day {activeDay} Concept
              </Badge>
              <Badge variant="secondary" className="text-xs">
                Question {currentIndex + 1} of {questions.length}
              </Badge>
              {dayConcept && (
                <span className="text-[11px] text-slate-500 hidden lg:inline truncate max-w-[260px]">
                  {dayConcept.title}
                </span>
              )}
            </div>

            {/* Timer */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold ${
                timeRemainingSeconds < 300
                  ? "bg-red-50 text-red-600 border border-red-200 animate-pulse"
                  : "bg-slate-100 text-slate-800 border border-slate-200"
              }`}
            >
              <Clock className="h-3.5 w-3.5 text-blue-600" />
              <span>{formatTimer(timeRemainingSeconds)}</span>
            </div>

            {/* Finish action */}
            <Button
              size="sm"
              variant="default"
              onClick={() => setShowConfirmModal(true)}
              className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-xs shadow-xs"
            >
              <Send className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Review &</span> Submit
            </Button>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left 3 Columns: Active Question Card */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="border-slate-200/90 shadow-sm bg-white overflow-hidden">
              <div className="p-6 sm:p-8 space-y-6">
                {/* Question metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Badge variant="purple" className="text-[11px] font-semibold">
                      {currentQuestion.topic}
                    </Badge>
                    <Badge variant="outline" className="text-[11px] font-semibold">
                      {currentQuestion.difficulty}
                    </Badge>
                    <span className="text-xs uppercase tracking-wider text-slate-400 font-mono">
                      Type: {currentQuestion.type}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={toggleFlagCurrent}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      isCurrentFlagged
                        ? "bg-amber-100 text-amber-800 border border-amber-300"
                        : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    <Flag className={`h-3.5 w-3.5 ${isCurrentFlagged ? "fill-amber-600 text-amber-600" : ""}`} />
                    {isCurrentFlagged ? "Flagged for Review" : "Flag Question"}
                  </button>
                </div>

                {/* Scenario Context Block if present */}
                {currentQuestion.scenarioContext && (
                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-blue-950 space-y-1">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-blue-700 block">
                      Scenario Context:
                    </span>
                    <p className="leading-relaxed">{currentQuestion.scenarioContext}</p>
                  </div>
                )}

                {/* Question Prompt */}
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {currentQuestion.prompt}
                </h2>

                {/* Code Snippet Box if present */}
                {currentQuestion.codeSnippet && (
                  <div className="relative rounded-xl bg-slate-900 text-slate-100 p-4 font-mono text-xs overflow-x-auto shadow-inner border border-slate-800">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Terminal className="h-3.5 w-3.5 text-blue-400" />
                        Code / Formula Block
                      </span>
                    </div>
                    <pre className="whitespace-pre">{currentQuestion.codeSnippet}</pre>
                  </div>
                )}

                {/* Options List */}
                <div className="space-y-3 pt-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Select Your Answer:
                  </span>
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedAnswers[currentQuestion.id] === option.id;
                    const letter = String.fromCharCode(65 + idx);

                    return (
                      <div
                        key={option.id}
                        onClick={() => handleSelectOption(option.id)}
                        className={`group flex items-start gap-3.5 p-4 rounded-xl border text-sm cursor-pointer transition-all duration-150 ${
                          isSelected
                            ? "bg-blue-50/80 border-blue-600 shadow-xs text-slate-900"
                            : "bg-white border-slate-200/90 text-slate-700 hover:border-slate-300 hover:bg-slate-50/70"
                        }`}
                      >
                        <div
                          className={`h-6 w-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                            isSelected
                              ? "bg-blue-600 text-white"
                              : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                          }`}
                        >
                          {isSelected ? <Check className="h-3.5 w-3.5" /> : letter}
                        </div>
                        <span className="flex-1 text-xs sm:text-sm font-medium leading-relaxed pt-0.5">
                          {option.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Nav inside Card */}
              <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  className="gap-1.5 text-xs"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous
                </Button>

                <div className="text-xs text-slate-500 font-medium">
                  {selectedAnswers[currentQuestion.id] ? (
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Answer recorded
                    </span>
                  ) : (
                    <span className="text-slate-400">Not yet answered</span>
                  )}
                </div>

                {currentIndex < questions.length - 1 ? (
                  <Button
                    size="sm"
                    onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                    className="gap-1.5 text-xs bg-blue-600 hover:bg-blue-700"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => setShowConfirmModal(true)}
                    className="gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700"
                  >
                    Submit Exam <Send className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Right Column: Question Palette Drawer & Stats */}
          <div className="space-y-6">
            <Card className="border-slate-200/90 shadow-sm bg-white p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                  Question Navigation
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Click any question number to jump directly.
                </p>
              </div>

              {/* Palette Legend */}
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-600 pt-1 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-blue-600" />
                  <span>Answered ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300" />
                  <span>Unanswered ({unansweredCount})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-amber-100 border border-amber-400" />
                  <span>Flagged ({flaggedCount})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded border-2 border-blue-600 bg-white" />
                  <span>Current</span>
                </div>
              </div>

              {/* Number Matrix 1 to 20 */}
              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAnswered = !!selectedAnswers[q.id];
                  const isFlagged = flaggedQuestions.has(q.id);

                  let colorClass = "bg-slate-100 text-slate-700 hover:bg-slate-200";
                  if (isAnswered) colorClass = "bg-blue-600 text-white hover:bg-blue-700";
                  if (isFlagged && !isAnswered) colorClass = "bg-amber-100 border border-amber-400 text-amber-800";
                  if (isCurrent) colorClass += " ring-2 ring-blue-600 ring-offset-1 font-black";

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-9 rounded-lg font-bold text-xs transition-all flex items-center justify-center relative ${colorClass}`}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowConfirmModal(true)}
                  className="w-full text-xs font-semibold justify-center"
                >
                  Review All Answers
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Ready to Submit Assessment?
                </h3>
                <p className="text-xs text-slate-500">
                  Review your completion status before scoring.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 rounded-xl text-center text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Answered
                </span>
                <span className="text-base font-bold text-blue-600">
                  {answeredCount} / {questions.length}
                </span>
              </div>
              <div className="border-x border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Unanswered
                </span>
                <span className="text-base font-bold text-slate-700">
                  {unansweredCount}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Flagged
                </span>
                <span className="text-base font-bold text-amber-600">
                  {flaggedCount}
                </span>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <span>
                  You have <strong>{unansweredCount}</strong> unanswered questions. Unanswered items are counted as incorrect during scoring.
                </span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowConfirmModal(false)}
                className="text-xs"
              >
                Continue Reviewing
              </Button>
              <Button
                size="sm"
                disabled={isSubmitting}
                onClick={handleFinalSubmit}
                className="text-xs bg-blue-600 hover:bg-blue-700 gap-1.5"
              >
                {isSubmitting ? "Scoring..." : "Yes, Submit & View Results"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
