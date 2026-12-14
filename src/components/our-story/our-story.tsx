"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Add8Provider } from "../add8-state";
import { CloudEdge } from "../cloud-edge";
import {
  BackToTop,
  Backdrop,
  CartDrawer,
  CheckoutModal,
  InfoDialog,
  MobileMenu,
  QuickShop,
  Toast,
} from "../panels";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import {
  COUNCIL,
  FOUNDER_CREDENTIALS,
  FOUNDER_EXPERIENCE,
  type CouncilMember,
} from "./story-data";

const sectionInner = "mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-12";

export function OurStoryPage(): ReactNode {
  return (
    <Add8Provider>
      <SiteHeader />
      <main id="main" className="[font-synthesis:none]">
        <StoryHero />
        <FounderSection />
        <CouncilSection />
        <NameSection />
        <PromiseSection />
      </main>
      <SiteFooter />
      <Backdrop />
      <MobileMenu />
      <QuickShop />
      <CartDrawer />
      <InfoDialog />
      <CheckoutModal />
      <BackToTop />
      <Toast />
    </Add8Provider>
  );
}

function StoryHero(): ReactNode {
  return (
    <section
      aria-labelledby="story-title"
      className="pillars-band relative -mt-[78px] overflow-x-clip bg-brand-blue pt-[110px] text-brand-cream lg:-mt-[82px] lg:pt-[124px]"
    >
      <div
        className={`${sectionInner} grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end`}
      >
        <div className="md:pb-16">
          <h1
            id="story-title"
            className="font-arco text-[clamp(2.25rem,5vw,3.75rem)] text-brand-cream [text-wrap:balance]"
          >
            Our story
          </h1>
          <p className="mt-4 max-w-[34ch] text-[22px] leading-[1.3] text-brand-paper sm:text-[24px]">
            Adding goodness to growing years: superfoods as a daily ritual kids
            enjoy, and parents can trust.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-[260px] overflow-hidden rounded-b-full md:max-w-[380px]">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-brand-custard"
          />
          <img
            src="/assets/founder-dr-monisha-cutout.png"
            alt="Dr Monisha Bakthavatsalam, founder of ADD8 Nutraceuticals"
            width={520}
            height={601}
            className="relative block h-auto w-full translate-y-[7%]"
          />
        </div>
      </div>
      <CloudEdge className="block h-[28px] w-full md:h-[48px] -mb-px" />
    </section>
  );
}

