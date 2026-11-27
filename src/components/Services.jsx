import { Bath, Scissors, Sparkles, Heart } from "lucide-react";
import Reveal from "./Reveal";

const SERVICES = [
  { icon: Bath, title: "Bath & Blow-Dry", desc: "Gentle shampoo, conditioning rinse, and a fluffy dry.", price: "from ₹600", tone: "bg-mint/40" },
  { icon: Scissors, title: "Full Haircut", desc: "Breed-appropriate trim and styling, tidy paws and face.", price: "from ₹1,000", tone: "bg-peach/25" },
  { icon: Sparkles, title: "Spa Treatment", desc: "Teeth brushing, ear cleaning, and a soothing coat mask.", price: "from ₹900", tone: "bg-lilacDeep" },
  { icon: Heart, title: "Nail & Paw Care", desc: "Quick, calm nail trims and paw-pad moisturizing.", price: "from ₹250", tone: "bg-mint/40" },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white rounded-t-[3rem]">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <Reveal className="text-center mb-12">
          <p className="font-display text-peach mb-2">What we do</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl">Grooming Menu</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <div className="h-full rounded-3xl border-2 border-lilacDeep p-7 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <span className={`w-14 h-14 rounded-2xl ${s.tone} flex items-center justify-center mb-5`}>
                  <s.icon size={24} className="text-plum" />
                </span>
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-display font-semibold text-xl">{s.title}</h3>
                  <span className="font-display text-sm text-peachDeep whitespace-nowrap">{s.price}</span>
                </div>
                <p className="font-body text-sm text-plumSoft leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
