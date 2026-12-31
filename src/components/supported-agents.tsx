import Image from "next/image";
import styles from "./supported-agents.module.css";

const agents = [
  { id: "claude-code", name: "Claude Code" },
  { id: "codex", name: "Codex" },
  { id: "deepseek-harness", name: "DeepSeek Harness" },
  { id: "pi", name: "Pi" },
  { id: "t3-code", name: "T3 Code" },
  { id: "pi-roam", name: "Pi Roam" },
  { id: "antigravity", name: "Antigravity" },
];

export function SupportedAgents({ locale }: { locale: "zh-CN" | "en" }) {
  return (
    <section className={styles.support} aria-labelledby="agents-heading">
      <h2 id="agents-heading">{locale === "en" ? "Supported agents" : "支持的 Agent"}</h2>
      <ul className={styles.agents} role="list">
        {agents.map(({ id, name }) => (
          <li key={id}>
            <span className={styles.mark} data-agent={id}>
              <Image src={`/brand/agents/${id}.svg`} alt="" width={48} height={48} unoptimized />
            </span>
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
