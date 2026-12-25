import Link from "next/link";
import { footer } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-ink-700">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-[17px] font-bold tracking-tight text-fg-100">
              SynaPhoto
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-400">
              {footer.descriptor}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-fg-400">
              {footer.privacyLine}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-1 text-sm">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-fg-200 transition-colors duration-180 hover:text-fg-100 md:min-h-0 md:py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="flex min-h-11 items-center text-fg-400 md:min-h-0 md:py-1">
                {footer.statusLabel}: {footer.statusValue}
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-ink-700 pt-6 text-xs text-fg-400">
          {footer.legal}
        </p>
      </div>
    </footer>
  );
}
