import { DocumentLayout, metadataFor } from "@/components/document-layout";
import type { ReactNode } from "react";

export const metadata = metadataFor("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <DocumentLayout locale="en">{children}</DocumentLayout>;
}
