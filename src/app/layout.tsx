// fallow-ignore-file unresolved-import
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DevAgentation } from "../components/dev-agentation";
import "./fonts.css";

export const metadata: Metadata = {
  title: "add8 — Superfood Drink Mix for Growing Kids",
  description:
    "A tasty, everyday nutrition drink made with superfoods, essential nutrients and thoughtful care for growing kids.",
  openGraph: {
    type: "website",
    siteName: "add8",
    title: "add8 — Superfood Drink Mix for Growing Kids",
    description:
      "A tasty, everyday nutrition drink made with superfoods, essential nutrients and thoughtful care for growing kids.",
  },
  icons: {
    icon: [{ url: "/assets/add8-mark.svg?v=2", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const NO_SCRIPT_REVEAL = `
.reveal, .reveal .reveal-left, .reveal .reveal-right, .reveal .reveal-scale,
.reveal .stagger-item { opacity: 1; transform: none; }
.reveal .ess8-bead, .reveal .ess8-child { opacity: 1; scale: 1; }
.reveal .ess8-loop { stroke-dashoffset: 0; }
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const showAgentation =
    process.env.NODE_ENV === "development" &&
    process.env.AGENTATION_ENABLED === "true";

  return (
    <html lang="en">
      <body className="bg-[#FAF8F0] text-[#342C80] antialiased overflow-x-clip">
        {/* Preserve the reference CSS color precision through production builds. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/add8.css" precedence="default" />
        {/* Scroll reveals start hidden and need JS to show; without it, show everything in place. */}
        <noscript>
          <style>{NO_SCRIPT_REVEAL}</style>
        </noscript>
        {children}
        {showAgentation && <DevAgentation />}
      </body>
    </html>
  );
}
