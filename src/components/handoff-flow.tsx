import styles from "./handoff-flow.module.css";

const messages = {
  "zh-CN": {
    title: "跨 Agent 无缝交接",
    description: "从任意支持的 Agent 导出会话，在另一个 Agent 中完整还原对话、工具调用与工作区改动。",
  },
  en: {
    title: "Hand off to your next agent",
    description: "Export a session from any supported agent and carry the conversation, tool history, and project edits to your next compatible client.",
  },
} as const;

export function HandoffFlow({ locale }: { locale: keyof typeof messages }) {
  const copy = messages[locale];

  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="handoff-heading">
      <div className={styles.inner}>
        <h2 className={styles.title} id="handoff-heading">{copy.title}</h2>
        <p className={styles.description}>{copy.description}</p>

      </div>
    </section>
  );
}
