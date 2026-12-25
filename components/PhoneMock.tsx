import type { ReactNode } from "react";

export default function PhoneMock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <figure aria-label={label} className="mx-auto w-full max-w-[280px]">
      <div className="rounded-[2rem] border border-ink-700 bg-ink-900 p-2.5">
        <div className="rounded-[1.6rem] border border-ink-800 bg-ink-950 p-3">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-1 w-10 rounded-full bg-ink-700"
          />
          {children}
        </div>
      </div>
    </figure>
  );
}
