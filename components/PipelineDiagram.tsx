import { pipeline } from "@/content/site";

export default function PipelineDiagram() {
  return (
    <ol
      aria-label="How a photo is sealed"
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
    >
      {pipeline.steps.map((step, index) => (
        <li
          key={step.title}
          className="rounded-card border border-ink-700 bg-ink-800 p-4"
        >
          <span
            aria-hidden="true"
            className="num inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-300/40 text-xs font-bold text-sky-300"
          >
            {index + 1}
          </span>
          <p className="mt-3 text-sm font-semibold leading-snug text-fg-100">
            {step.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-fg-400">
            {step.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}
