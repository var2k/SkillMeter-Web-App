"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Layers, Plus, ArrowLeft, Search, Edit2, Check, Sparkles } from "lucide-react";
import { ALL_SKILLS, SKILL_CATEGORIES } from "@/lib/constants/skills-data";
import { Skill } from "@/types/skill";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>(ALL_SKILLS);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Form state for adding skill
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(25);
  const [passingScore, setPassingScore] = useState(65);

  const filtered = skills.filter((s) => {
    if (!search.trim()) return true;
    return (
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.categoryName?.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const cat = SKILL_CATEGORIES.find((c) => c.id === categoryId);
    const newSkill: Skill = {
      id: `skill-${Date.now()}`,
      name,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
      categoryId,
      categoryName: cat?.name || "General",
      description: description || "Comprehensive proficiency assessment.",
      iconName: "FileCode",
      totalQuestions: 20,
      durationMinutes: duration,
      passingScore,
      topics: ["Core Concepts", "Intermediate Practical", "Advanced Diagnostics"],
    };

    setSkills([newSkill, ...skills]);
    setShowModal(false);
    setName("");
    setDescription("");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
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
                Skill & Curriculum Catalog Management
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Define and configure examination parameters, time limits, and passing standards dynamically.
              </p>
            </div>
            <Button
              onClick={() => setShowModal(true)}
              size="sm"
              className="gap-1.5 text-xs bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" /> Add New Skill
            </Button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skill catalog..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Total Skills: <strong className="text-slate-900">{skills.length}</strong>
          </span>
        </div>

        <Card className="border-slate-200/90 shadow-sm bg-white overflow-hidden">
          <div className="divide-y divide-slate-100">
            {filtered.map((skill) => (
              <div
                key={skill.id}
                className="p-5 hover:bg-slate-50/60 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900">{skill.name}</span>
                    <Badge variant="secondary" className="text-[10px]">
                      {skill.categoryName}
                    </Badge>
                    {skill.popular && (
                      <Badge variant="warning" className="text-[10px]">
                        Popular
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1">{skill.description}</p>
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-0.5">
                    <span>{skill.totalQuestions} Questions</span>
                    <span>{skill.durationMinutes} Minutes</span>
                    <span>Pass: {skill.passingScore}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link href={`/assessment/${skill.id}/instructions`}>
                    <Button variant="outline" size="sm" className="text-xs h-7">
                      Preview Test
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {showModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Register New Skill Domain
              </h3>
              <form onSubmit={handleCreate} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Skill Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Kotlin or Docker"
                    className="w-full p-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    {SKILL_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What will this skill assessment cover?"
                    className="w-full p-2 border rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Duration (Mins)
                    </label>
                    <input
                      type="number"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Passing Score (%)
                    </label>
                    <input
                      type="number"
                      value={passingScore}
                      onChange={(e) => setPassingScore(Number(e.target.value))}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Create Skill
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
