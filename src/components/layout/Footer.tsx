import React from "react";
import Link from "next/link";
import { Sparkles, Shield, ArrowUpRight, Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">
                Skill<span className="text-blue-600">Meter</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Intelligent Skill Assessment, Performance Analysis & Personalized Learning
              Roadmap Platform. Designed for students, professionals, and engineering teams to identify true competencies.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">
                <Shield className="h-3.5 w-3.5 text-blue-600" />
                Anti-Cheat & Strict Practical Gate
              </span>
            </div>
          </div>

          {/* Column 1: Core Assessments */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Primary Assessments
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/assessment/skill-excel" className="hover:text-blue-600 transition-colors">
                  Microsoft Excel
                </Link>
              </li>
              <li>
                <Link href="/assessment/skill-python" className="hover:text-blue-600 transition-colors">
                  Python Programming
                </Link>
              </li>
              <li>
                <Link href="/assessment/skill-sql" className="hover:text-blue-600 transition-colors">
                  SQL & Databases
                </Link>
              </li>
              <li>
                <Link href="/skills?category=office-data" className="hover:text-blue-600 transition-colors">
                  Power BI & Sheets
                </Link>
              </li>
              <li>
                <Link href="/skills?category=emerging-technologies" className="hover:text-blue-600 transition-colors">
                  Generative AI & LLMs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Platform & Features
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/skills" className="hover:text-blue-600 transition-colors">
                  Browse All Skills
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600 transition-colors">
                  Evaluation Methodology
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-blue-600 transition-colors">
                  Candidate Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-blue-600 transition-colors">
                  Admin Question Bank
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Proficiency Standards */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Proficiency Tiers
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-2 rounded bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-800">Expert (85-100%):</span> Rigorous scenario and debugging mastery.
              </div>
              <div className="p-2 rounded bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-800">Advanced (65-84%):</span> Autonomous problem-solving.
              </div>
              <div className="p-2 rounded bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-800">Intermediate (40-64%):</span> Standard working competence.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} SkillMeter Platform. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-slate-600 transition-colors">
              Privacy & Integrity Policy
            </Link>
            <Link href="/about" className="hover:text-slate-600 transition-colors">
              Terms of Evaluation
            </Link>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 font-medium">Enterprise Skill Assessment Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

