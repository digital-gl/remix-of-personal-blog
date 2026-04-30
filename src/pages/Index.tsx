import { lazy, Suspense } from "react";
import MarqueeBanner from "@/components/MarqueeBanner";
import HeroSection from "@/components/HeroSection";
import SectionDivider from "@/components/SectionDivider";
import StickyBottomCTA from "@/components/StickyBottomCTA";

// Lazy-load below-the-fold sections to reduce initial JS bundle
const SectionSolucion = lazy(() => import("@/components/SectionSolucion"));
const SectionProblema = lazy(() => import("@/components/SectionProblema"));
const SectionAgitacion = lazy(() => import("@/components/SectionAgitacion"));
const SectionOferta = lazy(() => import("@/components/SectionOferta"));
const SectionCheckout = lazy(() => import("@/components/SectionCheckout"));
const SectionGarantia = lazy(() => import("@/components/SectionGarantia"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <StickyBottomCTA />
      <MarqueeBanner />
      <HeroSection />
      <Suspense fallback={null}>
        <SectionDivider />
        <SectionSolucion />
        <SectionDivider />
        <SectionProblema />
        <SectionDivider />
        {/* SectionAgitacion will be partially hidden, but it contains components we need to move */}
        <SectionAgitacion />
        <SectionDivider />
        <SectionOferta />
        <SectionDivider />
        <SectionCheckout />
        <SectionDivider />
        <SectionGarantia />
        <SectionDivider />
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
