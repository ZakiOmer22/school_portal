"use client";

import React from "react";
import { useOnboarding } from "./OnboardingProvider";

export default function StartOnboardingButton({ className = "" }) {
  const { start } = useOnboarding();
  return (
    <button
      onClick={() => start()}
      className={`px-3 py-1 rounded-md bg-[var(--color-primary)] text-white hover:opacity-95 transition ${className}`}
    >
      Show Tour
    </button>
  );
}
