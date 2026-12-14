import type { ReactNode } from "react";
import Link from "next/link";

const QUICK_LINKS = [
  { href: "/#products", label: "Shop the drink mix" },
  { href: "/our-story", label: "Our story" },
  { href: "/#ingredients", label: "Ingredients" },
  { href: "/#faqs", label: "FAQs" },
] as const;

export const primaryActionClass =
  "inline-flex min-h-14 items-center justify-center rounded-full bg-brand-green px-8 text-[19px] text-brand-blue transition-colors hover:bg-brand-custard";

export const secondaryActionClass =
  "inline-flex min-h-14 items-center justify-center rounded-full border border-brand-paper/40 px-8 text-[19px] text-brand-paper transition-colors hover:border-brand-custard hover:text-brand-custard";

/* Shared shell for the 404 and error pages: one Craving Blue block, the way out, then the main sections. */
export function StatusPage({
  code,
  title,
  body,
  actions,
}: {
  code: string;
  title: string;
  body: string;
  actions: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-brand-paper px-4 py-5 text-brand-blue [font-synthesis:none] sm:px-6">
      <header className="mx-auto w-full max-w-[1120px]">
        <Link href="/" aria-label="add8 home" className="inline-block">
          <img
            src="/assets/add8-logo.svg?v=2"
            alt="add8"
            width={112}
            height={42}
            className="block h-9 w-auto"
          />
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center py-8">
        <section
          aria-labelledby="status-title"
          className="pillars-band rounded-[36px] bg-brand-blue px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <p
            aria-hidden="true"
            className="font-arco text-[88px] leading-none text-brand-custard sm:text-[136px]"
          >
            {code}
          </p>
          <h1
            id="status-title"
            className="mx-auto mt-5 max-w-[16ch] font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] uppercase leading-none text-brand-cream [text-wrap:balance]"
          >
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-[34ch] text-[19px] leading-[1.25] text-brand-paper">
            {body}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            {actions}
          </div>
        </section>

        <nav aria-label="Popular pages" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-[19px] underline decoration-brand-line underline-offset-4 transition-colors hover:text-brand-green hover:decoration-current"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}
