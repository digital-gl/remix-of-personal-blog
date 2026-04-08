import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const echoLayers = [
  { opacity: 0.025, x: 0, y: 0 },
  { opacity: 0.05, x: 3, y: 3 },
  { opacity: 0.08, x: 6, y: 6 },
  { opacity: 0.15, x: 9, y: 9 },
  { opacity: 1, x: 12, y: 12 },
];

const Hero = () => {
  return (
    <section id="inicio" className="relative h-[85vh] overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/80" />

      {/* Top info bar */}
      <div className="absolute top-24 left-0 right-0 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto flex justify-between items-start">
          <p className="text-white/55 text-sm max-w-[380px] leading-relaxed">
            Somos uma agência de marketing digital focada em resultados reais. Estratégia, performance e criatividade para escalar o seu negócio.
          </p>
          <p className="text-white/55 text-sm text-right hidden md:block">
            +150 Negócios transformados digitalmente
          </p>
        </div>
      </div>

      {/* Echo Stack - VEJA */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {echoLayers.map((layer, i) => (
          <span
            key={i}
            className="absolute font-black uppercase select-none"
            style={{
              fontSize: "clamp(90px, 11vw, 180px)",
              fontWeight: 900,
              letterSpacing: "-6px",
              color: layer.opacity === 1 ? "white" : `rgba(150,150,150,${layer.opacity})`,
              transform: `translate(${layer.x}px, ${layer.y}px)`,
            }}
          >
            VEJA
          </span>
        ))}
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-16 left-0 right-0 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white/45 uppercase tracking-widest text-xs mb-6"
          >
            Vagas abertas para próxima turma de parceiros
          </motion.p>

          <div className="grid md:grid-cols-2 gap-8 items-end">
            {/* Left - Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h1
                className="font-extrabold leading-[0.9]"
                style={{
                  fontSize: "clamp(48px, 6vw, 88px)",
                  letterSpacing: "-3px",
                }}
              >
                Transforme suas redes em{" "}
                <span className="shiny-text">máquina de vendas.</span>
              </h1>
            </motion.div>

            {/* Right - Description + Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col items-start md:items-end gap-6"
            >
              <p className="text-white/45 text-[15px] leading-relaxed md:text-right max-w-sm">
                Criamos estratégias digitais que conectam marcas ao público certo, gerando resultados mensuráveis e escaláveis.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#orcamento"
                  className="group px-8 py-3.5 bg-white text-black rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white/90 transition-all duration-200"
                >
                  Solicitar orçamento
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </a>
                <a
                  href="#portfolio"
                  className="px-8 py-3.5 rounded-full text-sm font-medium text-white border border-white/20 hover:border-white/40 transition-all duration-200"
                >
                  Ver portfólio
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
