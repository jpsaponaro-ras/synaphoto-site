import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-24 md:py-32">
      <p className="kicker">404</p>
      <h1 className="mt-4 text-[32px] leading-[1.12] tracking-tight md:text-[44px]">
        This page is not in the library.
      </h1>
      <p className="mt-4 max-w-prose text-[17px] leading-relaxed text-fg-400">
        Nothing shows this page yet. Head back to the start, or read how the
        security model works.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-button bg-blue-700 px-5 text-[15px] font-semibold text-fg-100 transition-colors duration-180 hover:bg-blue-700/90"
        >
          Back to home
        </Link>
        <Link
          href="/support/"
          className="inline-flex min-h-11 items-center justify-center rounded-button border border-ink-700 px-5 text-[15px] font-semibold text-fg-200 transition-colors duration-180 hover:border-sky-300/60 hover:text-fg-100"
        >
          Support
        </Link>
      </div>
    </main>
  );
}
