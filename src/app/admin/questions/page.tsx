"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileQuestion,
  Plus,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Terminal,
  Search,
  Check,
  ShieldAlert,
} from "lucide-react";
import { QUESTION_BANK } from "@/lib/constants/question-bank";
import { DAY_2_QUESTION_BANK } from "@/lib/constants/day-concept-questions";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { Question } from "@/types/question";
import { ProficiencyLevel } from "@/types/skill";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminQuestionsPage() {
  const [selectedSkillId, setSelectedSkillId] = useState("skill-excel");
  const [selectedDay, setSelectedDay] = useState<1 | 2>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // New question form state
  const [newPrompt, setNewPrompt] = useState("");
  const [newTopic, setNewTopic] = useState("Formulas & Functions");
  const [newDifficulty, setNewDifficulty] = useState<ProficiencyLevel>("Intermediate");
  const [newExplanation, setNewExplanation] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correctKey, setCorrectKey] = useState("opt-1");

  const activeBank = selectedDay === 1 ? QUESTION_BANK : DAY_2_QUESTION_BANK;
  const questionsList = activeBank[selectedSkillId] || [];

  const filteredQuestions = questionsList.filter((q) => {
    if (!searchQuery.trim()) return true;
    const lower = searchQuery.toLowerCase();
    return (
      q.prompt.toLowerCase().includes(lower) ||
      q.topic.toLowerCase().includes(lower) ||
      q.difficulty.toLowerCase().includes(lower)
    );
  });

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrompt || !optA || !optB) return;

    const newQ: Question = {
      id: `custom-${Date.now()}`,
      skillId: selectedSkillId,
      topic: newTopic,
      difficulty: newDifficulty,
      type: "mcq",
      prompt: newPrompt,
      explanation: newExplanation || "Custom administrator explanation provided.",
      mistakeCategory: "Conceptual mistakes",
      options: [
        { id: "opt-1", text: optA },
        { id: "opt-2", text: optB },
        { id: "opt-3", text: optC || "N/A" },
        { id: "opt-4", text: optD || "N/A" },
      ],
      correctOptionId: correctKey,
    };

    // Prepend to current in-memory question bank
    if (activeBank[selectedSkillId]) {
      activeBank[selectedSkillId].unshift(newQ);
    }

    setShowAddModal(false);
    setNewPrompt("");
    setOptA("");
    setOptB("");
    setOptC("");
    setOptD("");
    setNewExplanation("");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation & Header */}
        <div className="space-y-2">
          <Link
            href="/admin"
            className="inline-flex items-center text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Admin Overview
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Question Bank & Answer Key Administration
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Authorized administrators only: Inspect server-side answer keys, difficulty tiers, and diagnostic rationales.
              </p>
            </div>
            <Button
              onClick={() => setShowAddModal(true)}
              size="sm"
              className="gap-1.5 text-xs bg-blue-600 hover:bg-blue-700 shadow-sm"
            >
              <Plus className="h-4 w-4" /> Add New Question
            </Button>
          </div>
        </div>

        {/* Skill & Concept Day Selector Tabs */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto text-xs">
            {["skill-excel", "skill-python", "skill-sql"].map((id) => {
              const sk = ALL_SKILLS.find((s) => s.id === id);
              const isSelected = selectedSkillId === id;
              const count = activeBank[id]?.length || 0;

              return (
                <button
                  key={id}
                  onClick={() => setSelectedSkillId(id)}
                  className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {sk?.name || id} ({count})
                </button>
              );
            })}

            <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block" />

            {[1, 2].map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDay(d as 1 | 2)}
                className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                  selectedDay === d
                    ? "bg-purple-600 text-white shadow-xs"
                    : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                }`}
              >
                Day {d} Concept Bank
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prompts or topics..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
          </div>
        </div>

        {/* Questions Listing */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => (
            <Card key={q.id} className="border-slate-200/90 shadow-xs bg-white overflow-hidden">
              <CardHeader className="p-5 pb-3 bg-slate-50/70 border-b border-slate-100 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-slate-900">
                    Question #{idx + 1}
                  </span>
                  <Badge variant="purple" className="text-[10px]">
                    {q.topic}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {q.difficulty}
                  </Badge>
                  <span className="text-[10px] text-slate-400 uppercase font-mono">
                    Type: {q.type}
                  </span>
                </div>

                <Badge variant="destructive" className="text-[10px]">
                  {q.mistakeCategory}
                </Badge>
              </CardHeader>

              <CardContent className="p-5 space-y-4 text-xs">
                {q.scenarioContext && (
                  <div className="p-2.5 bg-blue-50/70 border border-blue-100 rounded text-blue-900">
                    <strong>Context: </strong>
                    {q.scenarioContext}
                  </div>
                )}

                <p className="font-bold text-sm text-slate-900 leading-snug">
                  {q.prompt}
                </p>

                {q.codeSnippet && (
                  <div className="p-3 bg-slate-900 text-slate-100 font-mono rounded-lg overflow-x-auto text-[11px]">
                    <pre>{q.codeSnippet}</pre>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {q.options.map((opt, oIdx) => {
                    const isCorrect = opt.id === q.correctOptionId;
                    const letter = String.fromCharCode(65 + oIdx);

                    return (
                      <div
                        key={opt.id}
                        className={`p-2.5 rounded-lg border flex items-start gap-2 ${
                          isCorrect
                            ? "bg-emerald-50/70 border-emerald-300 text-emerald-950 font-semibold"
                            : "bg-slate-50/50 border-slate-200 text-slate-700"
                        }`}
                      >
                        <span className="font-bold">{letter}.</span>
                        <span className="flex-1">{opt.text}</span>
                        {isCorrect && (
                          <Badge variant="success" className="text-[9px] py-0 px-1.5 ml-auto">
                            Correct Answer
                          </Badge>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-slate-600 space-y-1">
                  <strong className="text-slate-900 block text-[11px]">
                    Evaluator Explanation:
                  </strong>
                  <p>{q.explanation}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Question Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900">
                  Add New Assessment Question
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateQuestion} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Question Prompt
                  </label>
                  <textarea
                    rows={2}
                    value={newPrompt}
                    onChange={(e) => setNewPrompt(e.target.value)}
                    required
                    placeholder="Enter question text..."
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Topic
                    </label>
                    <input
                      type="text"
                      value={newTopic}
                      onChange={(e) => setNewTopic(e.target.value)}
                      required
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Difficulty Level
                    </label>
                    <select
                      value={newDifficulty}
                      onChange={(e) => setNewDifficulty(e.target.value as ProficiencyLevel)}
                      className="w-full p-2 border rounded-lg bg-white"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="block font-semibold text-slate-700">
                    Answer Options:
                  </label>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      placeholder="Option A (required)"
                      value={optA}
                      onChange={(e) => setOptA(e.target.value)}
                      required
                      className="w-full p-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Option B (required)"
                      value={optB}
                      onChange={(e) => setOptB(e.target.value)}
                      required
                      className="w-full p-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Option C"
                      value={optC}
                      onChange={(e) => setOptC(e.target.value)}
                      className="w-full p-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Option D"
                      value={optD}
                      onChange={(e) => setOptD(e.target.value)}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Correct Option Key
                  </label>
                  <select
                    value={correctKey}
                    onChange={(e) => setCorrectKey(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    <option value="opt-1">Option A</option>
                    <option value="opt-2">Option B</option>
                    <option value="opt-3">Option C</option>
                    <option value="opt-4">Option D</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Diagnostic Explanation
                  </label>
                  <textarea
                    rows={2}
                    value={newExplanation}
                    onChange={(e) => setNewExplanation(e.target.value)}
                    placeholder="Explain why this option is correct and why other choices fail..."
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAddModal(false)}
                    className="text-xs"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                    Save Question
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
