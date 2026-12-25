import type { Status } from "@/content/site";

/**
 * Status pill for feature cards. Colours follow the app's semantic palette:
 * ok-400 for shipped, warn-400 for in progress, and the muted grey for planned.
 * The Planned label text uses --text-400 so it passes WCAG AA at 12px on dark;
 * the --text-500 dot carries the muted grey.
 */
const pillStyles: Record<Status, string> = {
  "In the app": "border-ok-400/40 text-ok-400",
  "In progress": "border-warn-400/40 text-warn-400",
  Planned: "border-fg-500/60 text-fg-400",
};

export default function Pill({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-semibold leading-5 ${pillStyles[status]}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Planned" ? "bg-fg-500" : "bg-current"
        }`}
      />
      {status}
    </span>
  );
}
