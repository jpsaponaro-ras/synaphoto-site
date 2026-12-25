import Script from "next/script";

/**
 * LaunchList waitlist embed. The external script mounts the form into the
 * data-launchlist-form element; it runs after hydration so the target element
 * is already in the document.
 */
export default function WaitlistEmbed({
  formId,
  scriptSrc,
}: {
  formId: string;
  scriptSrc: string;
}) {
  return (
    <div className="mt-3 rounded-thumb border border-ink-700 bg-ink-950 p-4">
      <div data-launchlist-form={formId} />
      <Script src={scriptSrc} strategy="afterInteractive" />
    </div>
  );
}