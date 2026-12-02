"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Users, ArrowLeft, Search, ShieldCheck, UserCheck, Mail } from "lucide-react";
import { UserProfile, UserRole } from "@/types/user";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const INITIAL_USERS: (UserProfile & { attemptsCount: number; bestSkill: string })[] = [
  {
    id: "u-1",
    email: "alex.taylor@example.com",
    fullName: "Alex Taylor",
    role: "candidate",
    targetRole: "Full Stack Engineer",
    createdAt: "2024-11-01T10:00:00Z",
    updatedAt: "2024-11-01T10:00:00Z",
    attemptsCount: 4,
    bestSkill: "Microsoft Excel (82%)",
  },
  {
    id: "u-2",
    email: "sarah.connor@skillmeter.com",
    fullName: "Sarah Connor",
    role: "admin",
    targetRole: "Assessment Lead",
    createdAt: "2024-10-15T08:30:00Z",
    updatedAt: "2024-10-15T08:30:00Z",
    attemptsCount: 12,
    bestSkill: "Python (95% - Expert)",
  },
  {
    id: "u-3",
    email: "dev.marcus@example.com",
    fullName: "Marcus Brody",
    role: "candidate",
    targetRole: "Data Analyst",
    createdAt: "2024-11-05T14:15:00Z",
    updatedAt: "2024-11-05T14:15:00Z",
    attemptsCount: 2,
    bestSkill: "SQL & Databases (70%)",
  },
  {
    id: "u-4",
    email: "elena.rostova@example.com",
    fullName: "Elena Rostova",
    role: "evaluator",
    targetRole: "Senior Reviewer",
    createdAt: "2024-10-20T11:00:00Z",
    updatedAt: "2024-10-20T11:00:00Z",
    attemptsCount: 8,
    bestSkill: "React & Modern Web (88%)",
  },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [search, setSearch] = useState("");

  const filtered = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.targetRole?.toLowerCase().includes(search.toLowerCase())
  );

  const toggleRole = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const nextRole: UserRole =
            u.role === "candidate" ? "admin" : u.role === "admin" ? "evaluator" : "candidate";
          return { ...u, role: nextRole };
        }
        return u;
      })
    );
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
                Candidate & Role Governance
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Inspect registered candidates, assign administrative privileges, and review assessment statistics.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or role..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Candidates Listed: <strong className="text-slate-900">{filtered.length}</strong>
          </span>
        </div>

        <Card className="border-slate-200/90 shadow-sm bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="p-4 pl-6">Candidate Name & Email</th>
                  <th className="p-4">Target Role</th>
                  <th className="p-4">Current Platform Role</th>
                  <th className="p-4">Evaluations Completed</th>
                  <th className="p-4">Highest Result</th>
                  <th className="p-4 pr-6 text-right">Role Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4 pl-6">
                      <div className="font-bold text-slate-900">{user.fullName}</div>
                      <div className="text-[11px] text-slate-400">{user.email}</div>
                    </td>
                    <td className="p-4 text-slate-600 font-medium">{user.targetRole}</td>
                    <td className="p-4">
                      <Badge
                        variant={
                          user.role === "admin"
                            ? "purple"
                            : user.role === "evaluator"
                            ? "default"
                            : "secondary"
                        }
                        className="text-[10px] font-bold capitalize"
                      >
                        {user.role}
                      </Badge>
                    </td>
                    <td className="p-4 font-mono font-semibold text-slate-700">
                      {user.attemptsCount} tests
                    </td>
                    <td className="p-4 text-emerald-700 font-semibold">{user.bestSkill}</td>
                    <td className="p-4 pr-6 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleRole(user.id)}
                        className="text-[11px] h-7 px-2.5"
                      >
                        Cycle Role
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
