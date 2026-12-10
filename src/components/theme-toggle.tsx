"use client";

import { useSyncExternalStore } from "react";
import { themeStorageKey } from "@/lib/theme";

const systemThemeQuery = "(prefers-color-scheme: dark)";

function readTheme() {
  const theme = document.documentElement.dataset.theme;
  if (theme === "light" || theme === "dark") return theme;

  return window.matchMedia(systemThemeQuery).matches ? "dark" : "light";
}

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });

  const systemTheme = window.matchMedia(systemThemeQuery);
  systemTheme.addEventListener("change", onChange);

  return () => {
    observer.disconnect();
    systemTheme.removeEventListener("change", onChange);
  };
}

export function ThemeToggle({
  lightLabel,
  darkLabel,
  className,
}: {
  lightLabel: string;
  darkLabel: string;
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, () => "light");
  const label = theme === "dark" ? lightLabel : darkLabel;

  function toggle() {
    const nextTheme = readTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // The theme still applies to this page when storage is unavailable.
    }
  }

  return (
    <button
      aria-label={label}
      className={className}
      onClick={toggle}
      title={label}
      type="button"
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
        viewBox="0 0 24 24"
        width="18"
      >
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5a8.5 8.5 0 1 0 11.7 11.7Z" />
        )}
      </svg>
    </button>
  );
}
