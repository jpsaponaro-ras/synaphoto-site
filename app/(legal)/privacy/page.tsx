import type { Metadata } from "next";
import PolicyArticle from "@/components/PolicyArticle";
import { privacyPage, privacySections } from "@/content/privacy";

export const metadata: Metadata = {
  title: privacyPage.metaTitle,
  description:
    "How SynaPhoto handles data: what it stores, what it cannot read, and what it never does.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return <PolicyArticle page={privacyPage} sections={privacySections} />;
}