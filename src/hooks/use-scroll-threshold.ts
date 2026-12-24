"use client";

import { useEffect, useState } from "react";

export function useScrollThreshold(threshold: number): boolean {
  const [isPastThreshold, setIsPastThreshold] = useState(false);

  useEffect(() => {
    let animationFrame: number | null = null;

    const updateScrollState = () => {
      animationFrame = null;
      const nextValue = window.scrollY > threshold;
      setIsPastThreshold((currentValue) =>
        currentValue === nextValue ? currentValue : nextValue,
      );
    };

    const scheduleUpdate = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(updateScrollState);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [threshold]);

  return isPastThreshold;
}
