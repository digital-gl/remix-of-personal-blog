import { useState, useEffect } from "react";
import CTAButton from "./CTAButton";

const StickyBottomCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 pb-6 flex items-center justify-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground line-through text-sm md:text-base font-grotesk">97€</span>
          <CTAButton className="text-sm px-6 py-3 md:text-base md:px-10 md:py-4">
            Auditar mi sistema (27€)
          </CTAButton>
        </div>
      </div>
    </div>
  );
};

export default StickyBottomCTA;
