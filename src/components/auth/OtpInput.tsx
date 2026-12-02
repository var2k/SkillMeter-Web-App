"use client";

import React, { useRef } from "react";

interface OtpInputProps {
  value: string;
  onChange: (val: string) => void;
  length?: number;
  variant?: "light" | "cinematic";
}

export function OtpInput({
  value,
  onChange,
  length = 6,
  variant = "cinematic",
}: OtpInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] || "");
  const isDark = variant === "cinematic";

  const handleChange = (index: number, char: string) => {
    const clean = char.replace(/\D/g, "");
    if (!clean) {
      const next = digits.map((d, i) => (i === index ? "" : d)).join("");
      onChange(next);
      return;
    }

    if (clean.length > 1) {
      const pasted = clean.slice(0, length);
      onChange(pasted);
      const focusIdx = Math.min(pasted.length - 1, length - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const nextArr = [...digits];
    nextArr[index] = clean;
    onChange(nextArr.join(""));

    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  return (
    <div className="flex items-center justify-between gap-2">
      {digits.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => {
            inputRefs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={digit}
          onChange={(e) => handleChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          aria-label={`MFA digit ${idx + 1}`}
          className={`h-12 w-full max-w-[3.1rem] rounded-xl border text-center text-base font-bold transition-all focus:outline-none ${
            isDark
              ? `border-white/15 bg-white/[0.06] text-white focus:ring-2 focus:ring-blue-500/80 focus:border-blue-400 focus:bg-white/[0.11] ${
                  digit ? "border-blue-400/60 shadow-[0_0_16px_-4px_rgba(59,130,246,0.5)]" : ""
                }`
              : "border-slate-300 bg-white text-slate-900 shadow-xs focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
      ))}
    </div>
  );
}
