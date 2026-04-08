import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";

const CHECKOUT_URL = "https://pay.hotmart.com/G104619066X?off=c7hkwf9e&checkoutMode=10";

const blocks = [
  { name: "Avatar", points: 6 },
  { name: "Proceso de Venta", points: 6 },
  { name: "Objeciones", points: 6 },
  { name: "Contenido", points: 6 },
  { name: "Audiencia", points: 6 },
  { name: "Técnico", points: 6 },
  { name: "Finanzas", points: 6 },
];

const BlockToggle = ({
  block,
  index,
  isVisible,
}: {
  block: { name: string; points: number };
  index: number;
  isVisible: boolean;
}) => {
  const [status, setStatus] = useState<"pending" | "si" | "no">("pending");

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      setStatus(index % 3 === 2 ? "no" : "si");
    }, 2000 + index * 400);
    return () => clearTimeout(timer);
  }, [isVisible, index]);

  return (
    <div
      className="flex items-center justify-between gap-4 px-4 py-3 md:px-5 md:py-4 rounded-xl border bg-background/50 transition-all duration-500"
      style={{
        borderColor:
          status === "si"
            ? "hsl(72, 100%, 50%)"
            : status === "no"
            ? "hsl(0, 84%, 60%)"
            : "hsl(0, 0%, 15%)",
        boxShadow:
          status === "si"
            ? "0 0 15px rgba(232,255,0,0.12)"
            : status === "no"
            ? "0 0 15px rgba(239,68,68,0.12)"
            : "none",
        opacity: isVisible ? 1 : 0,
        animation: isVisible
          ? `cinematic-left 0.7s ease-out ${0.8 + index * 0.15}s forwards`
          : "none",
        animationFillMode: "both",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-grotesk transition-all duration-500"
          style={{
            background:
              status === "si"
                ? "hsl(72, 100%, 50%)"
                : status === "no"
                ? "hsl(0, 84%, 60%)"
                : "hsl(0, 0%, 15%)",
            color: status === "pending" ? "hsl(0, 0%, 60%)" : "hsl(0, 0%, 0%)",
          }}
        >
          {index + 1}
        </div>
        <span className="font-grotesk font-semibold text-sm md:text-base text-foreground">
          {block.name}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-muted-foreground font-mono text-xs">{block.points} pts</span>
        <div
          className="px-3 py-1 rounded-full text-xs font-bold font-grotesk uppercase tracking-wider transition-all duration-500"
          style={{
            background:
              status === "si"
                ? "hsl(72, 100%, 50%)"
                : status === "no"
                ? "hsl(0, 84%, 60%)"
                : "hsl(0, 0%, 15%)",
            color: status === "pending" ? "hsl(0, 0%, 60%)" : "hsl(0, 0%, 0%)",
          }}
        >
          {status === "pending" ? "—" : status === "si" ? "SÍ" : "NO"}
        </div>
      </div>
    </div>
  );
};

const SectionSolucion = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Title */}
        <div
          className="text-center space-y-3"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.5s ease-out forwards" : "none",
          }}
        >
          <h2 className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-3xl md:text-4xl">
            DIAGNÓSTICO DE DECISIÓN: EL SISTEMA PARA ESCALAR
          </h2>
        </div>

        {/* Description card */}
        <div
          className="rounded-2xl p-6 md:p-8 text-center"
          style={{
            background: "#0f0f0f",
            border: "1px solid #c8ff00",
            boxShadow: "0 0 20px rgba(200,255,0,0.12)",
            animation: isVisible
              ? "neon-border-pulse 2s ease-in-out infinite, cinematic-fade 1s ease-out 0.5s forwards"
              : "none",
            opacity: isVisible ? 1 : 0,
            animationFillMode: "both",
          }}
        >
          <p className="font-grotesk text-lg text-foreground/85 leading-relaxed">
            No es un curso. No hay teoría. Un manual de operaciones binario.
            <br />
            <span className="text-foreground font-semibold">Si dudas, la respuesta es NO.</span>
          </p>
        </div>

        {/* 7-Block interactive grid */}
        <div
          className="space-y-3"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 0.8s ease-out 0.6s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p className="text-center text-muted-foreground font-grotesk text-sm uppercase tracking-wider mb-4">
            42 puntos de control · 7 bloques operativos
          </p>
          {blocks.map((block, i) => (
            <BlockToggle key={i} block={block} index={i} isVisible={isVisible} />
          ))}
        </div>

        {/* Total counter */}
        <div
          className="rounded-xl p-4 bg-card border border-primary/20 text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-up 1s ease-out 4.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p className="text-gradient-yellow glow-yellow-text font-grotesk font-semibold text-lg md:text-xl">
            7 bloques × 6 puntos = 42 diagnósticos binarios.
            <br />
            <span className="text-foreground/70 font-normal text-base">
              Sin ambigüedad. Sin zona gris. Escala o corrige.
            </span>
          </p>
        </div>

        {/* CTA */}
        <div
          className="flex justify-center pt-4"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-up 1s ease-out 5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-grotesk font-bold text-sm md:text-base px-8 py-4 rounded-lg 
              border-2 border-primary text-primary transition-all duration-300 hover:scale-105 
              hover:bg-primary/10 cursor-pointer whitespace-nowrap"
          >
            QUIERO VER EL SISTEMA COMPLETO
          </a>
        </div>
      </div>
    </section>
  );
};

export default SectionSolucion;
