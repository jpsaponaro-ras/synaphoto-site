/**
 * Outbound link to the LaunchList-hosted waitlist page. The form lives on
 * LaunchList's own domain so this site loads no third-party script, sets no
 * cookie and writes no browser storage.
 */
export default function WaitlistLink({
  href,
  cta,
  note,
}: {
  href: string;
  cta: string;
  note: string;
}) {
  return (
    <div className="mt-3 rounded-thumb border border-ink-700 bg-ink-950 p-4">
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center rounded-button bg-blue-700 px-5 text-sm font-semibold text-fg-100 transition-colors duration-180 hover:bg-blue-700/90"
      >
        {cta}
      </a>
      <p className="mt-3 text-sm text-fg-400">{note}</p>
    </div>
  );
}
