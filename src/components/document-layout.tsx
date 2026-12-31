import type { Metadata } from "next";
import { DM_Sans, Fragment_Mono, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { homePath, type Locale } from "@/lib/site";
import { themeStorageKey } from "@/lib/theme";
import "@/app/globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment-mono",
  display: "swap",
});

const siteMetadata = {
  "zh-CN": {
    description: "将对话、工具调用和未提交的改动打包成胶囊，换个 Agent 接着做。",
  },
  en: {
    description:
      "Carry your conversation, tool history, and uncommitted changes to your next agent.",
  },
};

export function metadataFor(locale: Locale): Metadata {
  return {
    metadataBase: new URL("https://agent-capsule.ai"),
    title: "Agent Capsule",
    description: siteMetadata[locale].description,
    alternates: {
      canonical: homePath(locale),
      languages: {
        "zh-CN": homePath("zh-CN"),
        en: homePath("en"),
        "x-default": homePath("zh-CN"),
      },
    },
    icons: { icon: { url: "/brand/capsule.svg", type: "image/svg+xml" } },
  };
}

// Default to dark theme; restore light theme only when explicitly saved.
const restoreTheme = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;

export function DocumentLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      data-theme="dark"
      className={`${dmSans.variable} ${montserrat.variable} ${fragmentMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        {children}
      </body>
    </html>
  );
}
