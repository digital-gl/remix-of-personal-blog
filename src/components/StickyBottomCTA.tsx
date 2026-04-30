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
        <CTAButton className="text-sm px-6 py-3 md:text-base md:px-10 md:py-4 whitespace-normal h-auto text-center flex flex-row items-center justify-center gap-2">
          QUIERO APLICAR LA MÁSCARA AGORA <span className="flex items-center gap-1.5 ml-1">
            <span className="text-[10px] md:text-xs opacity-70 line-through">97€</span>
            <span className="font-bold">27€</span>
          </span>
        </CTAButton>
      </div>
    </div>
  );
};

export default StickyBottomCTA;
