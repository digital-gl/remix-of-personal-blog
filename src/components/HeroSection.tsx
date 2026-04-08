import CTAButton from "./CTAButton";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";
import heroPhoto from "@/assets/hero-photo.png";

const GlitchDashboard = ({ isVisible }: { isVisible: boolean }) => {
  const [phase, setPhase] = useState<"glitch" | "clean">("glitch");

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setPhase("clean"), 3000);
    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <div
      className="rounded-2xl overflow-hidden border border-border/30 bg-card"
      style={{
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? "cinematic-rotate-in 1.5s ease-out 1.2s forwards" : "none",
        animationFillMode: "both",
      }}
    >
      {/* Glitch / broken dashboard */}
      <div
        className="relative transition-all duration-1000"
        style={{
          filter: phase === "glitch" ? "blur(1.5px) saturate(1.5) hue-rotate(10deg)" : "blur(0) saturate(1)",
          transform: phase === "glitch" ? "scale(1.02)" : "scale(1)",
        }}
      >
        {/* Dashboard header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border/20">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-2 text-muted-foreground text-xs font-mono">
            {phase === "glitch" ? "business_manager.exe" : "diagnostico_decision.sys"}
          </span>
        </div>

        {phase === "glitch" ? (
          <div className="p-4 md:p-6 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "ROAS", value: "4.8", color: "text-green-400" },
                { label: "CPA", value: "€12", color: "text-green-400" },
                { label: "CTR", value: "3.2%", color: "text-green-400" },
              ].map((m, i) => (
                <div
                  key={i}
                  className="rounded-lg p-3 bg-background/50 text-center"
                  style={{
                    animation: "glitch-shake 0.3s ease-in-out infinite",
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <p className="text-[10px] text-muted-foreground font-mono uppercase">{m.label}</p>
                  <p className={`text-lg font-bold font-mono ${m.color}`}>{m.value}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 py-2">
              <span className="text-red-400 font-mono text-xs animate-pulse">⚠ SISTEMA REAL: DESCONOCIDO</span>
            </div>
          </div>
        ) : (
          <div className="p-4 md:p-6">
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {["Avatar", "Venta", "Objeciones", "Contenido", "Audiencia", "Técnico", "Finanzas"].map((block, i) => (
                <div
                  key={i}
                  className="rounded-md p-2 md:p-3 text-center border border-primary/30 bg-background/50 w-16 md:w-20 flex flex-col items-center justify-center"
                  style={{
                    opacity: 0,
                    animation: `cinematic-scale 0.5s ease-out ${0.2 + i * 0.15}s forwards`,
                    animationFillMode: "both",
                  }}
                >
                  <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-primary/20 border border-primary/40 mb-1" />
                  <p className="text-[8px] md:text-[10px] text-muted-foreground font-grotesk leading-tight whitespace-nowrap">{block}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-primary/60 font-mono text-xs mt-3">
              ✓ 42 puntos de control activos
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const HeroSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section ref={ref} className="py-12 md:py-20 px-[10px] pt-[4px]">
      <div className="max-w-4xl mx-auto">
        {/* Tagline */}
        <p
          className="text-primary font-grotesk text-sm md:text-base font-semibold text-center mb-3 uppercase tracking-[0.2em]"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1s ease-out forwards" : "none",
          }}
        >
          DIAGNÓSTICO DE DECISIÓN
        </p>

        {/* Headline */}
        <h1
          className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-3xl md:text-5xl lg:text-6xl text-center leading-tight mb-4"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.8s ease-out 0.2s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          TU BUSINESS MANAGER TE MIENTE.
        </h1>

        {/* Sub-headline */}
        <p
          className="text-foreground/70 font-grotesk text-base md:text-xl text-center leading-snug mb-6 max-w-3xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1.2s ease-out 0.4s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          Estás tomando decisiones de 1.000€ mirando una fotografía de 3 céntimos.
        </p>

        {/* Hero photo */}
        <div
          className="flex justify-center mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1.2s ease-out 0.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <img
            src={heroPhoto}
            alt="Especialista en diagnóstico de decisión"
            className="w-48 h-48 md:w-60 md:h-60 rounded-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width={240}
            height={240}
          />
        </div>

        {/* Body copy — first 3 lines */}
        <div
          className="max-w-2xl mx-auto space-y-1 mb-4 text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-clip-reveal 1.5s ease-out 0.6s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          {[
            "El 90% de los gestores comete el mismo error fatal.",
            "Suben el presupuesto. Cambian creativos.",
            "El margen desaparece.",
          ].map((line, i) => (
            <p key={i} className="font-grotesk text-base md:text-lg text-foreground/75">
              {line}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div
          className="flex justify-center mb-4"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-up 1s ease-out 0.9s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <CTAButton className="w-full md:w-auto text-center whitespace-nowrap text-xs md:text-base">
            Ver los 42 puntos de control (17€)
          </CTAButton>
        </div>

        {/* Final phrase */}
        <p
          className="font-grotesk text-base md:text-lg text-foreground font-semibold text-center mb-8"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1.2s ease-out 1s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          Escalar un sistema roto no es crecer. Es amplificar el error.
        </p>

        {/* Visual Element — Glitch dashboard */}
        <div className="max-w-lg mx-auto">
          <GlitchDashboard isVisible={isVisible} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
