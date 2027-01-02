import Image from "next/image";
import styles from "./handoff-flow.module.css";
import { HandoffVideo } from "./handoff-video";

const agents = [
  { id: "claude", name: "Claude Code", icon: "claude-code.svg" },
  { id: "codex", name: "Codex CLI", icon: "codex.svg" },
  { id: "deepseek", name: "DeepSeek Harness", icon: "deepseek-harness.svg" },
  { id: "pi", name: "Pi", icon: "pi.svg" },
  { id: "antigravity", name: "Antigravity", icon: "antigravity.svg" },
] as const;

const messages = {
  "zh-CN": {
    title: "跨 Agent 无缝交接",
    description: "从任意支持的 Agent 导出会话，在另一个 Agent 中完整还原对话、工具调用与工作区改动。",
    source: "导出会话",
    destination: "导入会话",
    next: "下一个 Agent",
    resume: "打开即续接当前进度",
  },
  en: {
    title: "Hand off to your next agent",
    description: "Export a session from any supported agent and carry the conversation, tool history, and project edits to your next compatible client.",
    source: "Export a session",
    destination: "Import a session",
    next: "Your next agent",
    resume: "Open the session and pick up the task",
  },
} as const;

export function HandoffFlow({ locale }: { locale: keyof typeof messages }) {
  const copy = messages[locale];

  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="handoff-heading">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <div>
            <h2 className={styles.title} id="handoff-heading">{copy.title}</h2>
            <p className={styles.description}>{copy.description}</p>
          </div>
          <HandoffVideo locale={locale} />
        </div>

        <div className={styles.transfer}>
          <div>
            <h3 className={styles.label} id="handoff-source">{copy.source}</h3>
            <ul className={styles.agents} role="list" aria-labelledby="handoff-source">
              {agents.map(({ id, name, icon }) => (
                <li key={name}>
                  <span className={styles.agentIcon} data-agent={id}>
                    <Image src={`/brand/agents/${icon}`} width={22} height={22} alt="" unoptimized />
                  </span>
                  <span className={styles.agentName}>{name}</span>
                </li>
              ))}
            </ul>
          </div>

          <span className={styles.arrow} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3.5 12h16m-6-6 6 6-6 6" />
            </svg>
          </span>

          <div>
            <h3 className={styles.label}>{copy.destination}</h3>
            <div className={styles.target}>
              <span className={styles.targetIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 9h8m-8 4h5m-8 5 3-2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1Z" />
                </svg>
              </span>
              <div>
                <p className={styles.targetTitle}>{copy.next}</p>
                <p className={styles.targetDescription}>{copy.resume}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
