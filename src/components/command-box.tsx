"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./command-box.module.css";

const messages = {
  "zh-CN": { copied: "已复制", manualCopy: "请手动复制选中的文字。" },
  en: { copied: "Copied", manualCopy: "Copy the selected text manually." },
};

function CopyIcon({ copied }: { copied: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {copied ? (
        <path d="m4.5 10.5 3.5 3.5 7.5-8" />
      ) : (
        <>
          <rect x="7" y="7" width="9" height="9" rx="2" />
          <path d="M4 12V6a2 2 0 0 1 2-2h6" />
        </>
      )}
    </svg>
  );
}

export function CommandBox({
  locale, command, label, describedBy, shell = "$",
}: {
  locale: keyof typeof messages;
  command: string;
  label: string;
  describedBy?: string;
  shell?: "$" | ">" | null;
}) {
  const copy = messages[locale];
  const commandRef = useRef<HTMLElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = status === "copied";

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      if (!commandRef.current) return;
      window.clearTimeout(resetTimer.current);
      setStatus("copied");
      resetTimer.current = window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      const element = commandRef.current;
      if (!element) return;
      window.clearTimeout(resetTimer.current);
      setStatus("failed");
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(element);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
  }

  return (
    <>
      <div className={styles.command}>
        {shell && (
          <span className={styles.shell} aria-hidden="true">{shell}</span>
        )}
        <code ref={commandRef}>{command}</code>
        <button
          className={styles.copyCommand}
          type="button"
          aria-label={label}
          aria-describedby={describedBy}
          title={copied ? copy.copied : label}
          onClick={copyCommand}
        >
          <CopyIcon copied={copied} />
        </button>
        <span className={styles.status} role="status">{copied && copy.copied}</span>
      </div>
      {status === "failed" && <p className={styles.feedback} role="status">{copy.manualCopy}</p>}
    </>
  );
}
