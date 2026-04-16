"use client";

import { motion } from "framer-motion";
import FadeInWhenVisible from "../animations/FadeInWhenVisible";

const badges = ["UI/UX Design", "Branding", "Web Design"];

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6">
      <div className="max-w-6xl w-full mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <div className="flex-1 flex flex-col gap-6 text-center md:text-left">
          <FadeInWhenVisible delay={0.1}>
            <span className="text-[#c9973a] tracking-widest uppercase text-sm font-semibold">Hola, soy</span>
          </FadeInWhenVisible>
          
          <FadeInWhenVisible delay={0.3}>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Daniela <span className="text-[#c9973a]">Ramírez</span>
            </h1>
          </FadeInWhenVisible>
          
          <FadeInWhenVisible delay={0.5}>
            <h2 className="text-2xl md:text-3xl text-gray-400 font-light">
              Diseñadora Gráfica Senior
            </h2>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.7}>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4">
              {badges.map((badge, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          </FadeInWhenVisible>
        </div>

        <FadeInWhenVisible delay={0.5} className="flex-1 flex justify-center md:justify-end">
          <motion.div 
            className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#c9973a]/20 shadow-[0_0_50px_rgba(201,151,58,0.1)]"
            whileHover={{ scale: 1.05, borderColor: "rgba(201, 151, 58, 0.5)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-gray-600">
              {/* Aquí va la foto: <img src="/daniel-photo.jpg" alt="Daniela Ramírez" className="w-full h-full object-cover" /> */}
              <span>[Foto Circular]</span>
            </div>
          </motion.div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
