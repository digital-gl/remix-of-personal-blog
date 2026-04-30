import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";
import { ComparisonBoxes } from "./ComparisonBoxes";

const CHECKOUT_URL = "https://pay.hotmart.com/G104619066X?off=c7hkwf9e&checkoutMode=10";

const PixelReveal = ({ isVisible }: { isVisible: boolean }) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setRevealed(true), 2500);
    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <div
      className="rounded-2xl overflow-hidden border border-border/30 bg-card relative"
      style={{
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? "cinematic-rotate-in 1.5s ease-out 1s forwards" : "none",
        animationFillMode: "both",
        minHeight: "200px",
      }}
    >
      <div
        className="p-6 md:p-8 flex flex-col items-center justify-center gap-4 transition-all duration-[1500ms]"
        style={{
          filter: revealed ? "blur(0)" : "blur(4px) brightness(1.2)",
          transform: revealed ? "scale(1)" : "scale(1.8)",
        }}
      >
        {revealed ? (
          <>
            <div className="w-full space-y-2">
              {["Avatar", "Embudo", "Objeciones", "Contenido", "Audiencia", "Técnico", "Finanzas"].map((part, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg bg-background/50 border border-border/20"
                  style={{
                    opacity: 0,
                    animation: `cinematic-left 0.6s ease-out ${i * 0.12}s forwards`,
                    animationFillMode: "both",
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-grotesk text-foreground/80">{part}</span>
                  <div className="ml-auto flex gap-1">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <div
                        key={j}
                        className="w-1.5 h-4 rounded-sm"
                        style={{
                          background: j < 3 + (i % 4) ? "hsl(72, 100%, 50%)" : "hsl(0, 0%, 15%)",
                          opacity: 0.6 + j * 0.06,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-primary/60 font-mono text-xs mt-2">
              ✓ Sistema completo visible
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <svg viewBox="0 0 60 120" className="w-12 h-24" fill="none">
              <rect x="22" y="10" width="16" height="80" rx="8" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 84%, 60%)" strokeWidth="1.5" />
              <rect x="25" y="50" width="10" height="40" rx="5" fill="hsl(0, 84%, 60%)" opacity="0.8">
                <animate attributeName="height" values="40;30;40" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="y" values="50;60;50" dur="1.5s" repeatCount="indefinite" />
              </rect>
              <circle cx="30" cy="100" r="12" fill="hsl(0, 84%, 60%)" opacity="0.6">
                <animate attributeName="opacity" values="0.6;0.9;0.6" dur="2s" repeatCount="indefinite" />
              </circle>
              <path d="M28 35 L32 40 L27 48 L33 55" stroke="hsl(0, 0%, 40%)" strokeWidth="1" opacity="0.6" />
            </svg>
            <p className="text-muted-foreground font-mono text-xs animate-pulse">
              Ampliando vista...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const SectionProblema = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  const lines = [
    "Miras el ROAS. Miras el CPA.",
    "Eso es una fotografía. Estática. Falsa.",
    "Tu negocio es un sistema en movimiento.",
    "Si tu avatar falla. Si tu embudo filtra.",
    "La fotografía se ve bien. El banco está vacío.",
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <h2
              className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-3xl md:text-4xl"
              style={{
                opacity: isVisible ? 1 : 0,
                animation: isVisible ? "cinematic-blur-in 1.5s ease-out forwards" : "none",
              }}
            >
              EL SÍNDROME DE LA FOTOGRAFÍA.
            </h2>

            <div className="space-y-3">
              {lines.map((line, i) => (
                <p
                  key={i}
                  className={`font-grotesk text-base md:text-lg leading-relaxed ${
                    i === 4 ? "text-foreground font-semibold" : "text-foreground/80"
                  }`}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    animation: isVisible
                      ? `cinematic-left 0.8s ease-out ${0.5 + i * 0.3}s forwards`
                      : "none",
                    animationFillMode: "both",
                  }}
                >
                  {line}
                </p>
              ))}
            </div>

            <div
              style={{
                opacity: isVisible ? 1 : 0,
                animation: isVisible ? "cinematic-up 1s ease-out 2.5s forwards" : "none",
                animationFillMode: "both",
              }}
            >
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-grotesk font-bold text-sm md:text-base px-6 py-3 rounded-lg 
                  border-2 border-primary text-primary transition-all duration-300 hover:scale-105 
                  hover:bg-primary/10 cursor-pointer"
              >
                VER LA PELÍCULA COMPLETA
              </a>
            </div>
          </div>

          {/* Right: Visual */}
          <PixelReveal isVisible={isVisible} />
        </div>
        <ComparisonBoxes />
      </div>
    </section>
  );
};

export default SectionProblema;
