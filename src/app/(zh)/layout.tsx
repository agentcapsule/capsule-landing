import { DocumentLayout, metadataFor } from "@/components/document-layout";
import type { ReactNode } from "react";

export const metadata = metadataFor("zh-CN");

export default function ChineseLayout({ children }: { children: ReactNode }) {
  return <DocumentLayout locale="zh-CN">{children}</DocumentLayout>;
}
