"use client";

import React from "react";
import { Smartphone } from "lucide-react";

export const COUNTRY_CODES = [
  { code: "+91", label: "IN (+91)" },
  { code: "+1", label: "US (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+971", label: "AE (+971)" },
  { code: "+65", label: "SG (+65)" },
];

interface MobilePhoneInputProps {
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
  phone: string;
  onPhoneChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  variant?: "light" | "cinematic";
}

export function MobilePhoneInput({
  countryCode,
  onCountryCodeChange,
  phone,
  onPhoneChange,
  placeholder = "98765 43210",
  required = true,
  disabled = false,
  variant = "cinematic",
}: MobilePhoneInputProps) {
  const isDark = variant === "cinematic";

  return (
    <div
      className={`flex rounded-xl border overflow-hidden transition-all ${
        isDark
          ? "border-white/15 bg-white/[0.05] focus-within:ring-2 focus-within:ring-blue-500/70 focus-within:border-blue-400/70 focus-within:bg-white/[0.08]"
          : "border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 shadow-xs"
      }`}
    >
      <div
        className={`flex items-center border-r pl-2.5 pr-1 ${
          isDark
            ? "border-white/10 bg-white/[0.04]"
            : "border-slate-200 bg-slate-50/90"
        }`}
      >
        <Smartphone
          className={`h-3.5 w-3.5 mr-1 shrink-0 ${
            isDark ? "text-blue-400" : "text-slate-400"
          }`}
        />
        <select
          aria-label="Country code"
          value={countryCode}
          disabled={disabled}
          onChange={(e) => onCountryCodeChange(e.target.value)}
          className={`bg-transparent py-2.5 pr-1 text-xs font-semibold focus:outline-none cursor-pointer ${
            isDark ? "text-slate-200 [&>option]:bg-slate-900 [&>option]:text-white" : "text-slate-700"
          }`}
        >
          {COUNTRY_CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <input
        type="tel"
        inputMode="numeric"
        value={phone}
        disabled={disabled}
        onChange={(e) => {
          const cleaned = e.target.value.replace(/[^\d\s-]/g, "");
          onPhoneChange(cleaned);
        }}
        placeholder={placeholder}
        required={required}
        className={`flex-1 px-3.5 py-2.5 text-sm focus:outline-none bg-transparent ${
          isDark
            ? "text-white placeholder:text-slate-500"
            : "text-slate-900 placeholder:text-slate-400"
        }`}
      />
    </div>
  );
}
