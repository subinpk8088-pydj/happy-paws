import { PawPrint } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-plum text-white py-8">
      <div className="max-w-5xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-display flex items-center gap-2 text-lg"><PawPrint size={18} className="text-peach" /> Happy Paws Grooming</p>
        <p className="font-body text-xs text-white/60">&copy; {new Date().getFullYear()} Happy Paws. Made with love for pets.</p>
      </div>
    </footer>
  );
}
