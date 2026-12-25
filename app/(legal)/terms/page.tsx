import type { Metadata } from "next";
import PolicyArticle from "@/components/PolicyArticle";
import { termsPage, termsSections } from "@/content/terms";

export const metadata: Metadata = {
  title: termsPage.metaTitle,
  description:
    "The terms that apply to the SynaPhoto app, this website and the pre-launch waitlist.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return <PolicyArticle page={termsPage} sections={termsSections} />;
}