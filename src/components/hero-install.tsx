"use client";

import { useRef, useState } from "react";
import styles from "./hero-install.module.css";

const command = "npm install -g agent-capsule";

const messages = {
  "zh-CN": {
    section: "安装 Agent Capsule",
    copyCommand: "复制安装命令",
    copied: "已复制",
    manualCopy: "可以手动选择并复制文本。",
  },
  en: {
    section: "Install Agent Capsule",
    copyCommand: "Copy install command",
    copied: "Copied",
    manualCopy: "Select the text to copy it manually.",
  },
};

type Locale = keyof typeof messages;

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

export function HeroInstall({ locale }: { locale: Locale }) {
  const copy = messages[locale];
  const commandRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = status === "copied";

  async function copyCommand() {
    setStatus("idle");

    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("failed");
      const element = commandRef.current;
      const selection = window.getSelection();

      if (element && selection) {
        const range = document.createRange();
        range.selectNodeContents(element);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
  }

  return (
    <section id="install" className={styles.install} aria-label={copy.section}>
      <div className={styles.command}>
        <span className={styles.shell} aria-hidden="true">$</span>
        <code ref={commandRef}>{command}</code>
        <button
          className={styles.copyCommand}
          type="button"
          aria-label={copy.copyCommand}
          title={copied ? copy.copied : copy.copyCommand}
          onClick={copyCommand}
        >
          <CopyIcon copied={copied} />
        </button>
      </div>
      {status === "failed" && <p className={styles.feedback} role="status">{copy.manualCopy}</p>}
      <span className={styles.status} role="status">{copied && copy.copied}</span>
    </section>
  );
}
