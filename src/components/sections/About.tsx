"use client";

import FadeInWhenVisible from "../animations/FadeInWhenVisible";
import { Briefcase, FolderKanban, Users, MapPin } from "lucide-react";

const stats = [
  { icon: <Briefcase className="w-6 h-6 text-[#c9973a]" />, label: "Años de Exp.", value: "8+" },
  { icon: <FolderKanban className="w-6 h-6 text-[#c9973a]" />, label: "Proyectos Completados", value: "150+" },
  { icon: <Users className="w-6 h-6 text-[#c9973a]" />, label: "Clientes Felices", value: "45+" },
  { icon: <MapPin className="w-6 h-6 text-[#c9973a]" />, label: "País Base", value: "México" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white/5 border-t border-white/10">
      <div className="max-w-4xl mx-auto text-center md:text-left flex flex-col items-center">
        <FadeInWhenVisible>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            <span className="text-[#c9973a]">01. </span>Sobre mí
          </h2>
        </FadeInWhenVisible>

        <FadeInWhenVisible delay={0.2}>
          <p className="text-lg text-gray-300 leading-relaxed mb-12 text-center max-w-3xl">
            Soy una Diseñadora Gráfica apasionada por crear experiencias visuales memorables y funcionales. Mi enfoque combina estrategia y creatividad para desarrollar identidades de marca que conectan genuinamente con el usuario. Siempre en búsqueda de transformar ideas complejas en interfaces intuitivas y atractivas.
          </p>
        </FadeInWhenVisible>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
          {stats.map((stat, index) => (
            <FadeInWhenVisible key={index} delay={0.3 + index * 0.1} className="flex flex-col items-center p-6 bg-[#0f0e0d] rounded-2xl border border-white/5 hover:border-[#c9973a]/50 transition-colors">
              <div className="mb-4 p-3 bg-white/5 rounded-full">{stat.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}
