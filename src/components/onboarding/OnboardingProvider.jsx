"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

export const OnboardingContext = createContext(null);

export function OnboardingProvider({
  children,
  steps = [],
  autoStart = true,
  storageKey = "onboarding:seen",
}) {
  const [running, setRunning] = useState(false);
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const wasSeen = localStorage.getItem(storageKey) === "1";
    setSeen(wasSeen);
    if (!wasSeen && autoStart && steps.length) {
      setTimeout(() => setRunning(true), 400);
    }
  }, [autoStart, steps.length, storageKey]);

  const start = useCallback(() => {
    setCurrent(0);
    setRunning(true);
  }, []);

  const stop = useCallback(
    (markSeen = false) => {
      setRunning(false);
      if (markSeen) {
        localStorage.setItem(storageKey, "1");
        setSeen(true);
      }
    },
    [storageKey]
  );

  const next = useCallback(() => {
    setCurrent((i) => Math.min(i + 1, steps.length - 1));
  }, [steps.length]);

  const prev = useCallback(() => {
    setCurrent((i) => Math.max(i - 1, 0));
  }, []);

  return (
    <OnboardingContext.Provider
      value={{
        running,
        start,
        stop,
        next,
        prev,
        current,
        setCurrent,
        steps,
        seen,
        setSeen,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx)
    throw new Error("useOnboarding must be used inside OnboardingProvider");
  return ctx;
}
