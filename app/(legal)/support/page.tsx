import type { Metadata } from "next";
import Link from "next/link";
import Accordion from "@/components/Accordion";
import Card from "@/components/Card";
import Pill from "@/components/Pill";
import PlaceholderText from "@/components/PlaceholderText";
import {
  supportPage,
  getHelp,
  setupFaq,
  setupFaqTitle,
  accountData,
  reportProblem,
  reportSecurity,
  statusRoadmap,
  legalLinks,
} from "@/content/support";

export const metadata: Metadata = {
  title: supportPage.metaTitle,
  description:
    "Get help with SynaPhoto: setup, accounts, reporting a problem, and reporting a security issue.",
  alternates: { canonical: "/support/" },
};

export default function SupportPage() {
  return (
    <main id="main">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="kicker">SYNAPHOTO</p>
        <h1 className="mt-4 text-[32px] leading-[1.12] tracking-tight md:text-[44px]">
          {supportPage.title}
        </h1>
        <p className="mt-6 max-w-prose text-[17px] leading-relaxed text-fg-400">
          {supportPage.intro}
        </p>

        <div className="mt-12 space-y-14">
          <section aria-labelledby="get-help-title">
            <h2 id="get-help-title" className="text-[22px] tracking-tight">
              {getHelp.title}
            </h2>
            <div className="mt-4">
              {getHelp.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 max-w-prose text-[16px] leading-relaxed text-fg-200 first:mt-0"
                >
                  <PlaceholderText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="setup-faq-title">
            <h2 id="setup-faq-title" className="text-[22px] tracking-tight">
              {setupFaqTitle}
            </h2>
            <div className="mt-4">
              <Accordion items={setupFaq} />
            </div>
          </section>

          <section aria-labelledby="account-data-title">
            <h2 id="account-data-title" className="text-[22px] tracking-tight">
              {accountData.title}
            </h2>
            <div className="mt-4">
              <Accordion items={accountData.items} />
            </div>
          </section>

          <section aria-labelledby="report-problem-title">
            <h2 id="report-problem-title" className="text-[22px] tracking-tight">
              {reportProblem.title}
            </h2>
            <div className="mt-4">
              {reportProblem.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 max-w-prose text-[16px] leading-relaxed text-fg-200 first:mt-0"
                >
                  <PlaceholderText text={paragraph} />
                </p>
              ))}
              <Card className="mt-5 border-bad-400/40">
                <p className="text-[15px] font-semibold leading-relaxed text-bad-300">
                  {reportProblem.warning}
                </p>
              </Card>
            </div>
          </section>

          <section aria-labelledby="report-security-title">
            <h2
              id="report-security-title"
              className="text-[22px] tracking-tight"
            >
              {reportSecurity.title}
            </h2>
            <div className="mt-4">
              {reportSecurity.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 max-w-prose text-[16px] leading-relaxed text-fg-200 first:mt-0"
                >
                  <PlaceholderText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="status-roadmap-title">
            <h2 id="status-roadmap-title" className="text-[22px] tracking-tight">
              {statusRoadmap.title}
            </h2>
            <p className="mt-4 text-sm text-fg-400">
              <PlaceholderText text={statusRoadmap.status} />
            </p>
            <ul className="mt-4 grid gap-3">
              {statusRoadmap.items.map((item) => (
                <li
                  key={item.state}
                  className="rounded-card border border-ink-700 bg-ink-800 p-4"
                >
                  <Pill status={item.state} />
                  <p className="mt-2 text-[15px] leading-relaxed text-fg-200">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-fg-400">{statusRoadmap.note}</p>
          </section>

          <section aria-labelledby="legal-title">
            <h2 id="legal-title" className="text-[22px] tracking-tight">
              {legalLinks.title}
            </h2>
            <ul className="mt-4 grid gap-1 text-[15px]">
              {legalLinks.items.map((item) => (
                <li key={item.label} className="flex min-h-11 items-center">
                  {"href" in item && item.href ? (
                    <Link
                      href={item.href}
                      className="text-fg-200 transition-colors duration-180 hover:text-fg-100"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-fg-400">
                      {item.label}: <PlaceholderText text={item.value ?? ""} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
