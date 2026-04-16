"use client";

import FadeInWhenVisible from "../animations/FadeInWhenVisible";

const experiences = [
  {
    role: "Senior Graphic Designer",
    company: "Studio Creativo Latam",
    date: "2021 - Presente",
    description: "Lidero el equipo de diseño UI/UX para clientes internacionales. Desarrollo de sistemas de diseño, branding estratégico y dirección de arte para campañas digitales."
  },
  {
    role: "UI/UX Designer",
    company: "Agencia BrandFlow",
    date: "2018 - 2021",
    description: "Creación de interfaces web y móviles centradas en el usuario. Colaboración directa con desarrolladores y stakeholders para mejorar las métricas de conversión."
  },
  {
    role: "Diseñadora Gráfica Junior",
    company: "Startup InnovaMX",
    date: "2016 - 2018",
    description: "Diseño de materiales publicitarios, gestión de redes sociales y asistencia en la creación de identidad corporativa para nuevos productos tecnológicos."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeInWhenVisible>
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center md:text-left">
            <span className="text-[#c9973a]">02. </span>Experiencia
          </h2>
        </FadeInWhenVisible>

        <div className="relative border-l border-white/20 ml-4 md:ml-0">
          {experiences.map((exp, index) => (
            <FadeInWhenVisible key={index} delay={index * 0.2} className="mb-12 ml-8 relative pt-2">
              <div className="absolute w-4 h-4 bg-[#c9973a] rounded-full -left-[40px] top-3 shadow-[0_0_10px_rgba(201,151,58,0.8)]"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <span className="text-sm text-[#c9973a] font-mono whitespace-nowrap mt-2 md:mt-0 bg-[#c9973a]/10 px-3 py-1 rounded-full">{exp.date}</span>
              </div>
              
              <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
              <p className="text-gray-300 leading-relaxed">{exp.description}</p>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}
