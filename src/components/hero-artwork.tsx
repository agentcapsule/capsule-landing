import Image from "next/image";
import styles from "./hero-artwork.module.css";

const clients = [
  { name: "Claude Code", image: "claude-code.svg", className: styles.claude },
  { name: "Codex", image: "codex.svg", className: styles.codex },
  {
    name: "DeepSeek Harness",
    image: "deepseek-harness.svg",
    className: styles.deepseek,
  },
  { name: "Pi", image: "pi.svg", className: styles.pi },
];

const messages = {
  "zh-CN": {
    supportedClients: "支持的 Agent",
    history: "会话记录",
    changes: "未提交的改动",
  },
  en: {
    supportedClients: "Supported agents",
    history: "Conversation history",
    changes: "Uncommitted changes",
  },
};

export function HeroArtwork({ locale }: { locale: keyof typeof messages }) {
  const copy = messages[locale];

  return (
    <div className={styles.artwork}>
      <figure aria-hidden="true" className={`${styles.card} ${styles.terminal}`}>
        <figcaption className={styles.terminalHeader}>
          <span className={styles.dots}><i /><i /><i /></span>
          <span>slug.mjs</span>
        </figcaption>
        <code className={styles.diff}>
          <span className={styles.context}>export const slug = s =&gt;</span>
          <span className={styles.removed}><b>−</b> s.toLowerCase();</span>
          <span className={styles.added}><b>+</b> s.trim().toLowerCase();</span>
        </code>
      </figure>

      <figure aria-hidden="true" className={`${styles.card} ${styles.archive}`}>
        <figcaption className={styles.archiveHeader}>
          <span className={styles.archiveIcon}>
            <Image src="/brand/capsule.svg" width={27} height={27} alt="" unoptimized />
          </span>
          <span>workspace.capsule</span>
        </figcaption>
        <ul className={styles.contents}>
          <li>{copy.history}</li>
          <li>{copy.changes}</li>
        </ul>
      </figure>

      <ul aria-label={copy.supportedClients} className={styles.clients} role="list">
        {clients.map(({ name, image, className }) => (
          <li className={`${styles.badge} ${className}`} key={name}>
            <span className={styles.mark}>
              <Image
                alt=""
                height={18}
                src={`/brand/agents/${image}`}
                unoptimized
                width={18}
              />
            </span>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
