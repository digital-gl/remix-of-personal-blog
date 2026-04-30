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
      <div className="max-w-7xl mx-auto px-4 py-4 pb-6 flex items-center justify-center">
        <CTAButton className="text-[10px] px-4 py-3 md:text-base md:px-10 md:py-4 whitespace-nowrap h-auto text-center flex flex-row items-center justify-center gap-1">
          QUIERO APLICAR LA MÁSCARA DE <span className="line-through opacity-70">97€</span> POR 27€
        </CTAButton>
      </div>
    </div>
  );
};

export default StickyBottomCTA;
