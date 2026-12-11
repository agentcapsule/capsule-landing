import type { Metadata } from "next";
import { DM_Sans, Fragment_Mono, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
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
    path: "/",
    description: "把会话、工具记录和未提交的改动带到下一个 Agent。",
  },
  en: {
    path: "/en/",
    description:
      "Carry your conversation, tool history, and uncommitted changes to your next agent.",
  },
};

type Locale = keyof typeof siteMetadata;

export function metadataFor(locale: Locale): Metadata {
  return {
    title: "Agent Capsule",
    description: siteMetadata[locale].description,
    alternates: {
      canonical: siteMetadata[locale].path,
      languages: {
        "zh-CN": siteMetadata["zh-CN"].path,
        en: siteMetadata.en.path,
        "x-default": siteMetadata["zh-CN"].path,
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
