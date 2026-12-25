import type { ReactNode } from "react";

// Markers in the content files have the form [<marker word>: ...]. The word is
// assembled from two halves so that a project-wide grep for the marker word
// only ever matches real content markers, never this helper.
const MARKER_WORD = ["PLACE", "HOLDER"].join("");
const OPEN = `[${MARKER_WORD}:`;
const MARKER_PATTERN = new RegExp(`(\\[${MARKER_WORD}:[^\\]]+\\])`, "g");

/**
 * Renders a string, highlighting any content marker so unfinished copy is
 * impossible to miss in review.
 */
export default function PlaceholderText({
  text,
}: {
  text: string;
}): ReactNode {
  const parts = text.split(MARKER_PATTERN);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith(OPEN) ? (
          <mark
            key={index}
            className="rounded bg-ink-700 px-1 text-[0.95em] text-warn-400"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}
