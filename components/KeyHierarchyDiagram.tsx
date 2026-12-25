import { keyHierarchy } from "@/content/site";

export default function KeyHierarchyDiagram() {
  return (
    <figure className="rounded-card border border-ink-700 bg-ink-800 p-5 md:p-8">
      <div className="rounded-card border border-sky-300/40 bg-ink-950 p-4 md:p-5">
        <p className="section-label">Root of trust</p>
        <p className="mt-1 text-[15px] font-semibold text-fg-100">
          {keyHierarchy.rootTitle}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-fg-400">
          {keyHierarchy.rootDetail}
        </p>
      </div>

      <div className="border-l border-ink-700 py-1 pl-4 md:pl-6">
        <ul
          aria-label="Wrapped copies and derived keys"
          className="grid gap-3 md:grid-cols-2"
        >
          {keyHierarchy.branches.map((branch) => (
            <li
              key={branch.title}
              className="rounded-thumb border border-ink-700 bg-ink-900 p-4"
            >
              <p className="text-sm font-semibold text-fg-100">{branch.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-fg-400">
                {branch.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-card border border-ink-700 bg-ink-950 p-4 md:p-5">
        <p className="text-[15px] font-semibold text-fg-100">
          {keyHierarchy.collectionTitle}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-fg-400">
          {keyHierarchy.collectionDetail}
        </p>
      </div>

      <figcaption className="mt-5 max-w-prose text-sm leading-relaxed text-fg-400">
        {keyHierarchy.caption}
      </figcaption>
    </figure>
  );
}
