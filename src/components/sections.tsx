import type { CSSProperties } from "react";
import { FREE_SHIPPING_THRESHOLD } from "./product-data";
import { RitualStage } from "./ritual-stage/ritual-stage";
import type { RitualStep } from "./ritual-stage/ritual-stage";

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index }) as CSSProperties;

type Proof = {
  figure: string;
  name: string;
  copy: string;
};

const proofs: readonly Proof[] = [
  {
    figure: "0",
    name: "Refined sugar",
    copy: "Sweetness from natural sources and fruit, never white sugar.",
  },
  {
    figure: "0",
    name: "Preservatives",
    copy: "Dry, single-serve sachets keep every glass clean-label.",
  },
  {
    figure: "7",
    name: "Essentials",
    copy: "Everyday goodness for body and mind, in one glass of milk.",
  },
  {
    figure: "1",
    name: "Sachet a day",
    copy: "One sachet is one day. No scoops, no measuring, no guessing.",
  },
];

/* "Promises you can count on" band. Temporarily removed from the homepage (commented
   out in src/app/page.tsx) because its content is repetitive and overlaps with other
   sections. Kept here for possible reuse. */
export function Pillars() {
  return (
    <section
      id="why-add8"
      aria-labelledby="pillars-title"
      className="pillars-band bg-brand-blue text-brand-cream scroll-mt-20 overflow-x-clip reveal"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-20">
        <header className="reveal-left grid gap-3 mb-2 lg:grid-cols-2 lg:items-end lg:gap-12 lg:mb-12">
          <h2
            id="pillars-title"
            className="font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] text-brand-custard"
          >
            Promises you
            <span className="block text-brand-green">can count on</span>
          </h2>
          <p className="text-[19px] lg:text-[22px] leading-[1.3] max-w-[46ch] lg:justify-self-end">
            The good stuff growing kids need in one daily glass, and none of
            what they don&apos;t.
          </p>
        </header>

        <ol className="stagger-group grid lg:grid-cols-4">
          {proofs.map((proof, index) => (
            <li
              key={proof.name}
              style={stagger(index)}
              className="stagger-item grid grid-cols-[84px_minmax(0,1fr)] gap-x-3 gap-y-1.5 py-[22px] border-t border-brand-custard/30 lg:grid-cols-1 lg:content-start lg:gap-3.5 lg:py-1 lg:px-7 lg:border-t-0 lg:border-l lg:first:border-l-0 lg:first:pl-0"
            >
              <span
                aria-hidden="true"
                className="font-arco row-span-2 text-[72px] leading-[0.85] text-brand-custard lg:row-span-1 lg:mb-2.5 lg:text-[clamp(96px,10vw,150px)]"
              >
                {proof.figure}
              </span>
              <h3 className="font-arco text-[22px] text-brand-green">
                <span className="sr-only">{proof.figure} </span>
                {proof.name}
              </h3>
              <p className="text-[18px] leading-[1.3]">{proof.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const ritualSteps: readonly RitualStep[] = [
  { title: "Tear a sachet", copy: "One sachet is one day's serve, already measured." },
  { title: "Stir into milk", copy: "Mix it into a glass of 150–200 ml milk." },
  { title: "Enjoy every day", copy: "Once a day." },
];

export function DailyRitual() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="ritual-title"
      className="py-10 lg:py-12 bg-brand-paper scroll-mt-20 overflow-x-clip reveal"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-12">
        <h2
          id="ritual-title"
          className="reveal-left font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] text-brand-blue"
        >
          How it works
          <span className="block text-brand-green">A simple daily ritual</span>
        </h2>

        <RitualStage steps={ritualSteps} />
      </div>
    </section>
  );
}

type Faq = {
  question: string;
  answer: string;
};

const faqs: readonly Faq[] = [
  {
    question: "Which ages is add8 for?",
    answer:
      "Children aged 3 to 12. There are two sachet sizes: 10 g for ages 3–7 and 15 g for ages 8–12, with nutrient levels matched to each age group.",
  },
  {
    question: "What's inside each sachet?",
    answer:
      "Four pillars of nutrition: Indian superfoods like moringa and amla, vegetarian DHA from algae, prebiotic fibre with three probiotic strains, and a broad spread of vitamins and minerals.",
  },
  {
    question: "Does it contain sugar?",
    answer:
      "No refined sugar. The sweetness comes from natural sources and fruit. There are no preservatives either.",
  },
  {
    question: "Is the DHA vegetarian?",
    answer:
      "Yes. It comes from algae, not fish, so it suits vegetarian homes and has no fishy taste.",
  },
  {
    question: "How do I serve it?",
    answer: "Stir one sachet into a glass of 150–200 ml milk, once a day.",
  },
  {
    question: "Why sachets instead of a jar?",
    answer:
      "One sachet is one day, so there's no measuring or guessing. Each serve stays sealed, which protects the probiotics and DHA from humidity.",
  },
  {
    question: "My child has an allergy or a medical condition. Can they have add8?",
    answer:
      "Please read the full label and check with your paediatrician before adding anything new to your child's diet.",
  },
  {
    question: "When is shipping free?",
    answer: `Shipping is free on orders above ₹${FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")}.`,
  },
];

const faqColumns = [faqs.slice(0, 4), faqs.slice(4)] as const;

export function FaqSection() {
  return (
    <section
      id="faqs"
      aria-labelledby="faq-title"
      className="py-14 lg:py-16 bg-brand-paper scroll-mt-20 overflow-x-clip reveal"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-12 grid gap-7 lg:grid-cols-2 lg:items-end lg:gap-x-6 lg:gap-y-7">
        <header className="reveal-left">
          <h2
            id="faq-title"
            className="font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] text-brand-blue"
          >
            FAQs
            <span className="block text-brand-green">Questions parents ask</span>
          </h2>
          <p className="mt-3 text-[19px] leading-[1.3] text-brand-brown lg:text-[22px]">
            Quick answers before you order.
          </p>
        </header>

        <div className="grid items-start gap-3 md:grid-cols-2 md:gap-x-6 lg:col-span-2 lg:row-start-2">
          {faqColumns.map((column, columnIndex) => (
            <div key={columnIndex} className="grid gap-3">
              {column.map((faq) => (
                <details
                  key={faq.question}
                  name="faq"
                  className="group rounded-[20px] bg-brand-cream px-5 transition-colors open:bg-brand-milk"
                >
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[20px] leading-[1.2] text-brand-blue lg:text-[22px] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-green text-brand-blue transition-transform duration-200 group-open:rotate-45 group-open:bg-brand-blue group-open:text-brand-custard"
                    >
                      <svg
                        className="size-4"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      >
                        <path d="M8 2.5v11M2.5 8h11" />
                      </svg>
                    </span>
                  </summary>
                  <p className="max-w-[62ch] pb-5 text-[18px] leading-[1.3] text-brand-brown">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>

        <p className="text-center text-[18px] leading-[1.3] text-brand-brown lg:col-start-2 lg:row-start-1 lg:justify-self-end lg:text-right">
          Still have a question? Write to{" "}
          <a
            href="mailto:care@add8nutrition.com"
            className="inline-block py-1 text-brand-blue underline decoration-brand-green decoration-2 underline-offset-4"
          >
            care@add8nutrition.com
          </a>
          <span className="block">Mon–Sat, 9am–6pm IST</span>
        </p>
      </div>
    </section>
  );
}
