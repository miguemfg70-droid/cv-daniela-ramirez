import Navbar from "@/components/layout/Navbar";
import FloatingButtons from "@/components/layout/FloatingButtons";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-[#c9973a] selection:text-white">
      <Navbar />
      
      <div className="flex flex-col">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </div>

      <FloatingButtons />
      
      <footer className="py-6 text-center text-sm text-gray-500 border-t border-white/10">
        <p>© {new Date().getFullYear()} Daniela Ramírez. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
