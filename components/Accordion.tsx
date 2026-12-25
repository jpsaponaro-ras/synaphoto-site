"use client";

import { useId, useState } from "react";

export interface AccordionItem {
  q: string;
  a: string;
}

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <div className="divide-y divide-ink-700 overflow-hidden rounded-card border border-ink-700 bg-ink-800">
      {items.map((item, index) => {
        const panelId = `${base}-panel-${index}`;
        const buttonId = `${base}-button-${index}`;
        const isOpen = open === index;

        return (
          <div key={item.q}>
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-fg-100 transition-colors duration-180 hover:bg-ink-700/40"
              >
                <span>{item.q}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className={`h-4 w-4 shrink-0 text-fg-400 transition-transform duration-180 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5"
            >
              <p className="max-w-prose text-[15px] leading-relaxed text-fg-400">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
