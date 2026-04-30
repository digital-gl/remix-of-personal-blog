import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Lock, ShieldCheck, CreditCard } from "lucide-react";

const CHECKOUT_URL = "https://pay.hotmart.com/G104619066X?off=c7hkwf9e&checkoutMode=10";

const SectionCheckout = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  return (
    <section ref={ref} className="py-20 md:py-32 px-6 bg-card">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Anchor price */}
        <div
          className="space-y-4"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.5s ease-out forwards" : "none",
          }}
        >
          <p className="text-foreground/80 font-grotesk text-lg md:text-xl leading-relaxed">
            La auditoría completa. Descarga inmediata.
          </p>
          <p
            className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-6xl md:text-8xl"
            style={{
              opacity: 0,
              animation: isVisible ? "price-reveal 2s ease-out 0.5s forwards" : "none",
              animationFillMode: "both",
            }}
          >
            27€
          </p>
          <p className="text-muted-foreground font-grotesk text-base md:text-lg">
            Cuesta menos de lo que quemas en Meta en una mañana equivocada.
          </p>
        </div>

        {/* Push/Pull copy */}
        <div
          className="space-y-3 max-w-lg mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-clip-reveal 1.5s ease-out 1.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p className="text-muted-foreground/60 font-grotesk text-base italic">
            Puedes cerrar esta pestaña.
          </p>
          <p className="text-muted-foreground/60 font-grotesk text-base italic">
            Volver al Business Manager y rezar por un milagro algorítmico.
          </p>
          <p className="text-foreground/90 font-grotesk text-base md:text-lg font-semibold pt-2">
            O puedes auditar tu sistema. Encontrar la fuga. Operar como un negocio real.
          </p>
        </div>

        {/* Final CTA */}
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
            className="inline-block font-grotesk font-bold text-base md:text-lg px-10 py-5 rounded-xl 
              transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, hsl(72, 100%, 50%), hsl(72, 100%, 65%))",
              color: "#000",
              border: "2px solid hsl(72, 100%, 50%)",
              boxShadow:
                "0 0 30px rgba(232,255,0,0.4), 0 0 60px rgba(232,255,0,0.15), inset 0 1px 0 rgba(255,255,255,0.2)",
              animation: isVisible
                ? "neon-border-pulse 2s ease-in-out infinite"
                : "none",
            }}
          >
            AUDITAR MI SISTEMA AHORA
          </a>
        </div>

        {/* Trust badges */}
        <div
          className="flex items-center justify-center gap-6 pt-4"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1s ease-out 3s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          {[
            { icon: Lock, label: "Pago seguro" },
            { icon: ShieldCheck, label: "Garantía 15 días" },
            { icon: CreditCard, label: "Descarga inmediata" },
          ].map((badge, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <badge.icon className="w-5 h-5 text-muted-foreground/50" />
              <span className="text-[10px] text-muted-foreground/50 font-grotesk">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionCheckout;
