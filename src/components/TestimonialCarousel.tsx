import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  title: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Alex Rovira",
    title: "Escritor Best Seller",
    rating: 5.0,
    text: "Hicimos casi un x9 en 2024. Creamos nuevas cuentas publicitarias, nuevas herramientas de email marketing. Invertimos 130.182,45€ y facturamos 943.139,22€ con un proyecto totalmente nuevo.",
  },
  {
    name: "Walter Risso",
    title: "Escritor Best Seller",
    rating: 4.9,
    text: "Hicimos casi un x5 en 2024. El primer lanzamiento invertimos 23.003,41€ y facturamos 199.250,11€, lo que es hacer casi un x9. En el segundo invertimos 43.957,45€ y facturamos 114.431,20€.",
  },
  {
    name: "Andrea Redondo",
    title: "Evento Presencial",
    rating: 5.0,
    text: "Vendió todas las entradas para su evento presencial de 2 días. Creamos un storytelling de contenido, impulsamos con publicidad y generamos audiencias con neuropublicidad.",
  },
  {
    name: "Jardín de las Delicias",
    title: "Festival",
    rating: 4.8,
    text: "Sold out 2019, 2022 y 2023. Conseguimos hacer un soldout de 20.000 entradas, duplicando las ventas. En 2022 más de 40.000 y en 2023 casi 50.000.",
  },
  {
    name: "Vivir de tu Pasión",
    title: "Alejandro Novás",
    rating: 5.0,
    text: "Pasamos de facturar 200K en 2018 a más de 10 millones en los 5 años que estuve en el proyecto. Fui la primera persona que entró en su equipo con la publicidad.",
  },
  {
    name: "Clientes Destacados",
    title: "Portfolio",
    rating: 4.9,
    text: "Festival Ultra, 8Belts, Museo Thyssen, Virginia Hidalgo, CryptoSpain, Antonio G, Maider Tomasena, PabloAndre, Master de Inversores, Adrián Glezz, Ander Aguado y más.",
  },
  {
    name: "Congresos Digitales",
    title: "Organizador",
    rating: 4.8,
    text: "Hemos organizado varios congresos digitales, como el Congreso de Inversores, Congreso Inmo, Congreso Diabetes. Mis clientes han facturado más de 20 millones de € en los últimos 5 años.",
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1.5">
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className="w-4 h-4 fill-primary text-primary"
        />
      ))}
    </div>
    <span className="text-sm font-grotesk font-semibold text-primary">
      {rating.toFixed(1)} / 5.0
    </span>
  </div>
);

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <div
    className="flex-shrink-0 w-[340px] md:w-[400px] rounded-xl p-6 bg-card flex flex-col gap-3"
    style={{
      border: "2px solid transparent",
      borderImage:
        "linear-gradient(135deg, #E8FF00, #F5FF80, #FFFDE6, #F5FF80, #E8FF00) 1",
      boxShadow:
        "0 0 15px rgba(232,255,0,0.15), 0 0 30px rgba(232,255,0,0.05), 0 4px 20px rgba(0,0,0,0.4)",
    }}
  >
    <StarRating rating={testimonial.rating} />
    <div>
      <h4 className="font-grotesk font-bold text-foreground text-base">
        {testimonial.name}
      </h4>
      <p className="text-muted-foreground text-xs font-grotesk uppercase tracking-wider">
        {testimonial.title}
      </p>
    </div>
    <p className="text-muted-foreground text-sm font-grotesk leading-relaxed">
      {testimonial.text}
    </p>
  </div>
);

const TestimonialCarousel = () => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const doubled = [...testimonials, ...testimonials];

  return (
    <section
      ref={ref}
      className="py-12 overflow-hidden"
      style={{
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? "cinematic-fade 1s ease-out forwards" : "none",
      }}
    >
      <div className="relative">
        {/* Left fade */}
        <div
          className="absolute top-0 left-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, hsl(var(--background)) 0%, transparent 100%)",
          }}
        />
        {/* Right fade */}
        <div
          className="absolute top-0 right-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, hsl(var(--background)) 0%, transparent 100%)",
          }}
        />

        <div className="animate-scroll-horizontal flex gap-6 w-max">
          {doubled.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
