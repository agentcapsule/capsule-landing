import Image from "next/image";
import styles from "./handoff-flow.module.css";

const agents = [
  { name: "Claude Code", icon: "/brand/agents/claude-code.svg", style: styles.claude },
  { name: "Agent Capsule", icon: "/brand/capsule.svg", style: styles.capsule },
  { name: "Codex", icon: "/brand/agents/codex.svg", style: styles.codex },
] as const;

const messages = {
  "zh-CN": {
    title: "会话如何交接",
    description: "在同一个工作区，把手上的任务交给下一个 Agent。",
    steps: ["修改 slug.mjs", "带走会话与未提交改动", "补上并运行回归测试"],
  },
  en: {
    title: "How a handoff works",
    description: "Pick up the same task with another agent in the same workspace.",
    steps: ["Edit slug.mjs", "Carry the conversation and edits", "Add and run the regression test"],
  },
} as const;

export function HandoffFlow({ locale }: { locale: keyof typeof messages }) {
  const copy = messages[locale];

  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="handoff-heading">
      <div className={styles.inner}>
        <h2 className={styles.title} id="handoff-heading">{copy.title}</h2>
        <p className={styles.description}>{copy.description}</p>

        <ol className={styles.flow} role="list">
          {agents.map(({ name, icon, style }, index) => (
            <li key={name} className={`${styles.step} ${style}`}>
              <span className={styles.mark}>
                <Image src={icon} width={24} height={24} alt="" unoptimized />
              </span>
              <div className={styles.stepCopy}>
                <h3>{name}</h3>
                <p>{copy.steps[index]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
