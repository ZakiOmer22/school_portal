"use client";

import React, { useContext, useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { OnboardingContext } from "./OnboardingProvider";

export default function Tour() {
  const { running, steps, current, next, prev, stop } =
    useContext(OnboardingContext);
  const [rect, setRect] = useState(null);
  const tooltipRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    if (!running) {
      setRect(null);
      return;
    }

    const step = steps?.[current];
    if (!step) {
      stop();
      return;
    }

    const el = document.querySelector(step.selector);
    if (!el) {
      const t = setTimeout(() => next(), 300);
      return () => clearTimeout(t);
    }

    const update = () => {
      const r = el.getBoundingClientRect();
      setRect({
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      });

      if (r.top < 0 || r.bottom > window.innerHeight) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };

    update();

    if ("ResizeObserver" in window) {
      observerRef.current = new ResizeObserver(update);
      observerRef.current.observe(el);
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, [running, steps, current, next, stop]);

  if (!running || !steps || !steps.length || rect == null) return null;

  const step = steps[current] || {};
  const placement = step.placement || "bottom";
  const margin = 12;

  let tooltipLeft = rect.left + rect.width / 2;
  let tooltipTop = rect.top + rect.height + margin;
  let transform = "translate(-50%, 0)";

  if (placement === "top") {
    tooltipTop = rect.top - margin;
    transform = "translate(-50%, -100%)";
  } else if (placement === "left") {
    tooltipLeft = rect.left - margin;
    tooltipTop = rect.top + rect.height / 2;
    transform = "translate(-100%, -50%)";
  } else if (placement === "right") {
    tooltipLeft = rect.left + rect.width + margin;
    tooltipTop = rect.top + rect.height / 2;
    transform = "translate(0, -50%)";
  }

  const maxLeft = window.innerWidth - 16;
  const minLeft = 16;
  if (tooltipLeft < minLeft) tooltipLeft = minLeft;
  if (tooltipLeft > maxLeft) tooltipLeft = maxLeft;

  return createPortal(
    <>
      <div
        className="fixed inset-0 bg-black/50 z-[1050]"
        onClick={() => stop()}
        aria-hidden
      />

      <div
        className="pointer-events-none z-[1051]"
        style={{
          position: "fixed",
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          boxShadow: "0 0 0 9999px rgba(0,0,0,0.5)",
          borderRadius: 8,
          outline: "3px solid rgba(0, 156, 166, 0.95)",
          transition: "all 160ms ease",
        }}
      />

      <div
        ref={tooltipRef}
        className="z-[1060] max-w-[360px] bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg shadow-lg p-4"
        style={{
          position: "fixed",
          left: tooltipLeft,
          top: tooltipTop,
          transform,
          maxWidth: "min(92vw, 380px)",
          transition: "all 160ms ease",
        }}
        role="dialog"
        aria-modal="true"
      >
        <div className="font-semibold">
          {step.title || `Step ${current + 1}`}
        </div>
        <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          {step.content}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="text-xs text-gray-500">
            {current + 1} / {steps.length}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => prev()}
              className="px-3 py-1 text-sm rounded hover:bg-gray-100 dark:hover:bg-gray-700"
              disabled={current === 0}
            >
              Prev
            </button>
            <button
              onClick={() => next()}
              className="px-3 py-1 bg-[var(--color-primary)] text-white rounded hover:brightness-95"
            >
              Next
            </button>
            <button
              onClick={() => stop()}
              className="px-2 py-1 text-xs text-red-500 hover:underline"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
