"use client";

import FadeInWhenVisible from "../animations/FadeInWhenVisible";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Licenciatura en Diseño Gráfico",
    institution: "Universidad Nacional",
    date: "2012 - 2016",
    details: "Especialización en identidad visual y diseño multimedia. Graduada con honores."
  },
  {
    degree: "Master en Diseño de Interfaces (UI/UX)",
    institution: "Instituto de Arte y Tecnología",
    date: "2018 - 2019",
    details: "Enfoque en arquitectura de información, accesibilidad y prototipado interactivo."
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeInWhenVisible>
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center md:text-left">
            <span className="text-[#c9973a]">04. </span>Educación
          </h2>
        </FadeInWhenVisible>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <FadeInWhenVisible key={index} delay={index * 0.2} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#c9973a] transition-all group">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-gray-800 to-black border border-[#c9973a]/30 flex items-center justify-center text-[#c9973a] group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#c9973a] bg-[#c9973a]/10 px-2 py-1 rounded-full mb-3 inline-block">{edu.date}</span>
                  <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                  <h4 className="text-sm text-gray-400 mb-4">{edu.institution}</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">{edu.details}</p>
                </div>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}
