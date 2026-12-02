import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Brain,
  Award,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Cpu,
  BarChart4,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  const tiers = [
    {
      level: "Beginner",
      score: "0 – 39%",
      badgeVariant: "destructive" as const,
      summary: "Foundational Awareness",
      description:
        "The candidate has basic familiarity with common terminology and surface-level syntax, but exhibits consistent difficulties with independent task execution, edge case identification, and autonomous debugging.",
      gate: "Focus on syntax fundamentals, documentation reading, and supervised exercises.",
    },
    {
      level: "Intermediate",
      score: "40 – 64%",
      badgeVariant: "warning" as const,
      summary: "Working Competence",
      description:
        "The candidate reliably solves standard day-to-day problems using common established patterns. They occasionally require guidance on architectural decisions, performance optimization, and non-trivial anomalies.",
      gate: "Ready for routine development tasks and intermediate operational responsibilities.",
    },
    {
      level: "Advanced",
      score: "65 – 84%",
      badgeVariant: "purple" as const,
      summary: "Proficient Practitioner",
      description:
        "The candidate demonstrates strong conceptual depth, high practical execution accuracy, and self-sufficient debugging capabilities. They anticipate edge cases, write maintainable code, and handle complex scenarios.",
      gate: "Autonomous individual contributor capable of guiding juniors and reviewing pull requests.",
    },
    {
      level: "Expert",
      score: "85 – 100%",
      badgeVariant: "success" as const,
      summary: "Mastery & Architectural Authority",
      description:
        "The candidate exhibits deep mastery of internals, performance constraints, and architectural trade-offs. They solve obscure bugs and synthesize optimal solutions under challenging conditions.",
      gate: "Must achieve at least 80% accuracy on practical/debugging/scenario questions in addition to overall score threshold.",
    },
  ];

  const mistakeTypes = [
    {
      title: "Conceptual Mistakes",
      tag: "Deep Misunderstanding",
      desc: "Fundamental misunderstanding of core paradigms (e.g. confusing variable scoping with closure lifetimes, or conflating INNER JOIN with LEFT JOIN logic).",
    },
    {
      title: "Logical Mistakes",
      tag: "Reasoning & Edge Cases",
      desc: "Flaws in deduction, off-by-one errors, improper boolean truth tables, or failure to consider null/empty state handling.",
    },
    {
      title: "Syntax Mistakes",
      tag: "Grammar & Notation",
      desc: "Minor notation errors, incorrect parameter order, forgotten keywords, or misuse of brackets and punctuation.",
    },
    {
      title: "Application Mistakes",
      tag: "Implementation Context",
      desc: "Knowing the function exists but choosing an inefficient or inappropriate tool for the specific real-world constraint.",
    },
    {
      title: "Calculation Mistakes",
      tag: "Arithmetic Precision",
      desc: "Errors in percentage computations, numerical aggregations, or computational formulas.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-4">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span>Evaluation Philosophy & Standards</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            How SkillMeter Measures Real Competence
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Standard MCQ websites reward rote memorization. SkillMeter was created to assess real-world application, critical problem solving, and analytical depth.
          </p>
        </div>

        {/* Section 1: Philosophy */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-10 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2.5">
            <Brain className="h-6 w-6 text-blue-600" />
            The Multi-Dimensional Assessment Methodology
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              In practical engineering, business analysis, and modern tech environments, professionals do not succeed by simply recalling textbook definitions. They succeed by recognizing patterns in malfunctioning systems, diagnosing obscure error traces, selecting optimal data structures, and navigating tricky real-world scenarios.
            </p>
            <p>
              Every SkillMeter evaluation matrix integrates 6 specific question archetypes:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 text-xs">Scenario-Based Questions:</strong>
                  <p className="text-[11px] text-slate-500 mt-0.5">Real-world business situations requiring strategic tradeoffs.</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 text-xs">Code Output Prediction:</strong>
                  <p className="text-[11px] text-slate-500 mt-0.5">Testing mental runtime execution and scope understanding.</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 text-xs">Architectural Debugging:</strong>
                  <p className="text-[11px] text-slate-500 mt-0.5">Finding the root cause of subtle errors and memory leaks.</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 text-xs">Practical Problem-Solving:</strong>
                  <p className="text-[11px] text-slate-500 mt-0.5">Writing formulas, regex, and algorithms under constraints.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Proficiency Tiers */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              The 4-Tier Proficiency Taxonomy
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Score thresholds are coupled with practical competency requirements to ensure authenticity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tiers.map((tier) => (
              <Card key={tier.level} className="border-slate-200/90 shadow-xs flex flex-col justify-between">
                <CardHeader className="p-6 pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={tier.badgeVariant} className="text-xs px-2.5 py-1 font-bold">
                      {tier.level}
                    </Badge>
                    <span className="font-mono text-xs font-bold text-slate-500">
                      Score: {tier.score}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{tier.summary}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tier.description}
                  </p>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-700">
                    <strong className="text-slate-900">Competency Requirement: </strong>
                    {tier.gate}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Section 3: Mistake Taxonomy */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-10 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2.5">
            <BarChart4 className="h-6 w-6 text-purple-600" />
            Taxonomy of Mistake Diagnostics
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            When you miss a question on SkillMeter, our diagnostic engine categorizes the exact nature of the error so you don&apos;t waste time restudying what you already understand.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mistakeTypes.map((m) => (
              <div key={m.title} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-purple-600 mb-1">
                  {m.tag}
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1.5">
                  {m.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Security and Integrity */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-blue-600/30 text-blue-400 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Server-Side Evaluation & Integrity</h3>
              <p className="text-xs text-slate-400">Anti-tamper architecture designed for recruiters and companies</p>
            </div>
          </div>
          <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              SkillMeter protects assessment integrity. Answer keys and evaluation formulas are never dispatched to client browsers during an active assessment. Submissions are strictly verified server-side through protected API endpoints and Supabase Row-Level Security policies.
            </p>
            <p>
              This ensures that every certificate, dashboard score, and proficiency level generated on SkillMeter represents genuine candidate performance.
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <Link href="/skills">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                Begin an Evaluation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/" className="text-xs text-slate-400 hover:text-white">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

