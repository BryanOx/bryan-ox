"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import {
  isTheme,
  THEME_CHANGE_EVENT,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

const darkQuery = "(prefers-color-scheme: dark)";

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia(darkQuery).matches ? "modern" : "classic";
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(darkQuery);
  // Follow the system setting until the visitor picks a theme explicitly.
  const onSystemChange = () => {
    if (!storedTheme()) applyTheme(systemTheme());
  };
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  media.addEventListener("change", onSystemChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    media.removeEventListener("change", onSystemChange);
  };
}

function getSnapshot(): Theme {
  const value = document.documentElement.getAttribute("data-theme");
  return isTheme(value) ? value : "classic";
}

function getServerSnapshot(): Theme {
  return "classic";
}

interface ThemeToggleProps {
  /** Accessible name; the button is "pressed" while the modern theme is on. */
  label: string;
  classicLabel: string;
  modernLabel: string;
  describedBy?: string;
}

/**
 * Switches between the classic (light) and modern (dark) themes. Visible text
 * and icons swap through CSS (`modern:` variant) so the server HTML is already
 * correct before hydration; only `aria-pressed` waits for the client.
 */
export function ThemeToggle({
  label,
  classicLabel,
  modernLabel,
  describedBy,
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // React's dev-only remount resets `<html>` attributes; re-apply before paint.
  // In production this is a no-op because the inline script already ran.
  useLayoutEffect(() => {
    const expected = storedTheme() ?? systemTheme();
    if (document.documentElement.getAttribute("data-theme") !== expected) {
      applyTheme(expected);
    }
  }, []);

  function toggle() {
    const next: Theme = getSnapshot() === "modern" ? "classic" : "modern";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the switch still works.
    }
    applyTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === "modern"}
      aria-label={label}
      aria-describedby={describedBy}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full bg-chip py-1 pl-1 pr-4 text-sm font-semibold text-foreground"
    >
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-full bg-solid"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-[18px] modern:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          style={{ color: "var(--on-solid)" }}
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="hidden size-[18px] modern:block"
          fill="currentColor"
          style={{ color: "var(--on-solid)" }}
        >
          <path d="M20 15A8 8 0 0 1 9 4a8 8 0 1 0 11 11z" />
        </svg>
      </span>
      <span aria-hidden="true" className="modern:hidden">
        {classicLabel}
      </span>
      <span aria-hidden="true" className="hidden modern:inline">
        {modernLabel}
      </span>
    </button>
  );
}
