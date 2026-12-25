import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id?: string;
  label: string;
  title?: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function Section({
  id,
  label,
  title,
  lead,
  children,
  className = "",
}: SectionProps) {
  const headingId = title ? `${id ?? slugify(label)}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      aria-label={headingId ? undefined : label}
      className={`border-t border-ink-700 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <Reveal>
          <p className="section-label">{label}</p>
          {title && (
            <h2
              id={headingId}
              className="mt-3 max-w-3xl text-[26px] leading-[1.15] tracking-tight md:text-[36px]"
            >
              {title}
            </h2>
          )}
          {lead && (
            <p className="mt-4 max-w-prose text-[17px] leading-relaxed text-fg-400 md:text-lg">
              {lead}
            </p>
          )}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
