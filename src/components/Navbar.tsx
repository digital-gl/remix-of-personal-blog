import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[rgba(0,0,0,0.6)]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-white" />
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">Agência Veja</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-white/10 px-2 py-1.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-sm text-white/60 hover:text-white transition-colors duration-200 rounded-full"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#orcamento"
            className="ml-3 px-6 py-2 text-sm font-medium text-black bg-white rounded-full hover:bg-white/90 transition-all duration-200"
          >
            Orçamento ↗
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 pb-6 flex flex-col gap-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-white/60 hover:text-white text-sm py-2 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#orcamento"
            onClick={() => setMobileOpen(false)}
            className="px-6 py-2.5 text-sm font-medium text-black bg-white rounded-full text-center hover:bg-white/90 transition-all"
          >
            Orçamento ↗
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
