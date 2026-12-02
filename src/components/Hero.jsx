
import { motion } from "framer-motion";
import { PawPrint, Sparkles, Heart } from "lucide-react";

function FloatingPaw({ className, delay }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute text-peach/25 ${className}`}
      animate={{ y: [0, -14, 0], rotate: [-8, 8, -8] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      <PawPrint size={38} />
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      {/* Soft ambient pastel blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-96 h-96 bg-mint/25 rounded-full blur-3xl pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute top-24 -right-24 w-[28rem] h-[28rem] bg-peach/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Floating paws */}
      <FloatingPaw
        className="top-28 left-[6%] hidden sm:block"
        delay={0}
      />

      <FloatingPaw
        className="top-1/2 right-[4%] hidden sm:block"
        delay={1}
      />

      <FloatingPaw
        className="bottom-10 left-[42%] hidden md:block"
        delay={2}
      />

      {/* Full-width container */}
      <div className="w-full max-w-none mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative">

        {/* Left Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 font-display text-sm bg-white/80 backdrop-blur-md border border-white text-plum px-4 py-1.5 rounded-full shadow-sm mb-6"
          >
            <Sparkles size={14} className="text-peach" />
            <span>Gentle, fear-free grooming</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.06] tracking-tight mb-5"
          >
            Fresh, fluffy &amp;{" "}
            <span className="bg-gradient-to-r from-peach to-peachDeep bg-clip-text text-transparent">
              tail-wagging.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-body text-plumSoft text-lg lg:text-xl max-w-xl mb-8 leading-relaxed"
          >
            Baths, haircuts, and spa days for dogs and cats, done slowly and
            kindly by groomers who adore your pet as much as you do.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="font-display font-medium bg-gradient-to-r from-peach to-peachDeep text-white px-8 py-3.5 rounded-full shadow-glow hover:opacity-95 transition-opacity"
            >
              Book a Groom
            </motion.a>

            <a
              href="#services"
              className="font-display font-medium bg-white/75 backdrop-blur-sm border border-white text-plum px-6 py-3.5 rounded-full hover:bg-white transition-colors"
            >
              View Menu
            </a>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative w-full max-w-[650px] mx-auto"
        >
          {/* Decorative offset backdrop */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.75rem] bg-gradient-to-tr from-mint/40 via-lilacDeep to-peach/30 -rotate-2"
          />

          <div className="relative aspect-square rounded-[2.5rem] overflow-hidden border-[6px] border-white shadow-pastel">
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=900&q=80"
              alt="Happy freshly groomed dog"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating glass badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-4 -left-3 sm:-left-6 bg-white/90 backdrop-blur-md border border-white px-4 py-3 rounded-2xl shadow-pastel flex items-center gap-3"
          >
            <span className="w-10 h-10 rounded-xl bg-mint/35 flex items-center justify-center text-plum">
              <Heart size={18} className="fill-peach text-peach" />
            </span>

            <div>
              <p className="font-display font-semibold text-sm text-plum leading-tight">
                100% Cage-Free
              </p>
              <p className="font-body text-xs text-plumSoft">
                One-on-one calm care
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
