
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full min-h-screen bg-lilac text-plum overflow-x-clip">
      <Navbar />
      <main className="w-full">
        <Hero />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
