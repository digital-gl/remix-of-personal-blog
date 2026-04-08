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
            Tienes 15 días para comprobarlo.
          </h3>

          <div
            className="space-y-4 font-grotesk text-lg text-foreground/85 leading-relaxed text-left"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: isVisible ? "cinematic-clip-reveal 1.5s ease-out 1s forwards" : "none",
              animationFillMode: "both",
            }}
          >
            <p>Accede al diagnóstico y analízalo con honestidad. Si no cambia tu forma de interpretar métricas, puedes pedir reembolso sin complicaciones.</p>
            <p>Pero el verdadero riesgo no son 17€, sino seguir invirtiendo sin saber si tu estructura soporta el crecimiento y tomar decisiones viendo solo una parte del sistema.</p>
            <p className="text-gradient-yellow glow-yellow-text font-semibold">Ese error se paga en cada campaña.</p>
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
              DETENER LA ESCALADA DE ERRORES
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionGarantia;
