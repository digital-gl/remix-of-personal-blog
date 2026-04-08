const Footer = () => {
  return (
    <footer
      className="px-6 md:px-12 lg:px-16 py-8"
      style={{ backgroundColor: "#000", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <p className="text-white/20 text-xs">
          &copy; {new Date().getFullYear()} Agência Veja. Todos os direitos reservados.
        </p>
        <p className="text-white/12 text-[10px] uppercase tracking-widest hidden sm:block">
          Premium Digital Experience
        </p>
      </div>
    </footer>
  );
};

export default Footer;
