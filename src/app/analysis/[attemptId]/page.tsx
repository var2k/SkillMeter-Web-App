"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Brain,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Code2,
  Terminal,
  Filter,
  Check,
  Compass,
} from "lucide-react";
import { AssessmentService } from "@/services/assessment.service";
import { PerformanceReport, MistakeAnalysisItem } from "@/types/assessment";
import { MistakeCategory } from "@/types/question";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function MistakeAnalysisPage() {
  const params = useParams();
  const attemptId = (params?.attemptId as string) || "";
  const [report, setReport] = useState<PerformanceReport | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    if (attemptId) {
      const data = AssessmentService.getReport(attemptId);
      if (data) setReport(data);
    }
  }, [attemptId]);

  if (!report) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <p className="text-sm text-slate-500">Loading analysis data...</p>
          <Link href="/dashboard">
            <Button size="sm">Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const categoryCounts: Record<string, number> = {};
  report.mistakes.forEach((m) => {
    categoryCounts[m.mistakeCategory] = (categoryCounts[m.mistakeCategory] || 0) + 1;
  });

  const filteredMistakes = report.mistakes.filter((m) => {
    if (selectedCategory === "all") return true;
    return m.mistakeCategory === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation & Header */}
        <div className="space-y-3">
          <Link
            href={`/assessment/result?id=${report.attemptId}`}
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Assessment Result
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold mb-2">
                <Brain className="h-3.5 w-3.5 text-purple-600" />
                <span>Diagnostic Mistake Taxonomy</span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {report.skillName} Mistake Breakdown
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Found {report.mistakes.length} mistakes across {report.totalQuestions} evaluated questions.
              </p>
            </div>

            <Link href={`/roadmap/${report.skillId}`}>
              <Button size="sm" className="gap-1.5 text-xs bg-purple-600 hover:bg-purple-700">
                <Compass className="h-3.5 w-3.5" /> Open Learning Roadmap
              </Button>
            </Link>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-2 overflow-x-auto text-xs">
          <span className="font-semibold text-slate-500 text-xs flex items-center gap-1 shrink-0 mr-1">
            <Filter className="h-3.5 w-3.5" /> Filter by:
          </span>
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Mistakes ({report.mistakes.length})
          </button>
          {[
            "Conceptual mistakes",
            "Logical mistakes",
            "Syntax mistakes",
            "Application mistakes",
            "Calculation mistakes",
          ].map((cat) => {
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Mistakes List */}
        {filteredMistakes.length > 0 ? (
          <div className="space-y-6">
            {filteredMistakes.map((mistake) => (
              <Card
                key={mistake.questionId}
                className="border-slate-200/90 shadow-sm bg-white overflow-hidden"
              >
                <CardHeader className="p-6 pb-3 bg-slate-50/70 border-b border-slate-100 flex flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-7 w-7 rounded-lg bg-red-100 text-red-700 text-xs font-bold flex items-center justify-center shrink-0">
                      #{mistake.questionNumber}
                    </span>
                    <Badge variant="purple" className="text-[11px]">
                      {mistake.topic}
                    </Badge>
                    <Badge variant="outline" className="text-[11px]">
                      {mistake.difficulty}
                    </Badge>
                  </div>

                  <Badge variant="destructive" className="text-xs font-semibold">
                    {mistake.mistakeCategory}
                  </Badge>
                </CardHeader>

                <CardContent className="p-6 space-y-5">
                  {/* Scenario context if available */}
                  {mistake.scenarioContext && (
                    <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg text-xs text-blue-900">
                      <span className="font-bold uppercase text-[10px] text-blue-700 block mb-0.5">
                        Scenario Context:
                      </span>
                      {mistake.scenarioContext}
                    </div>
                  )}

                  {/* Question Prompt */}
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {mistake.questionPrompt}
                  </h3>

                  {/* Code snippet if available */}
                  {mistake.codeSnippet && (
                    <div className="p-3 bg-slate-900 text-slate-100 font-mono text-xs rounded-xl overflow-x-auto">
                      <pre>{mistake.codeSnippet}</pre>
                    </div>
                  )}

                  {/* Answer Comparison Boxes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Candidate's Selected Option */}
                    <div className="p-4 rounded-xl bg-red-50/70 border border-red-200 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-red-700 uppercase tracking-wider">
                        <XCircle className="h-4 w-4" /> Your Selected Answer
                      </div>
                      <p className="text-xs text-slate-800 font-medium">
                        {mistake.selectedOptionText}
                      </p>
                      <div className="pt-2 text-[11px] text-red-900 border-t border-red-200/60 leading-relaxed">
                        <strong>Why this failed: </strong>
                        {mistake.whySelectedIsIncorrect}
                      </div>
                    </div>

                    {/* Verified Correct Option */}
                    <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                        <CheckCircle2 className="h-4 w-4" /> Correct Answer
                      </div>
                      <p className="text-xs text-slate-800 font-medium">
                        {mistake.correctOptionText}
                      </p>
                      <div className="pt-2 text-[11px] text-emerald-900 border-t border-emerald-200/60 leading-relaxed">
                        <strong>Explanation: </strong>
                        {mistake.explanation}
                      </div>
                    </div>
                  </div>

                  {/* Recommended Resource */}
                  {mistake.suggestedResource && (
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                        Recommended Study Resource:
                      </span>
                      <a
                        href={mistake.suggestedResource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:underline"
                      >
                        {mistake.suggestedResource.title}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/80 p-8 space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">
              No Mistakes in this Category!
            </h3>
            <p className="text-xs text-slate-500">
              You answered all questions in the &ldquo;{selectedCategory}&rdquo; category correctly.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedCategory("all")}
              className="text-xs"
            >
              Show all mistakes
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
