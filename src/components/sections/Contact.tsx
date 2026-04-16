"use client";

import FadeInWhenVisible from "../animations/FadeInWhenVisible";
import { Mail, Phone, ArrowRight } from "lucide-react";

const Linkedin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-white/5 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c9973a] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              ¿Trabajamos <span className="text-[#c9973a]">juntos?</span>
            </h2>
            <p className="text-gray-400 text-lg">Actualmente disponible para nuevos proyectos y oportunidades.</p>
          </div>
        </FadeInWhenVisible>

        <div className="grid md:grid-cols-3 gap-6">
          <FadeInWhenVisible delay={0.2}>
            <a href="mailto:hola@danielaramirez.com" className="flex flex-col items-center p-8 bg-[#0f0e0d] border border-white/10 rounded-2xl hover:border-[#c9973a] hover:-translate-y-2 transition-all group">
              <Mail className="w-10 h-10 text-[#c9973a] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-bold mb-2">Email</h3>
              <p className="text-gray-400 text-sm mb-4">hola@danielaramirez.com</p>
              <span className="text-[#c9973a] text-sm flex items-center font-semibold">Escribir <ArrowRight className="w-4 h-4 ml-1" /></span>
            </a>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.3}>
            <a href="tel:+521234567890" className="flex flex-col items-center p-8 bg-[#0f0e0d] border border-white/10 rounded-2xl hover:border-[#c9973a] hover:-translate-y-2 transition-all group">
              <Phone className="w-10 h-10 text-[#c9973a] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-bold mb-2">Teléfono</h3>
              <p className="text-gray-400 text-sm mb-4">+52 123 456 7890</p>
              <span className="text-[#c9973a] text-sm flex items-center font-semibold">Llamar <ArrowRight className="w-4 h-4 ml-1" /></span>
            </a>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.4}>
            <a href="https://linkedin.com/in/danielaramirez" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-8 bg-[#0f0e0d] border border-white/10 rounded-2xl hover:border-[#c9973a] hover:-translate-y-2 transition-all group">
              <Linkedin className="w-10 h-10 text-[#c9973a] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-bold mb-2">LinkedIn</h3>
              <p className="text-gray-400 text-sm mb-4">/in/danielaramirez</p>
              <span className="text-[#c9973a] text-sm flex items-center font-semibold">Conectar <ArrowRight className="w-4 h-4 ml-1" /></span>
            </a>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  );
}
