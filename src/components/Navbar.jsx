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
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-lilac/95 backdrop-blur shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-5xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-peach flex items-center justify-center">
            <PawPrint size={18} className="text-white" />
          </span>
          <span className="font-display font-semibold text-xl">Happy Paws</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="font-body font-semibold text-sm text-plumSoft hover:text-plum transition-colors">{l.label}</a>
          ))}
          <a href="#contact" className="font-display font-medium text-sm bg-plum text-white px-5 py-2.5 rounded-full hover:bg-peach transition-colors">Book a Groom</a>
        </div>

        <button onClick={() => setOpen((v) => !v)} className="md:hidden" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="md:hidden overflow-hidden bg-lilac">
            <div className="px-5 py-5 flex flex-col gap-4">
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-body font-semibold text-sm text-plumSoft">{l.label}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="font-display font-medium text-sm bg-plum text-white px-5 py-3 rounded-full text-center">Book a Groom</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
