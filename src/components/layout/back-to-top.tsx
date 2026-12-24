"use client";

import { useScrollThreshold } from "@/hooks/use-scroll-threshold";
import styles from "./back-to-top.module.css";

export function BackToTop() {
  const isVisible = useScrollThreshold(560);

  if (!isVisible) return null;

  return (
    <button
      aria-label="Back to top"
      className={styles.button}
      onClick={() => {
        const behavior = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches
          ? "auto"
          : "smooth";
        window.scrollTo({ top: 0, behavior });
      }}
      title="Back to top"
      type="button"
    >
      <svg
        aria-hidden="true"
        className={styles.icon}
        fill="none"
        viewBox="0 0 20 20"
      >
        <path d="M10 16V4m-5 5 5-5 5 5" />
      </svg>
    </button>
  );
}
