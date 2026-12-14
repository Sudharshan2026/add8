import Link from "next/link";
import { CloudEdge } from "../cloud-edge";

const FOUNDER_CREDENTIALS = [
  "Bachelor of Dental Surgery",
  "PG Diploma, Food Science & Technology",
  "ICMR-funded nutrition research",
] as const;

/* "Triptych" (founder layout lab, option 3): the founder on the left, her portrait in the middle,
   the Governing Council on the right. Phones stack portrait, founder, council; tablets put the
   portrait on its own row above the two columns. */
export function Founder() {
  return (
    <section
      id="our-story"
      aria-labelledby="founder-title"
      className="bg-brand-blue text-brand-cream scroll-mt-20 overflow-x-clip [font-synthesis:none]"
    >
      <CloudEdge flip className="block h-[28px] w-full md:h-[48px] -mt-px" />
      <div className="max-w-[1360px] mx-auto px-5 py-10 sm:px-6 lg:px-12 lg:py-14">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div className="reveal relative mx-auto w-full max-w-[250px] overflow-hidden rounded-b-full md:col-span-2 md:max-w-[300px] lg:order-2 lg:col-span-1 lg:max-w-[340px]">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-brand-custard"
            />
            <img
              src="/assets/founder-dr-monisha-cutout.png"
              alt="Dr Monisha Bakthavatsalam, founder of ADD8 Nutraceuticals"
              width={520}
              height={601}
              loading="lazy"
              decoding="async"
              className="relative block h-auto w-full translate-y-[7%]"
            />
          </div>

          <div className="reveal min-w-0 lg:order-1">
            <p className="text-[19px] leading-none text-brand-green">
              Meet our founder
            </p>
            <h2
              id="founder-title"
              className="mt-2 font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] text-brand-custard [text-wrap:balance]"
            >
              Dr Monisha Bakthavatsalam
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {FOUNDER_CREDENTIALS.map((credential) => (
                <li
                  key={credential}
                  className="rounded-full border border-brand-custard/40 px-3 py-[7px] text-[15px] leading-none"
                >
                  {credential}
                </li>
              ))}
            </ul>

            <blockquote className="mt-6 text-[24px] leading-[1.2] sm:text-[26px] [text-wrap:pretty]">
              &ldquo;Every child is a world of possibilities. add8 is my way of
              adding goodness to every child&apos;s life, with nutrition they
              enjoy and parents can trust.&rdquo;
            </blockquote>

            <Link
              id="open-story-btn"
              href="/our-story"
              className="btn-arrow press mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-green px-7 text-[19px] text-brand-blue transition-colors hover:bg-brand-custard"
            >
              <span>Read our story</span>
              <svg
                className="w-4 h-4"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </Link>
          </div>

          <div className="reveal min-w-0 border-t border-brand-custard/30 pt-8 md:border-t-0 md:pt-0 lg:order-3">
            <p>
              <span className="block font-arco text-[72px] leading-[0.85] text-brand-milk">
                130+
              </span>
              <span className="mt-3 block max-w-[34ch] text-[18px] leading-[1.3] lg:text-[20px]">
                years of combined experience across paediatrics, pharmacology,
                nutrition, pharma strategy, brand building and governance.
              </span>
            </p>
            <h3 className="mt-5 font-arco text-[24px] leading-none text-brand-cream [text-wrap:balance]">
              This is not an advisory board. This is a covenant.
            </h3>
            <p className="mt-3 max-w-[58ch] text-[18px] leading-[1.3] lg:text-[20px]">
              Our{" "}
              <span className="text-brand-custard">Governing Council</span>{" "}
              scrutinises every formula, challenges every claim and safeguards
              every promise add8 makes, to your child and to every child our
              cause reaches.
            </p>
            <Link
              id="open-council-btn"
              href="/our-story#council"
              className="btn-arrow press mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-custard/60 px-7 text-[19px] text-brand-cream transition-colors hover:border-brand-custard hover:bg-brand-custard hover:text-brand-blue"
            >
              <span>Meet the Governing Council</span>
              <svg
                className="w-4 h-4"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <CloudEdge className="block h-[28px] w-full md:h-[48px] -mb-px" />
    </section>
  );
}
