import { Activity } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const ComparisonBoxes = () => {
  const { ref: bottomRef, isVisible: bottomVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={bottomRef}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 relative mt-12"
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
          <p>• ROAS Falso</p>
          <p>• CPL que te ilusiona</p>
          <p>• Ventas que no cubren el gasto</p>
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
          <p>• Impuesto de Escala de Meta</p>
          <p>• Fricción estructural en el Checkout</p>
          <p>• Tu base reprobando en el algoritmo</p>
        </div>
      </div>
    </div>
  );
};
