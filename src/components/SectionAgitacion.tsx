import { useScrollReveal } from "@/hooks/useScrollReveal";

const SectionAgitacion = () => {
  const { ref } = useScrollReveal(0.05);
  return <section ref={ref} className="hidden" />;
};

export default SectionAgitacion;
