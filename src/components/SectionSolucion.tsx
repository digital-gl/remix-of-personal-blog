import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";
import { Check, XCircle, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CHECKOUT_URL = "https://pay.hotmart.com/G104619066X?off=c7hkwf9e&checkoutMode=10";

const blocks = [
  { 
    name: "Estrategia", 
    points: 6,
    desc: "El algoritmo no acepta amadores. Evalúa tu modelo. Detecta fallas estructurales antes de subir el presupuesto."
  },
  { 
    name: "Personas", 
    points: 6,
    desc: "Tráfico frío ignora promesas tibias. Identifica mensajes débiles. Separa compradores reales de curiosos."
  },
  { 
    name: "Objeciones", 
    points: 6,
    desc: "Tienes clics. Faltan ventas. Expone dudas ocultas. Aniquila frenos de conversión en tu página."
  },
  { 
    name: "Distribución", 
    points: 6,
    desc: "Meta cobra caro a desconocidos. Calcula tu peso en la subasta. Baja el CPM forzando autoridad."
  },
  { 
    name: "Audiencia", 
    points: 6,
    desc: "Bloquea clics inútiles. Purga el tráfico basura. Protege tu pixel de las falsas promesas de Advantage+."
  },
  { 
    name: "Técnico", 
    points: 6,
    desc: "Escanea el proceso de pago. Elimina barreras invisibles. Evita que tu sistema colapse bajo pressão."
  },
  { 
    name: "Finanzas", 
    points: 6,
    desc: "Destruye métricas de vanidad. Rastrea los datos duros. Aísla el lucro puro en tu caja bancaria."
  },
];

const BlockToggle = ({
  block,
  index,
  isVisible,
}: {
  block: { name: string; points: number; desc: string };
  index: number;
  isVisible: boolean;
}) => {
  const [status, setStatus] = useState<"pending" | "si" | "no">("pending");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      setStatus(index % 3 === 2 ? "no" : "si");
    }, 2000 + index * 400);
    return () => clearTimeout(timer);
  }, [isVisible, index]);

  return (
    <div
      className="flex flex-col rounded-xl border bg-background/50 transition-all duration-500 overflow-hidden"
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
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-4 px-4 py-3 md:px-5 md:py-4 w-full text-left"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-grotesk transition-all duration-500 flex-shrink-0"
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
          <span className="text-muted-foreground font-mono text-xs hidden sm:inline">{block.points} pts</span>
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
          <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </button>
      
      <div 
        className={`transition-all duration-300 ease-in-out px-4 md:px-5 overflow-hidden ${isOpen ? 'max-h-40 pb-4' : 'max-h-0'}`}
      >
        <p className="text-foreground/70 font-grotesk text-sm md:text-base leading-relaxed">
          {block.desc}
        </p>
      </div>
    </div>
  );
};

