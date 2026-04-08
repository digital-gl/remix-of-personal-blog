import MarqueeBanner from "@/components/MarqueeBanner";
import HeroSection from "@/components/HeroSection";
import SectionAgitacion from "@/components/SectionAgitacion";
import SectionProblema from "@/components/SectionProblema";
import SectionSolucion from "@/components/SectionSolucion";
import SectionOferta from "@/components/SectionOferta";
import SectionCheckout from "@/components/SectionCheckout";
import SectionGarantia from "@/components/SectionGarantia";
import SectionDivider from "@/components/SectionDivider";
import StickyBottomCTA from "@/components/StickyBottomCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <StickyBottomCTA />
      <MarqueeBanner />
      <HeroSection />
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
    </div>
  );
};

export default Index;
