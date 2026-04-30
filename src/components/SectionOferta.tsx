import CTAButton from "./CTAButton";
import { Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const SectionOferta = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  const valueStack = [
    { label: "La Plantilla RIGOR (Diagnóstico de 42 Puntos)", value: "57€" },
    { label: "Desglose Táctico de los 7 Pilares Operativos", value: "40€" },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto space-y-10">
        <h2
          className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-3xl md:text-4xl text-center uppercase"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.5s ease-out forwards" : "none",
          }}
        >
          OBTÉN UNA FOTOGRAFÍA EXACTA DE TU ESTRUCTURA EN UN VISTAZO.
        </h2>

        <div
          className="space-y-5 font-grotesk text-lg text-foreground/85 leading-relaxed text-center max-w-2xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1.2s ease-out 0.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p>Cero teoría. Cero cursos interminables. 100% ejecución táctica. Descargas. Escaneas. Ejecutas.</p>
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
          <div className="space-y-4 text-left max-w-xl mx-auto">
            {valueStack.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 p-4 rounded-lg bg-background/80 border border-primary/10 shadow-sm"
                style={{
                  opacity: isVisible ? 1 : 0,
                  animation: isVisible
                    ? `cinematic-left 0.8s ease-out ${1.5 + i * 0.2}s forwards`
                    : "none",
                  animationFillMode: "both",
                }}
              >
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 flex-shrink-0 text-primary" />
                  <p className="text-foreground font-grotesk text-base md:text-lg font-medium">
                    {item.label}
                  </p>
                </div>
                <p className="text-muted-foreground font-grotesk text-sm whitespace-nowrap">
                  Valor Real: {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 space-y-2">
            <p
              className="text-muted-foreground font-grotesk text-xl line-through"
              style={{
                opacity: 0,
                animation: isVisible ? "price-slash 2.5s ease-out 2s forwards" : "none",
                animationFillMode: "both",
              }}
            >
              Valor Total: 97€
            </p>
            <div
              className="space-y-1"
              style={{
                opacity: 0,
                animation: isVisible ? "price-reveal 2s ease-out 2.3s forwards" : "none",
                animationFillMode: "both",
              }}
            >
              <p className="text-primary font-grotesk text-sm uppercase tracking-wider font-bold">Tu Precio Hoy:</p>
              <p className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-6xl md:text-8xl">
                27€
              </p>
            </div>
          </div>

          <div className="pt-4 flex justify-center">
            <CTAButton className="text-center text-sm md:text-lg px-6 md:px-12 py-5 max-w-[500px] w-full bg-primary text-background font-bold hover:bg-primary/90 transition-all uppercase">
              QUIERO BLINDAR MI CUENTA AHORA (27€)
            </CTAButton>
          </div>
        </div>

        <div 
          className="text-center max-w-lg mx-auto space-y-2"
          style={{
            opacity: 0,
            animation: isVisible ? "cinematic-fade 1.5s ease-out 3s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p className="text-muted-foreground font-grotesk text-sm leading-relaxed italic opacity-80">
            La decisión es tuya. Puedes cerrar esta página. Seguir gastando 100€ diarios en pruebas ciegas. Invertir 27€ ahora. Blindar tu cuenta. Eliminar el Impuesto de Escala. Tú decides. Tu negocio.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SectionOferta;