import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Pill from "@/components/Pill";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import PipelineDiagram from "@/components/PipelineDiagram";
import KeyHierarchyDiagram from "@/components/KeyHierarchyDiagram";
import PhoneMock from "@/components/PhoneMock";
import WaitlistLink from "@/components/WaitlistLink";
import {
  meta,
  hero,
  promise,
  pipeline,
  keyHierarchy,
  asking,
  people,
  sharing,
  honesty,
  faq,
  waitlist,
} from "@/content/site";
import { featureSection, featureGroups } from "@/content/features";

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  alternates: { canonical: "/" },
};

const primaryButton =
  "inline-flex min-h-11 items-center justify-center rounded-button bg-blue-700 px-5 text-[15px] font-semibold text-fg-100 transition-colors duration-180 hover:bg-blue-700/90";
const secondaryButton =
  "inline-flex min-h-11 items-center justify-center rounded-button border border-ink-700 px-5 text-[15px] font-semibold text-fg-200 transition-colors duration-180 hover:border-sky-300/60 hover:text-fg-100";

export default function HomePage() {
  return (
    <main id="main">
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent"
        />
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:pb-28 md:pt-28">
          <Reveal>
            <p className="kicker">{hero.kicker}</p>
            <h1
              id="hero-heading"
              className="mt-4 max-w-4xl text-[28px] leading-[1.12] tracking-tight md:text-[54px]"
            >
              {hero.title}
            </h1>
            <p className="mt-6 max-w-prose text-[17px] leading-relaxed text-fg-400 md:text-xl">
              {hero.lead}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={hero.primaryCta.href} className={primaryButton}>
                {hero.primaryCta.label}
              </a>
              <a href={hero.secondaryCta.href} className={secondaryButton}>
                {hero.secondaryCta.label}
              </a>
            </div>
            <p className="mt-5 text-sm text-fg-400">{hero.statusLine}</p>
          </Reveal>
        </div>
      </section>

      {/* The promise, stated plainly */}
      <Section id="security" label={promise.label} title={promise.title}>
        <Reveal>
          <Card className="md:p-8">
            <p className="max-w-3xl text-[17px] leading-relaxed text-fg-200 md:text-xl">
              {promise.statement}
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-card border border-ink-700 bg-ink-950 p-5">
                <h3 className="flex items-center gap-2 text-[15px] font-semibold text-fg-100">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-ok-400"
                  />
                  {promise.cannotSee.heading}
                </h3>
                <ul className="mt-3 grid gap-1.5 text-[15px] text-fg-200 sm:grid-cols-2">
                  {promise.cannotSee.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ok-400"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-card border border-ink-700 bg-ink-950 p-5">
                <h3 className="flex items-center gap-2 text-[15px] font-semibold text-fg-100">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-warn-400"
                  />
                  {promise.canSee.heading}
                </h3>
                <ul className="mt-3 grid gap-1.5 text-[15px] text-fg-200">
                  {promise.canSee.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-warn-400"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 max-w-prose text-sm leading-relaxed text-fg-400">
              {promise.footnote}
            </p>
            <p className="mt-6 max-w-prose border-l-2 border-warn-400 pl-4 text-[15px] leading-relaxed text-fg-200">
              {promise.caveat}
            </p>
          </Card>
        </Reveal>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" label={pipeline.label} title={pipeline.title}>
        <Reveal>
          <PipelineDiagram />
        </Reveal>
        <Reveal className="mt-8">
          <p className="max-w-prose border-l-2 border-sky-300 pl-4 text-lg font-semibold text-fg-100">
            {pipeline.hook}
          </p>
        </Reveal>

        <div className="mt-14">
          <Reveal>
            <p className="section-label">{keyHierarchy.label}</p>
            <h3 className="mt-3 max-w-2xl text-[22px] leading-tight tracking-tight md:text-[26px]">
              {keyHierarchy.title}
            </h3>
          </Reveal>
          <Reveal className="mt-6">
            <KeyHierarchyDiagram />
          </Reveal>
        </div>
      </Section>

      {/* What you can do */}
      <Section
        id="features"
        label={featureSection.label}
        title={featureSection.title}
        lead={featureSection.lead}
      >
        <div className="space-y-12">
          {featureGroups.map((group) => (
            <div key={group.id}>
              <h3
                id={`${group.id}-heading`}
                className="text-[19px] font-bold tracking-tight md:text-[22px]"
              >
                {group.title}
              </h3>
              {group.note && (
                <p className="mt-1 max-w-prose text-sm text-fg-400">
                  {group.note}
                </p>
              )}
              <ul
                aria-labelledby={`${group.id}-heading`}
                className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3"
              >
                {group.cards.map((card) => (
                  <li key={card.label} className="h-full">
                    <Reveal className="h-full">
                      <Card className="flex h-full flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="text-sm font-semibold text-fg-100">
                            {card.label}
                          </h4>
                          <Pill status={card.status} />
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-fg-400">
                          {card.body}
                        </p>
                      </Card>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Reveal className="mt-10">
          <Card className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="section-label">Status legend</span>
            {featureSection.legend.map((entry) => (
              <span
                key={entry.status}
                className="flex items-center gap-2 text-xs text-fg-400"
              >
                <Pill status={entry.status} />
                <span>{entry.meaning}</span>
              </span>
            ))}
          </Card>
        </Reveal>
      </Section>

      {/* Asking, not guessing */}
      <Section id="asking" label={asking.label} title={asking.title}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:items-start">
          <Reveal>
            <p className="max-w-prose text-[17px] leading-relaxed text-fg-200">
              {asking.body}
            </p>

            <h3 className="mt-8 text-[15px] font-semibold text-fg-100">
              Five interaction modes
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {asking.modes.map((mode) => (
                <li
                  key={mode.name}
                  className="rounded-thumb border border-ink-700 bg-ink-800 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-fg-100">{mode.name}</p>
                  <p className="mt-0.5 text-xs text-fg-400">{mode.detail}</p>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-prose text-[15px] leading-relaxed text-fg-400">
              {asking.engine}
            </p>
            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-fg-400">
              {asking.inbox}
            </p>
            <p className="mt-6 max-w-prose border-l-2 border-sky-300 pl-4 text-lg font-semibold text-fg-100">
              {asking.quote}
            </p>
          </Reveal>

          <Reveal>
            <PhoneMock label="Prompt sheet mockup">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-sky-300">
                {asking.mock.kicker}
              </p>
              <p className="mt-2 text-sm font-semibold leading-snug text-fg-100">
                {asking.mock.question}
              </p>
              <p className="mt-3 text-[11px] leading-relaxed text-fg-400">
                {asking.mock.why}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-fg-400">
                {asking.mock.changes}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-fg-400">
                {asking.mock.skip}
              </p>
              <div className="mt-4 grid gap-1.5">
                {asking.mock.actions.map((action, index) => (
                  <span
                    key={action}
                    className={`flex min-h-9 items-center justify-center rounded-button border px-3 text-[11px] font-semibold ${
                      index === 0
                        ? "border-blue-700 bg-blue-700 text-fg-100"
                        : "border-ink-700 bg-ink-900 text-fg-200"
                    }`}
                  >
                    {action}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-fg-400">
                {asking.mock.footer}
              </p>
            </PhoneMock>
          </Reveal>
        </div>
      </Section>

      {/* People, on your phone */}
      <Section id="people" label={people.label} title={people.title}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:items-start">
          <Reveal>
            {people.body.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 max-w-prose text-[17px] leading-relaxed text-fg-200 first:mt-0"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal>
            <PhoneMock label="People card mockup">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-sky-300">
                {people.mock.kicker}
              </p>
              <p className="mt-2 text-sm font-semibold text-fg-100">
                {people.mock.title}
              </p>
              <p className="mt-0.5 text-[11px] text-fg-400">
                {people.mock.note}
              </p>
              <ul className="mt-3 grid gap-2">
                {people.mock.rows.map((row) => (
                  <li
                    key={row.name}
                    className="rounded-thumb border border-ink-700 bg-ink-900 p-2.5"
                  >
                    <p className="text-[11px] font-semibold text-fg-100">
                      {row.name}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-snug text-fg-400">
                      {row.meta}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-fg-400">
                {people.mock.footer}
              </p>
            </PhoneMock>
          </Reveal>
        </div>
      </Section>

      {/* Sharing without a public link */}
      <Section id="sharing" label={sharing.label} title={sharing.title}>
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal>
            {sharing.body.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 max-w-prose text-[17px] leading-relaxed text-fg-200 first:mt-0"
              >
                {paragraph}
              </p>
            ))}
            <p className="mt-6 border-l-2 border-sky-300 pl-4 text-lg font-semibold text-fg-100">
              {sharing.quote}
            </p>
          </Reveal>

          <Reveal className="h-full">
            <Card className="h-full">
              <ul className="grid gap-3">
                {sharing.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-fg-200"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* What this does not claim */}
      <Section
        id="honesty"
        label={honesty.label}
        title={honesty.title}
        lead={honesty.body}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {honesty.items.map((item) => (
            <Reveal key={item.title} className="h-full">
              <Card className="h-full border-warn-400/30">
                <h3 className="flex items-center gap-2 text-[15px] font-semibold text-fg-100">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-warn-400"
                  />
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-400">
                  {item.detail}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-lg font-semibold text-fg-100">
          {honesty.closing}
        </p>
      </Section>

      {/* FAQ */}
      <Section id="faq" label={faq.label} title={faq.title}>
        <Reveal>
          <Accordion items={faq.items} />
        </Reveal>
      </Section>

      {/* Get the app */}
      <Section id="get-the-app" label={waitlist.label} title={waitlist.title}>
        <Reveal>
          <Card className="md:p-8">
            <p className="max-w-prose text-[17px] leading-relaxed text-fg-200">
              {waitlist.body}
            </p>
            <div className="mt-6">
              <p className="section-label">{waitlist.signup.label}</p>
              <WaitlistLink
                href={waitlist.signup.href}
                cta={waitlist.signup.cta}
                note={waitlist.signup.note}
              />
            </div>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {waitlist.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-thumb border border-ink-700 bg-ink-950 p-4"
                >
                  <dt className="section-label">{fact.label}</dt>
                  <dd className="mt-1 break-words text-sm text-fg-200">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-fg-400">{waitlist.apps}</p>
          </Card>
        </Reveal>
      </Section>
    </main>
  );
}
