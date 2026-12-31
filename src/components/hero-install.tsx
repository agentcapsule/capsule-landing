"use client";

import { CommandBox } from "./command-box";
import { useState, useSyncExternalStore } from "react";
import { installCommands } from "@/lib/site";
import styles from "./hero-install.module.css";

const installGuide = "https://raw.githubusercontent.com/agentcapsule/agent-capsule/dev/INSTALL.md";

const methods = ["terminal", "windows", "agent"] as const;
type Method = typeof methods[number];

// The two locales are separate pages. Keep manual choices in this tab only.
const methodKey = "capsule-landing-install-method";
const subscribe = () => () => {};
const serverMethod = () => "terminal" as const;

function initialMethod(): Method {
  try {
    const saved = sessionStorage.getItem(methodKey);
    const choice = methods.find(method => method === saved);
    if (choice) return choice;
  } catch {
    // Storage may be disabled.
  }
  return /Windows NT/i.test(navigator.userAgent) ? "windows" : "terminal";
}

const messages = {
  "zh-CN": {
    section: "安装 Agent Capsule",
    copyCommand: "复制安装命令",
    copyPrompt: "复制安装提示词",
    agent: "让 Agent 安装",
    prompt: `请按指南安装或更新 Agent Capsule 最新的正式版。\n${installGuide}`,
    agentHint: "复制这段话，发给你的 Agent。",
  },
  en: {
    section: "Install Agent Capsule",
    copyCommand: "Copy install command",
    copyPrompt: "Copy installation prompt",
    agent: "Ask your agent",
    prompt: `Follow this guide to install or update to the latest stable release of Agent Capsule.\n${installGuide}`,
    agentHint: "Copy this prompt and send it to your agent.",
  },
};

type Locale = keyof typeof messages;

export function HeroInstall({ locale }: { locale: Locale }) {
  const copy = messages[locale];
  const suggested = useSyncExternalStore<Method>(subscribe, initialMethod, serverMethod);
  const [selected, setSelected] = useState<Method>();
  const method = selected ?? suggested;
  const command = { ...installCommands, agent: copy.prompt }[method];
  const labels = { terminal: "macOS / Linux / WSL2", windows: "Windows", agent: copy.agent };

  function selectMethod(option: Method) {
    setSelected(option);
    try {
      sessionStorage.setItem(methodKey, option);
    } catch {
      // The selection still works on the current page.
    }
  }

  return (
    <section id="install" className={styles.install} aria-label={copy.section}>
      <CommandBox
        key={method}
        locale={locale}
        command={command}
        label={method === "agent" ? copy.copyPrompt : copy.copyCommand}
        describedBy={`install-${method}`}
        shell={method === "agent" ? null : method === "windows" ? ">" : "$"}
      />
      <div className={styles.methods} role="group" aria-label={copy.section}>
        {methods.map(option => (
          <button
            type="button"
            key={option}
            id={`install-${option}`}
            aria-pressed={method === option}
            onClick={() => selectMethod(option)}
          >
            {labels[option]}
          </button>
        ))}
      </div>
      <p className={styles.feedback} aria-live="polite">
        {method === "agent" && copy.agentHint}
      </p>
    </section>
  );
}
