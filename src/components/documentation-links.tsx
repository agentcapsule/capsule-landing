import { developerDocs, userGuide, type Locale } from "@/lib/site";

export function DocumentationLinks({ locale }: { locale: Locale }) {
  return (
    <>
      <a href={userGuide(locale)} target="_blank" rel="noopener noreferrer">
        {locale === "en" ? "Docs" : "使用文档"}
      </a>
      <a href={developerDocs} target="_blank" rel="noopener noreferrer">
        {locale === "en" ? "Developer docs" : "开发文档"}
      </a>
    </>
  );
}
