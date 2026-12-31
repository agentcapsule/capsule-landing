import Image from "next/image";
import { repositoryUrl, userGuide } from "@/lib/site";
import { DocumentationLinks } from "./documentation-links";
import { FeatureStories } from "./feature-stories";
import { HandoffFlow } from "./handoff-flow";
import { HeroInstall } from "./hero-install";
import styles from "./landing-page.module.css";
import { SiteFooter } from "./site-footer";
import { ThemeToggle } from "./theme-toggle";

const content = {
  "zh-CN": {
    resources: "使用与交流",
    guide: "使用指南",
    community: "微信交流群",
    home: "Agent Capsule 首页",
    navigation: "主导航",
    install: "安装",
    title: ["Agent Capsule", "上下文，随身带走"],
    description: "将对话、工具调用和未提交的改动打包成胶囊，换个 Agent 接着做。",
    language: { href: "/en/", code: "en", label: "EN", name: "English" },
    light: "切换到浅色主题",
    dark: "切换到深色主题",
  },
  en: {
    resources: "Help and community",
    guide: "User guide",
    community: "WeChat group",
    home: "Agent Capsule home",
    navigation: "Main navigation",
    install: "Install",
    title: ["Agent Capsule", "Switch agents, keep context."],
    description: "Carry your conversation, tool history, and uncommitted changes to your next agent.",
    language: { href: "/", code: "zh-CN", label: "中文", name: "简体中文" },
    light: "Switch to light theme",
    dark: "Switch to dark theme",
  },
} as const;

export default function LandingPage({ locale }: { locale: keyof typeof content }) {
  const copy = content[locale];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <nav className={styles.navigation} aria-label={copy.navigation}>
          <a className={styles.brand} href={locale === "en" ? "/en/" : "/"} aria-label={copy.home}>
            <Image src="/brand/capsule.svg" alt="" width={29} height={29} unoptimized />
            <span>Agent Capsule</span>
          </a>

          <div className={styles.navLinks}>
            <a href="#install">{copy.install}</a>
            <DocumentationLinks locale={locale} />
          </div>

          <div className={styles.navActions}>
            <ThemeToggle className={styles.navControl} lightLabel={copy.light} darkLabel={copy.dark} />
            <a
              className={`${styles.navControl} ${styles.language}`}
              aria-label={copy.language.name}
              href={copy.language.href}
              hrefLang={copy.language.code}
              lang={copy.language.code}
            >
              {copy.language.label}
            </a>
            <a className={styles.navControl} href={repositoryUrl} aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 7c.85 0 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.58c0 .26.18.57.69.47A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <h1 className={styles.title} id="hero-heading">
                <span className={styles.titleBrand}>{copy.title[0]}</span>{" "}
                <span className={styles.titleAccent}>{copy.title[1]}</span>
              </h1>
              <p className={styles.description}>{copy.description}</p>
              <HeroInstall locale={locale} />
              <nav className={styles.resources} aria-label={copy.resources}>
                <a href={userGuide(locale)} target="_blank" rel="noopener noreferrer">
                  {copy.guide} <span aria-hidden="true">↗</span>
                </a>
                <a href={`${repositoryUrl}/blob/main/docs/assets/readme/wechat-group.png`} target="_blank" rel="noopener noreferrer">
                  {copy.community} <span aria-hidden="true">↗</span>
                </a>
              </nav>
            </div>
          </div>
        </section>
        <HandoffFlow locale={locale} />
        <FeatureStories locale={locale} repositoryUrl={repositoryUrl} />
      </main>
      <SiteFooter locale={locale} repositoryUrl={repositoryUrl} />
    </div>
  );
}
