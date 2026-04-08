import CTAButton from "./CTAButton";
import { Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const SectionOferta = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  const checkmarks = [
    "Acceso inmediato a la herramienta completa. 7 bloques. 42 puntos de control.",
    "Cada bloque te dice exactamente qué mide y qué busca. Sin ambigüedad.",
    "Al terminar sabes si debes escalar, optimizar o reconstruir. Bloque por bloque.",
    "En una o dos horas tienes el resultado. No es un método. Es una radiografía.",
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto space-y-10">
        <h2
          className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-3xl md:text-4xl text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.5s ease-out forwards" : "none",
          }}
        >
          ¿Cuánto te cuesta tomar una mala decisión?
        </h2>

        <div
          className="space-y-5 font-grotesk text-lg text-foreground/85 leading-relaxed text-center max-w-2xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1.2s ease-out 0.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p>¿Cuánto dinero has perdido en campañas que escalaste y dejaron de funcionar al día siguiente?</p>
          <p>El problema no es la inversión en tráfico. Es la falta de un filtro de decisión.</p>
        </div>

        <div
          className="rounded-2xl p-8 md:p-12 border-2 border-primary/40 bg-card text-center space-y-6"
          style={{
            boxShadow: "0 0 60px rgba(232, 255, 0, 0.08), 0 0 120px rgba(232, 255, 0, 0.04)",
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-rotate-in 1.5s ease-out 1s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p className="text-foreground/80 font-grotesk text-lg">
            La auditoría completa. Descarga instantánea. Por sólo:
          </p>

          <div className="relative">
            <p
              className="text-muted-foreground font-grotesk text-2xl line-through"
              style={{
                opacity: 0,
                animation: isVisible ? "price-slash 2.5s ease-out 1.5s forwards" : "none",
                animationFillMode: "both",
              }}
            >
              29 euros
            </p>
            <p
              className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-6xl md:text-7xl"
              style={{
                opacity: 0,
                animation: isVisible ? "price-reveal 2s ease-out 1.8s forwards" : "none",
                animationFillMode: "both",
              }}
            >
              17€
            </p>
          </div>

          <p className="text-muted-foreground font-grotesk text-base">
            Menos de lo que quemas en Meta Ads en una mañana equivocada.
          </p>

          <div className="space-y-3 text-left">
            {checkmarks.map((text, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg bg-background/80"
                style={{
                  opacity: isVisible ? 1 : 0,
                  animation: isVisible
                    ? `cinematic-left 0.8s ease-out ${3 + i * 0.2}s forwards`
                    : "none",
                  animationFillMode: "both",
                }}
              >
                <Check className="w-5 h-5 mt-1 flex-shrink-0 text-primary" />
                <p className="text-foreground/90 font-grotesk text-base">{text}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex justify-center">
            <CTAButton className="text-center text-xs md:text-base px-4 md:px-10 py-4 max-w-[420px] w-full whitespace-normal break-words">
              VER LOS 42 PUNTOS DE CONTROL (17€)
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionOferta;