const VerdictBlock = ({ isVisible }: { isVisible: boolean }) => {
  const [showX, setShowX] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const fullText = "VEREDICTO: NO ESCALAR AÚN. Riesgo de pérdida algorítmica alto.";

  useEffect(() => {
    if (isVisible) {
      // Last card index 6 finishes around 2s + 6*0.4s = 4.4s. 5s is safe for sequential appearance.
      const timer = setTimeout(() => {
        setShowX(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  useEffect(() => {
    if (showX) {
      let current = "";
      let index = 0;
      const interval = setInterval(() => {
        if (index < fullText.length) {
          current += fullText[index];
          setDisplayText(current);
          index++;
        } else {
          clearInterval(interval);
        }
      }, 35);
      return () => clearInterval(interval);
    }
  }, [showX]);

  return (
    <div
      className="rounded-2xl p-6 md:p-8 border-2 border-red-500/30 bg-black/40 relative overflow-hidden group min-h-[220px]"
      style={{
        opacity: showX ? 1 : 0,
        transform: showX ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
        boxShadow: "0 0 30px rgba(239, 68, 68, 0.15)",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent pointer-events-none" />
      
      <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-8">
        <div className="flex-shrink-0 relative">
          <AnimatePresence>
            {showX && (
              <motion.div
                initial={{ scale: 0, rotate: -45, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative"
              >
                <div className="absolute inset-0 blur-xl bg-red-500/40 rounded-full animate-pulse" />
                <XCircle className="w-20 h-20 md:w-24 md:h-24 text-red-500 relative z-10" strokeWidth={1.5} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex-1 text-center md:text-left space-y-2">
          <div className="flex items-center justify-center md:justify-start gap-2 text-red-500 font-mono text-sm tracking-tighter animate-pulse">
            <AlertTriangle className="w-4 h-4" />
            <span>❌ ALERTA DE SISTEMA</span>
          </div>
          
          <h4 className="text-white font-grotesk font-bold text-xl md:text-2xl leading-tight">
            La Máscara de Corrección detectó <span className="text-red-500">2 fallas estructurales.</span>
          </h4>
          
          <p className="text-muted-foreground font-mono text-xs md:text-sm uppercase tracking-wide">
            Pilar 3 (Objeciones) y Pilar 6 (Técnico) están rotos.
          </p>
          
          <div className="pt-2">
            <div className="inline-block px-4 py-2 bg-red-500/10 border border-red-500/40 rounded-lg min-h-[50px] flex items-center">
              <p className="text-red-500 font-grotesk font-bold text-base md:text-lg tracking-wide uppercase">
                {displayText}<span className="animate-pulse">_</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionSolucion = () => {
  const { ref, isVisible } = useScrollReveal(0.12);

  const deliverables = [
    "Acceso vitalicio a La Plantilla RIGOR (Máscara de Corrección Algorítmica).",
    "Clases en vídeo tácticas. Directo al grano. Cero relleno.",
    "El mapa operativo de 42 pontos de control para auditar tu cuenta.",
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Deliverables Block */}
        <div 
          className="space-y-6 mb-12"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.2s ease-out forwards" : "none",
          }}
        >
          <h3 className="text-primary font-grotesk font-bold text-xl md:text-2xl text-center uppercase tracking-wider">
            LO QUE DESBLOQUEAS AHORA MISMO.
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {deliverables.map((item, i) => (
              <div 
                key={i} 
                className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/20"
                style={{
                  opacity: 0,
                  animation: isVisible ? `cinematic-up 0.8s ease-out ${0.2 + i * 0.15}s forwards` : "none",
                  animationFillMode: "both"
                }}
              >
                <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-white font-grotesk text-sm md:text-base leading-snug">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Title */}
        <div
          className="text-center space-y-3"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-blur-in 1.5s ease-out 0.4s forwards" : "none",
            animationFillMode: "both"
          }}
        >
          <h2 className="text-gradient-yellow glow-yellow-text font-grotesk font-bold text-3xl md:text-4xl uppercase">
            La Máscara de Corrección Algorítmica en Acción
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
              ? "neon-border-pulse 2s ease-in-out infinite, cinematic-fade 1s ease-out 0.8s forwards"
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
            animation: isVisible ? "cinematic-fade 0.8s ease-out 1s forwards" : "none",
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

        <VerdictBlock isVisible={isVisible} />

        {/* Total counter / "42 Points" Block */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-up 1s ease-out 7.2s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <div className="rounded-xl p-6 bg-card border-2 border-primary/40 flex items-center justify-center text-center">
            <p className="text-white font-grotesk font-bold text-lg md:text-xl uppercase">
              42 PUNTOS DE CONTROL.<br/>7 BLOQUES OPERATIVOS.
            </p>
          </div>
          <div className="rounded-xl p-6 bg-card border-2 border-primary/40 flex items-center justify-center text-center">
            <p className="text-white font-grotesk font-bold text-lg md:text-xl uppercase">
              7 bloques × 6 puntos =<br/>42 diagnósticos binarios.
            </p>
          </div>
        </div>
        
        <div 
          className="text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1s ease-out 7.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <p className="text-white font-grotesk text-base md:text-lg">
            Sin ambigüedad. Sin zonas grises. El sistema escanea. Tú decides. Escala o corrige.
          </p>
        </div>

        {/* CTA */}
        <div
          className="flex justify-center pt-4"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-up 1s ease-out 7.5s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-grotesk font-bold text-sm md:text-base px-10 py-5 rounded-lg 
              bg-primary text-black transition-all duration-300 hover:scale-105 
              hover:shadow-[0_0_30px_rgba(200,255,0,0.4)] cursor-pointer whitespace-nowrap uppercase"
          >
            QUIERO APLICAR LA MÁSCARA AHORA (27€)
          </a>
        </div>
        <div 
          className="flex justify-center mt-12"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? "cinematic-fade 1s ease-out 8s forwards" : "none",
            animationFillMode: "both",
          }}
        >
          <img 
            src="https://qtbkvshbmqlszncxlcuc.supabase.co/storage/v1/object/public/dsl-uploads/VgwwcY4OnnTnyzgELGOV23cI2Qu1/4f96d97c-02b4-45a5-be95-b9a404b8bd8e.png"
            alt="Desbloqueos inmediatos"
            className="w-full max-w-2xl h-auto rounded-lg shadow-2xl border border-primary/20"
            loading="lazy"
            width={800}
            height={450}
          />
        </div>
      </div>
    </section>
  );
};

export default SectionSolucion;
