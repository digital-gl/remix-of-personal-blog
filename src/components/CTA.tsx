import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section
      id="orcamento"
      className="relative py-32 px-6 md:px-12 lg:px-16 grid-pattern"
      style={{ backgroundColor: "#111" }}
    >
      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-6 h-px bg-white/20" />
          <span className="text-xs uppercase tracking-widest text-white/40 font-medium">Próximo passo</span>
          <div className="w-6 h-px bg-white/20" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6"
        >
          Transforme suas redes em{" "}
          <span className="shiny-text">máquina de vendas.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/35 text-base mb-10 max-w-lg mx-auto"
        >
          Fale com nosso time e descubra como podemos transformar sua presença digital em resultados reais para o seu negócio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#orcamento"
            className="group px-10 py-4 bg-white text-black rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/90 transition-all duration-200"
          >
            Solicitar orçamento
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="#portfolio"
            className="px-10 py-4 rounded-full text-sm font-medium text-white border border-white/20 hover:border-white/40 transition-all duration-200"
          >
            Ver portfólio
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
