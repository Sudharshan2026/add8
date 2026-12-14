import { Add8Provider } from "../components/add8-state";
import { Hero } from "../components/hero/hero";
import { Essentials } from "../components/essentials/essentials";
import { Founder } from "../components/founder/founder";
import { ShopBanner } from "../components/interactive-sections";
import {
  BackToTop,
  Backdrop,
  CartDrawer,
  CheckoutModal,
  InfoDialog,
  MobileMenu,
  QuickShop,
  Toast,
} from "../components/panels";
import { DailyRitual, FaqSection } from "../components/sections";
// import { Pillars } from "../components/sections"; // see the note on <Pillars /> below
import {
  CategoriesSection,
  ProductsSection,
  ScoopScience,
} from "../components/showcase-sections";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

export default function HomePage() {
  return (
    <Add8Provider>
      <SiteHeader />
      <main>
        <Hero />
        <CategoriesSection />
        <ProductsSection />
        {/*
          "Promises you can count on" (Pillars, #why-add8) is temporarily removed:
          its content is repetitive and overlaps with other sections (the hero's
          "left out" chips, 7 Essentials and Scoop Science). The component is kept
          in sections.tsx for possible reuse; restore this line and its import to
          bring it back, and point the "Learn" links at #why-add8 again.
        */}
        {/* <Pillars /> */}
        <Essentials />
        <ScoopScience />
        <Founder />
        <DailyRitual />
        <FaqSection />
        <ShopBanner />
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
