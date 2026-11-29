import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, PawPrint } from "lucide-react";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-3 md:pt-4 pointer-events-none">
      <nav
        className={`pointer-events-auto max-w-5xl mx-auto px-5 md:px-7 h-16 rounded-full flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-pastel border border-white/80"
            : "bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-peach to-peachDeep flex items-center justify-center shadow-sm group-hover:rotate-12 transition-transform">
            <PawPrint size={18} className="text-white" />
          </span>
          <span className="font-display font-semibold text-xl tracking-tight text-plum">
            Happy Paws
          </span>
        </a>

        <div className="hidden md:flex items-center gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body font-bold text-sm text-plumSoft hover:text-plum hover:bg-lilacDeep/60 px-4 py-2 rounded-full transition-all"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 font-display font-medium text-sm bg-plum text-white px-5 py-2.5 rounded-full hover:bg-peach shadow-sm hover:shadow-glow transition-all"
          >
            Book a Groom
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden w-10 h-10 rounded-full bg-white/70 flex items-center justify-center text-plum"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -8 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto md:hidden max-w-5xl mx-auto mt-2 overflow-hidden bg-white/95 backdrop-blur-xl rounded-3xl shadow-pastel border border-white"
          >
            <div className="px-6 py-5 flex flex-col gap-3">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-body font-bold text-base text-plumSoft hover:text-plum py-1"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 font-display font-medium text-sm bg-plum text-white px-5 py-3 rounded-full text-center shadow-sm"
              >
                Book a Groom
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}