import CTAButton from "./CTAButton";
import Shield3D from "./Shield3D";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const SectionGarantia = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  return (
    <section ref={ref} className="py-20 md:py-28 px-6 bg-card">
      <div className="max-w-3xl mx-auto">
        <div
          className="rounded-2xl p-8 md:p-12 space-y-6 border border-primary/20 text-center bg-background"
          style={{
            boxShadow: "0 0 60px rgba(232, 255, 0, 0.06), 0 0 120px rgba(232, 255, 0, 0.03)",
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-rotate-in 1.5s ease-out forwards" : "none",
          }}
        >
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              animation: isVisible ? "cinematic-blur-in 1.5s ease-out 0.5s forwards" : "none",
              animationFillMode: "both",
            }}
          >
            <Shield3D />
          </div>

          <h3
            className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-2xl md:text-3xl"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: isVisible ? "cinematic-blur-in 1.2s ease-out 0.8s forwards" : "none",
              animationFillMode: "both",
            }}
          >
            ¿CUÁNTO DINERO VAS A PERDER MAÑANA POR NO TENER ESTE FILTRO?
          </h3>

          <div
            className="space-y-4 font-grotesk text-lg text-foreground/85 leading-relaxed text-center"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: isVisible ? "cinematic-clip-reveal 1.5s ease-out 1s forwards" : "none",
              animationFillMode: "both",
            }}
          >
            <p>El riesgo no son los 27€. El riesgo es seguir operando en la oscuridad mientras Zuckerberg se queda con tu margen.</p>
            <p className="text-muted-foreground text-base">Tienes 15 días. Pruébalo. Si no detectas al menos 3 fugas críticas en tu sistema, te devuelvo cada céntimo. Sin preguntas.</p>
          </div>

          <div
            className="pt-4"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: isVisible ? "cinematic-up 1s ease-out 1.5s forwards" : "none",
              animationFillMode: "both",
            }}
          >
            <CTAButton className="w-full md:w-auto text-center whitespace-nowrap text-xs md:text-base">
              APLICAR RIGOR A MI ESCALA AHORA
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionGarantia;
