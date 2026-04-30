import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ComparisonBoxes } from "./ComparisonBoxes";

const CHECKOUT_URL = "https://pay.hotmart.com/G104619066X?off=c7hkwf9e&checkoutMode=10";

const PixelReveal = ({ isVisible }: { isVisible: boolean }) => {
  const [revealed, setRevealed] = useState(false);
  const [thermometerHeight, setThermometerHeight] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    // Animate thermometer height first
    const duration = 2500;
    const startTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setThermometerHeight(progress * 100);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setRevealed(true);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isVisible]);

  return (
    <div
      className="rounded-2xl overflow-hidden border border-border/30 bg-card relative"
      style={{
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? "cinematic-rotate-in 1.5s ease-out 0.5s forwards" : "none",
        animationFillMode: "both",
        minHeight: "350px", // Increased min-height to show everything well
      }}
    >
      <div
        className="p-6 md:p-8 flex flex-col items-center justify-center gap-4 transition-all duration-1000"
        style={{
          filter: revealed ? "blur(0)" : "blur(0)", // Removed blur as requested
          transform: revealed ? "scale(1)" : "scale(1)", // Removed sudden zoom
        }}
      >
        {revealed ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full space-y-2"
          >
            {[
              "Fuga de Tráfico Frío", 
              "Fricción en el Pago", 
              "Barrera de Escepticismo", 
              "Calidad del Clic", 
              "Autoridad de Cuenta", 
              "Estructura Operativa", 
              "ROAS Ilusorio"
            ].map((part, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-background/50 border border-border/20"
                style={{
                  opacity: 0,
                  animation: `cinematic-left 0.6s ease-out ${i * 0.1}s forwards`,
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
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-primary font-mono text-xs mt-2 text-center"
            >
              ✓ Escáner preventivo completado
            </motion.p>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-6 py-10">
            <div className="relative w-12 h-48">
              {/* Thermometer Tube */}
              <div className="absolute inset-0 bg-background/50 border-2 border-red-500/30 rounded-full overflow-hidden">
                {/* Red Filling Line */}
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)] transition-all duration-100 ease-linear"
                  style={{ height: `${thermometerHeight}%` }}
                />
              </div>
              
              {/* Thermometer Bulb */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-red-600 border-2 border-red-500/30 shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-red-500 animate-pulse" />
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <p className="text-red-500 font-mono text-sm font-bold tracking-widest uppercase animate-pulse">
                Escaneando sistema...
              </p>
              <p className="text-muted-foreground font-mono text-[10px] uppercase">
                Detectando fallas estructurales
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SectionProblema = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  const lines = [
    "Escalar a ciegas es financiar tu propia quiebra.",
    "Descubrir el error mirando las métricas rojas de Meta es llegar tarde. El dinero ya se evaporó.",
    "El Administrador de Anuncios solo te muestra la autopsia.",
    "La Máscara de Corrección te da el diagnóstico exacto antes de inyectar el presupuesto.",
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <h2
              className="font-grotesk font-bold text-3xl md:text-4xl"
              style={{
                opacity: isVisible ? 1 : 0,
                animation: isVisible ? "cinematic-blur-in 1.5s ease-out forwards" : "none",
              }}
            >
              <span className="text-primary glow-primary-text block">EL DIAGNÓSTICO PREVIO</span>
              <span className="text-foreground">VS. LA AUTOPSIA FINANCIERA.</span>
            </h2>

            <div className="space-y-3">
              {lines.map((line, i) => (
                <p
                  key={i}
                  className="font-grotesk text-base md:text-lg leading-relaxed text-foreground/80"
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
              className="flex justify-center md:justify-start"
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
                className="inline-block font-grotesk font-bold text-sm md:text-base px-6 py-4 md:px-10 rounded-lg 
                  bg-primary text-black transition-all duration-300 hover:scale-105 
                  hover:bg-primary/90 cursor-pointer shadow-[0_0_20px_rgba(155,255,0,0.3)] 
                  text-center uppercase whitespace-normal max-w-[300px] md:max-w-none"
              >
                QUIERO APLICAR LA MÁSCARA AGORA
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
