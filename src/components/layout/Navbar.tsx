"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Menu,
  X,
  Gauge,
  Sparkles,
  BookOpen,
  ShieldCheck,
  User,
  ArrowRight,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/auth-context";
import { StreakService, STREAK_UPDATED_EVENT } from "@/services/streak.service";
import { UserStreakState } from "@/types/streak";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();
  const [streak, setStreak] = useState<UserStreakState | null>(null);

  useEffect(() => {
    const refreshStreak = () => {
      if (user?.id) {
        setStreak(StreakService.getUserStreak(user.id));
      } else {
        setStreak(null);
      }
    };

    refreshStreak();
    window.addEventListener(STREAK_UPDATED_EVENT, refreshStreak);
    return () => window.removeEventListener(STREAK_UPDATED_EVENT, refreshStreak);
  }, [user?.id, pathname]);

  const navLinks = [
    { name: "Explore Skills", href: "/skills", icon: Compass },
    { name: "About SkillMeter", href: "/about", icon: BookOpen },
    { name: "Candidate Dashboard", href: "/dashboard", icon: Gauge },
    { name: "Admin Portal", href: "/admin", icon: ShieldCheck },
  ];

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-sm group-hover:shadow transition-shadow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                Skill<span className="text-blue-600">Meter</span>
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400">
                Proficiency Engine
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "text-blue-600 bg-blue-50/80"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {streak && (
              <Link
                href="/dashboard"
                title={
                  streak.completedToday
                    ? `Streak secured today! Active Concept: Day ${streak.activeConceptDay}`
                    : `Complete a test today to earn/extend your streak! Active Concept: Day ${streak.activeConceptDay}`
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-colors ${
                  streak.completedToday
                    ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                    : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/70"
                }`}
              >
                <Flame
                  className={`h-3.5 w-3.5 ${
                    streak.currentStreak > 0
                      ? "fill-amber-500 text-amber-500"
                      : "text-slate-400"
                  }`}
                />
                <span>{streak.currentStreak}d Streak</span>
                <span className="text-slate-300">|</span>
                <span className="text-blue-600">Day {streak.activeConceptDay}</span>
              </Link>
            )}

            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-slate-700 max-w-[160px]">
                <User className="h-4 w-4 mr-1.5 text-slate-500 shrink-0" />
                <span className="truncate">
                  {user ? user.fullName.split(" ")[0] : "Sign In"}
                </span>
              </Button>
            </Link>
            <Link href="/skills">
              <Button size="sm" className="gap-1.5 shadow-sm">
                Start Assessment
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {streak && (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200"
              >
                <Flame className="h-3 w-3 fill-amber-500 text-amber-500" />
                <span>{streak.currentStreak}d</span>
                <span>· D{streak.activeConceptDay}</span>
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    active
                      ? "text-blue-600 bg-blue-50 font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4 text-slate-500" />
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full justify-center">
                {user ? `Switch Account (${user.fullName})` : "Sign In"}
              </Button>
            </Link>
            <Link href="/skills" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full justify-center gap-2">
                Start Free Assessment
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
