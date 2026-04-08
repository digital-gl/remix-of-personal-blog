import { Camera } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";

const CHECKOUT_URL = "https://pay.hotmart.com/G104619066X?off=c7hkwf9e&checkoutMode=10";

const narrativeSteps = [
  "Lanzas una campaña. El CPL es bajo. El ROAS es hermoso.",
  "Tu ego sube. Sientes que encontraste el \"anuncio ganador\".",
  "Haces lo que parece lógico: aumentas el presupuesto un 30% o 50%.",
  "En cuestión de días... todo se desmorona. El costo de adquisición se dispara.",
  "Y terminas culpando a la plataforma.",
];

const SectionAgitacion = () => {
  const { ref, isVisible } = useScrollReveal(0.05);
  const { ref: midRef, isVisible: midVisible } = useScrollReveal(0.1);
  const { ref: bottomRef, isVisible: bottomVisible } = useScrollReveal(0.1);
  const [revealedCards, setRevealedCards] = useState<number[]>([]);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const totalSteps = narrativeSteps.length;
    const startDelay = 800;
    const stepInterval = 900;
  const timeouts: ReturnType<typeof setTimeout>[] = [];

    timeouts.push(setTimeout(() => setRevealedCards([0]), startDelay));

    for (let i = 1; i < totalSteps; i++) {
      timeouts.push(setTimeout(() => setLineProgress(i / (totalSteps - 1)), startDelay + i * stepInterval - 300));
      timeouts.push(setTimeout(() => setRevealedCards((prev) => [...prev, i]), startDelay + i * stepInterval));
    }

    return () => timeouts.forEach(clearTimeout);
  }, [isVisible]);

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Title */}
        <div
          className="rounded-2xl p-8 md:p-10 text-center"
          style={{
            background: "#111111",
            border: "1px solid #c8ff00",
            boxShadow: "0 0 20px rgba(200,255,0,0.15)",
            animation: isVisible ? "neon-border-pulse 2s ease-in-out infinite, cinematic-blur-in 1.5s ease-out forwards" : "none",
            opacity: isVisible ? 1 : 0,
          }}
        >
          <h2 className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-3xl md:text-4xl">
            No estás escalando. Estás amplificando un error oculto.
          </h2>
        </div>

        <p
          className="text-muted-foreground italic font-grotesk text-lg text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1s ease-out 0.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          La historia siempre es la misma:
        </p>

        {/* Flow cards */}
        <div className="relative max-w-2xl mx-auto">
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] rounded-full z-0"
            style={{
              height: `${lineProgress * 100}%`,
              background: "linear-gradient(180deg, #c8ff00 0%, #E8FF00 50%, #c8ff00 100%)",
              boxShadow: "0 0 8px rgba(200,255,0,0.6), 0 0 20px rgba(200,255,0,0.3)",
              transition: "height 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          <div className="space-y-0 relative z-10">
            {narrativeSteps.map((step, i) => {
              const isRevealed = revealedCards.includes(i);
              return (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className="w-full rounded-xl p-4 md:p-5"
                    style={{
                      background: "#111111",
                      border: isRevealed ? "1px solid rgba(200,255,0,0.35)" : "1px solid #222222",
                      boxShadow: isRevealed ? "0 0 15px rgba(200,255,0,0.12)" : "none",
                      opacity: isRevealed ? 1 : 0,
                      transform: isRevealed ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
                      transition: "all 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <p className="text-foreground/90 font-grotesk text-base md:text-lg leading-relaxed text-center">
                      {step}
                    </p>
                  </div>
                  {i < narrativeSteps.length - 1 && (
                    <div
                      className="w-3 h-3 rounded-full my-3 relative z-10"
                      style={{
                        background: isRevealed ? "#c8ff00" : "transparent",
                        boxShadow: isRevealed ? "0 0 10px rgba(200,255,0,0.6)" : "none",
                        transition: "all 0.5s ease-out 0.3s",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Conclusion */}
        <p
          ref={midRef}
          className="text-foreground font-grotesk font-bold text-xl md:text-2xl text-center leading-snug"
          style={{
            opacity: midVisible ? 1 : 0,
            animation: midVisible ? "cinematic-blur-in 1.2s ease-out 0.3s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          Pero el tráfico no se rompió. Tú rompiste el sistema.
        </p>

        {/* Lo que ves / Lo que no ves */}
        <div
          ref={bottomRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 relative"
          style={{
            opacity: bottomVisible ? 1 : 0,
            animation: bottomVisible ? "cinematic-rotate-in 1.5s ease-out 0.3s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center animate-pulse">
              <Camera className="w-5 h-5 text-primary" />
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-card border border-border/30 space-y-3">
            <p className="text-primary font-grotesk font-bold text-sm uppercase tracking-wider">LO QUE VES</p>
            <div className="space-y-2 font-mono text-sm text-foreground/90">
              <p>ROAS → <span className="text-green-400">4.8</span></p>
              <p>CPL → <span className="text-green-400">€2.1</span></p>
              <p>Ventas → <span className="text-green-400">47</span></p>
            </div>
          </div>

          <div className="flex md:hidden justify-center -my-2 relative z-10">
            <div className="w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center animate-pulse">
              <Camera className="w-4 h-4 text-primary" />
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-card border border-amber-500/30 space-y-3">
            <p className="text-amber-400 font-grotesk font-bold text-sm uppercase tracking-wider">LO QUE NO VES</p>
            <div className="space-y-2 font-mono text-sm text-foreground/90">
              <p>Origen de demanda → <span className="text-amber-400">???</span></p>
              <p>Presión soportada → <span className="text-amber-400">???</span></p>
              <p>Demanda creada vs capturada → <span className="text-amber-400">???</span></p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className="flex justify-center pt-4"
          style={{
            opacity: bottomVisible ? 1 : 0,
            animation: bottomVisible ? "cinematic-up 1s ease-out 0.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-grotesk font-bold text-sm md:text-base px-8 py-4 rounded-lg 
              border-2 border-primary text-primary transition-all duration-300 hover:scale-105 
              hover:bg-primary/10 cursor-pointer"
            style={{ whiteSpace: "normal", textAlign: "center" }}
          >
            ACCEDER AL DIAGNÓSTICO 17€
          </a>
        </div>
      </div>
    </section>
  );
};

export default SectionAgitacion;