function FounderSection(): ReactNode {
  return (
    <section
      aria-labelledby="founder-heading"
      className="bg-brand-paper py-14 text-brand-blue lg:py-20"
    >
      <div className={sectionInner}>
        <h2
          id="founder-heading"
          className="font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] [text-wrap:balance]"
        >
          Dr Monisha Bakthavatsalam
        </h2>
        <p className="mt-1 text-[19px] leading-none text-brand-brown">
          Founder, ADD8 Nutraceuticals
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <p className="max-w-[60ch] text-[19px] leading-[1.35] text-brand-brown">
              A doctor with a postgraduate qualification in food science, Dr
              Monisha brings clinical understanding, research discipline and
              formulation experience to children&apos;s nutrition. Her goal is
              simple: make superfoods a daily ritual kids enjoy.
            </p>

            <dl className="mt-8 grid">
              {FOUNDER_CREDENTIALS.map((credential) => (
                <div
                  key={credential.area}
                  className="border-t border-brand-line py-4 sm:grid sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="font-arco text-[15px] leading-[1.3] text-brand-blue">
                    {credential.area}
                  </dt>
                  <dd className="mt-1.5 text-[18px] leading-[1.3] text-brand-brown sm:mt-0">
                    {credential.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 font-arco text-[20px] leading-none">
              Experience behind the brand
            </h3>
            <ul className="mt-4 grid gap-3">
              {FOUNDER_EXPERIENCE.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-[18px] leading-[1.35] text-brand-brown"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[9px] size-2 shrink-0 rounded-full bg-brand-green"
                  />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <figure className="self-start rounded-[28px] bg-brand-custard px-7 py-8 lg:mt-1">
            <blockquote className="text-[24px] leading-[1.3] text-brand-blue [text-wrap:pretty] sm:text-[24px]">
              &ldquo;Every child is a world of possibilities. add8 is my way of
              adding goodness to every child&apos;s life, with nutrition they
              enjoy and parents can trust.&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-[17px] leading-none text-brand-brown">
              Dr Monisha Bakthavatsalam
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function CouncilSection(): ReactNode {
  return (
    <section
      id="council"
      aria-labelledby="council-heading"
      className="scroll-mt-20 bg-brand-blue text-brand-cream"
    >
      <CloudEdge flip className="block h-[28px] w-full md:h-[48px] -mt-px" />
      <div className={`${sectionInner} py-12 lg:py-16`}>
        <h2
          id="council-heading"
          className="font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] text-brand-custard [text-wrap:balance]"
        >
          Our Governing Council
        </h2>
        <p className="mt-4 max-w-[62ch] text-[19px] leading-[1.35] text-brand-paper">
          Pioneers in paediatrics, pharmacology, nutrition, pharma strategy,
          brand building and governance, united by more than 130 years of
          combined experience. They scrutinise every formula, challenge every
          claim and safeguard every promise add8 makes, to your child and to
          every child our cause reaches.
        </p>

        <ul className="mt-10 grid gap-x-14 sm:grid-cols-2">
          {COUNCIL.map((member) => (
            <CouncilEntry key={member.name} member={member} />
          ))}
        </ul>

        <p className="mt-10 border-t border-brand-custard/30 pt-8 font-arco text-[clamp(1.25rem,2.4vw,1.75rem)] text-brand-custard [text-wrap:balance]">
          This is not an advisory board. This is a covenant.
        </p>
      </div>
      <CloudEdge className="block h-[28px] w-full md:h-[48px] -mb-px" />
    </section>
  );
}

function CouncilEntry({ member }: { member: CouncilMember }): ReactNode {
  return (
    <li className="flex gap-5 border-t border-brand-cream/20 py-7">
      {member.photo ? (
        <img
          src={member.photo}
          alt=""
          width={72}
          height={72}
          className="size-[72px] shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="grid size-[72px] shrink-0 place-items-center rounded-full bg-brand-custard font-arco text-[22px] leading-none text-brand-blue"
        >
          {member.initials}
        </span>
      )}
      <div className="min-w-0">
        <h3 className="font-arco text-[20px] leading-[1.05] text-brand-cream">
          {member.name}
        </h3>
        <p className="mt-1.5 text-[18px] leading-[1.2] text-brand-green">
          {member.role}
        </p>
        <p className="mt-3 text-[17px] leading-[1.4] text-brand-paper">
          {member.bio}
        </p>
      </div>
    </li>
  );
}

function NameSection(): ReactNode {
  return (
    <section
      aria-labelledby="name-heading"
      className="bg-brand-paper py-14 text-brand-blue lg:py-20"
    >
      <div className={sectionInner}>
        <h2
          id="name-heading"
          className="font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] [text-wrap:balance]"
        >
          Our name tells our story
        </h2>
        <p className="mt-4 max-w-[62ch] text-[19px] leading-[1.35] text-brand-brown">
          Every child is born with endless possibilities. But growing up needs
          more than food: the right balance of nutrition, care, energy, immunity
          support and healthy habits. That is where add8 comes in.
        </p>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-14">
          <NamePart glyph="add" title="Adding goodness">
            Our commitment to add something positive to a child&apos;s everyday
            life: nourishment, strength, confidence and care.
          </NamePart>
          <NamePart glyph="8" title="Balance and continuity">
            Two linked loops for body and mind. Turned sideways, 8 becomes{" "}
            <InfinityMark />: the infinite potential of every child.
          </NamePart>
        </div>

        <div className="mt-12 border-t border-brand-line pt-8">
          <h3 className="font-arco text-[20px] leading-none">
            The two dots: body and mind
          </h3>
          <p className="mt-3 max-w-[62ch] text-[18px] leading-[1.35] text-brand-brown">
            Inspired by the diaeresis of German and Spanish typography, the two
            dots above our 8 are our signature. They stand for the harmony of
            body and mind, the two essential dimensions of a healthy childhood.
          </p>
        </div>
      </div>
    </section>
  );
}

function NamePart({
  glyph,
  title,
  children,
}: {
  glyph: string;
  title: string;
  children: ReactNode;
}): ReactNode {
  return (
    <div>
      <p
        aria-hidden="true"
        className="font-arco text-[88px] leading-[0.9] text-brand-green sm:text-[112px]"
      >
        {glyph}
      </p>
      <h3 className="mt-4 font-arco text-[20px] leading-none">{title}</h3>
      <p className="mt-2 max-w-[40ch] text-[18px] leading-[1.35] text-brand-brown">
        {children}
      </p>
    </div>
  );
}

/** Drawn ∞: neither brand font has the glyph, so the text fallback would break the type. */
function InfinityMark(): ReactNode {
  return (
    <svg
      role="img"
      aria-label="infinity"
      viewBox="0 0 32 16"
      className="inline-block h-[0.6em] w-[1.2em] align-[-0.02em] text-brand-blue"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M16 8C13 3 10 2 7.5 2a6 6 0 0 0 0 12C10 14 13 13 16 8s6-6 8.5-6a6 6 0 0 1 0 12C22 14 19 13 16 8Z" />
    </svg>
  );
}

function PromiseSection(): ReactNode {
  return (
    <section aria-labelledby="promise-heading" className="bg-brand-paper pb-16 lg:pb-24">
      <div className={sectionInner}>
        <div className="flex flex-col gap-6 rounded-[28px] bg-brand-custard px-7 py-9 text-brand-blue sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <h2
              id="promise-heading"
              className="font-arco text-[clamp(1.5rem,2.6vw,2rem)] leading-none"
            >
              Our clean-label promise
            </h2>
            <p className="mt-3 text-[19px] leading-[1.3]">
              Zero refined sugar. Zero preservatives. Made for children aged
              3–12.
            </p>
          </div>
          <Link
            href="/#products"
            className="btn-arrow inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-green px-8 text-[19px] text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-custard"
          >
            <span>Shop add8</span>
            <svg
              className="size-4"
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
    </section>
  );
}
