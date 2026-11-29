import { Bath, Scissors, Sparkles, Heart } from "lucide-react";
import Reveal from "./Reveal";

const SERVICES = [
  {
    icon: Bath,
    title: "Bath & Blow-Dry",
    desc: "Gentle shampoo, conditioning rinse, and a fluffy dry.",
    price: "from ₹600",
    cardBg: "bg-gradient-to-br from-mint/20 via-white to-white",
    iconBg: "bg-mint/40",
  },
  {
    icon: Scissors,
    title: "Full Haircut",
    desc: "Breed-appropriate trim and styling, tidy paws and face.",
    price: "from ₹1,000",
    cardBg: "bg-gradient-to-br from-peach/15 via-white to-white",
    iconBg: "bg-peach/25",
  },
  {
    icon: Sparkles,
    title: "Spa Treatment",
    desc: "Teeth brushing, ear cleaning, and a soothing coat mask.",
    price: "from ₹900",
    cardBg: "bg-gradient-to-br from-lilacDeep/70 via-white to-white",
    iconBg: "bg-lilacDeep",
  },
  {
    icon: Heart,
    title: "Nail & Paw Care",
    desc: "Quick, calm nail trims and paw-pad moisturizing.",
    price: "from ₹250",
    cardBg: "bg-gradient-to-br from-mint/20 via-white to-white",
    iconBg: "bg-mint/40",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white rounded-t-[3rem] shadow-pastel relative">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <Reveal className="text-center max-w-lg mx-auto mb-14">
          <span className="inline-block font-display text-xs uppercase tracking-wider text-peachDeep bg-peach/15 px-3.5 py-1 rounded-full mb-3">
            What we do
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-3">Grooming Menu</h2>
          <p className="font-body text-plumSoft text-sm sm:text-base">
            Every session includes gentle brushing, ear checks, and plenty of treats.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <div
                className={`group h-full rounded-[2rem] border border-lilacDeep/80 ${s.cardBg} p-7 shadow-sm hover:-translate-y-1.5 hover:shadow-pastel transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <span
                    className={`w-14 h-14 rounded-2xl ${s.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform`}
                  >
                    <s.icon size={24} className="text-plum" />
                  </span>
                  <span className="font-display font-medium text-sm bg-white border border-lilacDeep text-plum px-3.5 py-1.5 rounded-full shadow-sm whitespace-nowrap">
                    {s.price}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-xl mb-2">{s.title}</h3>
                <p className="font-body text-sm text-plumSoft leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}