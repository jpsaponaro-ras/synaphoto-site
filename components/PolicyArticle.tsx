import PlaceholderText from "./PlaceholderText";
import type { PolicySection } from "@/content/privacy";

interface PolicyPageHeader {
  title: string;
  banner: string;
  effectiveLabel: string;
  effective: string;
  intro: string;
}

function SectionBody({ section }: { section: PolicySection }) {
  return (
    <>
      {section.paragraphs?.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-3 max-w-prose text-[16px] leading-relaxed text-fg-200 first:mt-0"
        >
          <PlaceholderText text={paragraph} />
        </p>
      ))}
      {section.bullets && (
        <ul className="mt-3 grid gap-1.5">
          {section.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex max-w-prose items-start gap-3 text-[15px] leading-relaxed text-fg-200"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300"
              />
              <span>
                <PlaceholderText text={bullet} />
              </span>
            </li>
          ))}
        </ul>
      )}
      {section.table && (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full max-w-prose border-collapse text-left text-sm">
            <thead>
              <tr>
                {section.table.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="border-b border-ink-700 pb-2 pr-4 font-semibold text-fg-100"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell) => (
                    <td
                      key={cell}
                      className="border-b border-ink-700 py-2 pr-4 align-top text-fg-400"
                    >
                      <PlaceholderText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/**
 * Shared shell for the legal pages (privacy policy, terms of service):
 * banner, title, effective date, intro, contents list and numbered sections.
 */
export default function PolicyArticle({
  page,
  sections,
}: {
  page: PolicyPageHeader;
  sections: PolicySection[];
}) {
  return (
    <main id="main">
      <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="rounded-card border border-warn-400/40 bg-ink-800 px-4 py-3 text-sm text-warn-400">
          {page.banner}
        </p>

        <h1 className="mt-8 text-[32px] leading-[1.12] tracking-tight md:text-[44px]">
          {page.title}
        </h1>
        <p className="mt-3 text-sm text-fg-400">
          {page.effectiveLabel}: {page.effective}
        </p>
        <p className="mt-6 max-w-prose text-[17px] leading-relaxed text-fg-200">
          {page.intro}
        </p>

        <nav
          aria-label="Sections"
          className="mt-8 rounded-card border border-ink-700 bg-ink-800 p-5"
        >
          <p className="section-label">Contents</p>
          <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-11 items-center text-fg-200 transition-colors duration-180 hover:text-fg-100 md:min-h-0 md:py-0.5"
                >
                  <span className="num mr-1.5 text-fg-400">
                    {section.number}.
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-12">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="scroll-mt-24"
            >
              <h2
                id={`${section.id}-title`}
                className="text-[22px] leading-tight tracking-tight"
              >
                <span className="num mr-2 text-fg-400">{section.number}.</span>
                {section.title}
              </h2>
              <div className="mt-4">
                <SectionBody section={section} />
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}