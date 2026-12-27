import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { meta } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: {
    default: meta.title,
    template: `%s — ${meta.siteName}`,
  },
  description: meta.description,
  applicationName: meta.siteName,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-48.png", type: "image/png", sizes: "48x48" },
    ],
    apple: "/brand/synaphoto-icon-1024.png",
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: meta.siteName,
    url: meta.url,
    title: meta.title,
    description: meta.description,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: meta.ogAlt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en-US">
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-ink-800 focus:px-4 focus:py-2 focus:text-sm focus:text-fg-100"
        >
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
