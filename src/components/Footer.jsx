import { PawPrint } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-plum text-white py-10 rounded-t-[2.5rem]">
      <div className="max-w-5xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-display flex items-center gap-2.5 text-lg">
          <span className="w-8 h-8 rounded-full bg-peach/20 flex items-center justify-center">
            <PawPrint size={16} className="text-peach" />
          </span>
          <span>Happy Paws Grooming</span>
        </div>
        <p className="font-body text-xs text-white/65">
          &copy; {new Date().getFullYear()} Happy Paws. Made with love for pets.
        </p>
      </div>
    </footer>
  );
}