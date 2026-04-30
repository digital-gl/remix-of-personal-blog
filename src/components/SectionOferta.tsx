import CTAButton from "./CTAButton";
import { Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const SectionOferta = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  const valueStack = [
    { 
      label: "La Máscara de Corrección (42 Puntos de Control). El documento operativo binario. Cero zonas grises.", 
      value: "37€" 
    },
    { 
      label: "Onboarding Táctico en Vídeo. Instrucciones de ejecución rápida. Calibra tu cuenta. Sin teoría inútil.", 
      value: "27€" 
    },
    { 
      label: "Auditoría de los 7 Bloques Operativos. Desde Estrategia hasta Finanzas. Detecta la fuga de tu embudo.", 
      value: "17€" 
    },
    { 
      label: "Sistema de Diagnóstico + Regla de Oro. Calcula tu puntuación. Identifica si tu sistema es sólido o frágil.", 
      value: "16€" 
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto space-y-10">
        <div 
          className="flex justify-center"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1.2s ease-out forwards" : "none",
          }}
        >
          <img 
            src="https://qtbkvshbmqlszncxlcuc.supabase.co/storage/v1/object/public/dsl-uploads/VgwwcY4OnnTnyzgELGOV23cI2Qu1/979b3236-6c79-4533-9cd8-9831f7b2ad01.png"
            alt="Obtén una fotografía exacta"
            className="w-full max-w-lg h-auto rounded-lg shadow-2xl"
            loading="lazy"
            width={800}
            height={450}
          />
        </div>

        <h2
          className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-2xl md:text-3xl text-center uppercase"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.5s ease-out 0.3s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          OBTÉN UNA FOTOGRAFÍA EXACTA DE TU ESTRUCTURA EN UN VISTAZO.
        </h2>

        <div
          className="space-y-5 font-grotesk text-lg text-foreground/85 leading-relaxed text-center max-w-2xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1.2s ease-out 0.8s forwards" : "none",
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
            animation: isVisible ? "cinematic-rotate-in 1.5s ease-out 1.2s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <div className="space-y-4 text-left max-w-xl mx-auto">
            {valueStack.map((item, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 p-4 rounded-lg bg-background/80 border border-primary/10 shadow-sm relative overflow-hidden"
                style={{
                  opacity: 0,
                  animation: isVisible
                    ? `cinematic-left 0.4s ease-out ${1.2 + i * 0.8}s forwards`
                    : "none",
                  animationFillMode: "both",
                }}
              >
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 flex-shrink-0 text-primary" />
                  <p className="text-foreground font-grotesk text-sm md:text-base font-medium">
                    {item.label}
                  </p>
                </div>
                <div className="relative flex-shrink-0 self-center md:self-center">
                  <p 
                    className="font-grotesk text-lg md:text-2xl font-bold transition-colors duration-300"
                    style={{
                      color: 'var(--primary)',
                      animation: isVisible ? `price-to-grey 0.3s ease-out ${1.2 + i * 0.8 + 0.4}s forwards` : "none",
                      animationFillMode: "both"
                    }}
                  >
                    {item.value}
                  </p>
                  <div 
                    className="absolute top-1/2 left-[-5%] right-[-5%] h-[2px] bg-muted-foreground/60 origin-left scale-x-0"
                    style={{
                      animation: isVisible ? `price-slash-horizontal 0.3s ease-out ${1.2 + i * 0.8 + 0.4}s forwards` : "none",
                      animationFillMode: "both"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 space-y-2">
            <p
              className="text-muted-foreground font-grotesk text-xl line-through"
              style={{
                opacity: 0,
                animation: isVisible ? `price-slash 1.5s ease-out ${1.2 + valueStack.length * 0.8}s forwards` : "none",
                animationFillMode: "both",
              }}
            >
              Valor Total Real: 97€
            </p>
            <div
              className="space-y-1"
              style={{
                opacity: 0,
                animation: isVisible ? `price-reveal 1s ease-out ${1.2 + valueStack.length * 0.8 + 0.3}s forwards` : "none",
                animationFillMode: "both",
              }}
            >
              <p className="text-primary font-grotesk text-sm uppercase tracking-wider font-bold">Tu Precio Hoy:</p>
              <p className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-6xl md:text-8xl">
                27€
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-col items-center gap-8 w-full">
            <CTAButton className="text-center text-xs md:text-lg px-2 md:px-12 py-5 max-w-[500px] w-full bg-primary text-background font-bold hover:bg-primary/90 transition-all uppercase whitespace-nowrap overflow-hidden text-ellipsis">
              QUIERO APLICAR LA MÁSCARA AGORA
            </CTAButton>
            
            <div 
              className="text-center max-w-lg mx-auto"
              style={{
                opacity: 0,
                animation: isVisible ? `cinematic-fade 1.5s ease-out ${1.2 + valueStack.length * 0.8 + 0.3}s forwards` : "none",
                animationFillMode: "both",
              }}
            >
              <p className="text-foreground/70 font-grotesk text-base md:text-lg leading-relaxed italic">
                La decisión es tuya. Puedes seguir gastando 100€ diarios en pruebas ciegas. Invertir 27€ ahora. Eliminar el Impuesto de Escala. Tú decides. Tu negocio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionOferta;