import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";

function FloatingPaw({ className, delay }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute text-peach/30 ${className}`}
      animate={{ y: [0, -14, 0], rotate: [-8, 8, -8] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      <PawPrint size={40} />
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <FloatingPaw className="top-28 left-[6%] hidden sm:block" delay={0} />
      <FloatingPaw className="top-1/2 right-[4%] hidden sm:block" delay={1} />
      <FloatingPaw className="bottom-10 left-[40%] hidden md:block" delay={2} />

      <div className="max-w-5xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10 items-center relative">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-block font-display text-sm bg-mint/40 text-plum px-4 py-1.5 rounded-full mb-5">
            Gentle, fear-free grooming
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }} className="font-display font-bold text-5xl sm:text-6xl leading-[1.05] mb-5">
            Fresh, fluffy &amp; <span className="text-peach">tail-wagging.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="font-body text-plumSoft text-lg max-w-md mb-8 leading-relaxed">
            Baths, haircuts, and spa days for dogs and cats, done slowly and
            kindly by groomers who adore your pet as much as you do.
          </motion.p>
          <motion.a initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href="#contact" className="inline-block font-display font-medium bg-peach text-white px-8 py-3.5 rounded-full shadow-lg shadow-peach/30 hover:bg-peachDeep transition-colors">
            Book a Groom
          </motion.a>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="aspect-square rounded-[2.5rem] overflow-hidden border-8 border-white shadow-xl">
          <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=900&q=80" alt="Happy freshly groomed dog" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
