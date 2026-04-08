import { motion } from "framer-motion";

const tags = ["Social Media", "Tráfego Pago", "Branding", "Conteúdo", "Performance"];

const About = () => {
  return (
    <section id="sobre" className="py-24 px-6 md:px-12 lg:px-16" style={{ backgroundColor: "#f9f9f9" }}>
      <div className="max-w-7xl mx-auto">
        {/* Section tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-8 h-px bg-black/30" />
          <span className="text-xs uppercase tracking-widest text-black/50 font-medium">Quem somos</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-2" style={{ color: "#111" }}>
              Estratégia digital que
            </h2>
            <h2 className="text-4xl md:text-5xl font-light italic tracking-tight leading-tight mb-10" style={{ color: "#555" }}>
              realmente gera vendas.
            </h2>

            <div className="space-y-6 text-base leading-[1.8]" style={{ color: "#555" }}>
              <p>
                Na <strong style={{ color: "#111" }}>Agência Veja</strong>, acreditamos que marketing digital vai além de postar nas redes. Criamos ecossistemas de venda que transformam seguidores em clientes fiéis.
              </p>
              <p>
                Nossa abordagem combina <strong style={{ color: "#111" }}>análise de dados</strong>, criatividade estratégica e execução impecável para garantir que cada real investido retorne multiplicado.
              </p>
              <p>
                Com mais de <strong style={{ color: "#111" }}>150 negócios transformados</strong>, nossa metodologia já provou que funciona em diferentes nichos e mercados.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-10">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-xs font-medium tracking-wide"
                  style={{ backgroundColor: "#eee", color: "#333" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Dark philosophy card */}
            <div
              className="rounded-[20px] p-10"
              style={{ backgroundColor: "#111", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <h3 className="text-white text-xl font-bold mb-4">Nossa Filosofia</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Não vendemos likes. Vendemos resultados. Cada estratégia é desenhada com um único objetivo: fazer seu negócio crescer de forma sustentável e previsível.
              </p>
              <blockquote
                className="pl-5 text-white/70 text-sm italic leading-relaxed"
                style={{ borderLeft: "3px solid #7c3aed" }}
              >
                "O marketing digital não é sobre estar presente online. É sobre ser impossível de ignorar."
              </blockquote>
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-2 gap-4">
              <div
                className="rounded-[16px] p-8 text-center"
                style={{ backgroundColor: "#fff", border: "1px solid rgba(0,0,0,0.06)" }}
              >
                <p className="text-3xl md:text-4xl font-extrabold mb-2" style={{ color: "#7c3aed" }}>+300%</p>
                <p className="text-xs text-black/40 uppercase tracking-wider">Aumento médio em vendas</p>
              </div>
              <div
                className="rounded-[16px] p-8 text-center"
                style={{ backgroundColor: "#fff", border: "1px solid rgba(0,0,0,0.06)" }}
              >
                <p className="text-3xl md:text-4xl font-extrabold mb-2" style={{ color: "#7c3aed" }}>60 dias</p>
                <p className="text-xs text-black/40 uppercase tracking-wider">Para primeiros resultados</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
