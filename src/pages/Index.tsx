import { lazy, Suspense } from "react";
import MarqueeBanner from "@/components/MarqueeBanner";
import HeroSection from "@/components/HeroSection";
import SectionDivider from "@/components/SectionDivider";
import StickyBottomCTA from "@/components/StickyBottomCTA";

// Lazy-load below-the-fold sections to reduce initial JS bundle
const SectionAgitacion = lazy(() => import("@/components/SectionAgitacion"));
const SectionProblema = lazy(() => import("@/components/SectionProblema"));
const SectionSolucion = lazy(() => import("@/components/SectionSolucion"));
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
        <SectionAgitacion />
        <SectionDivider />
        <SectionProblema />
        <SectionDivider />
        <SectionSolucion />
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
