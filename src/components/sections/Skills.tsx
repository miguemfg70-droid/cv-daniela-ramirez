"use client";

import FadeInWhenVisible from "../animations/FadeInWhenVisible";
import { motion } from "framer-motion";

const skills = [
  { name: "Figma", percentage: 95 },
  { name: "Illustrator", percentage: 90 },
  { name: "Photoshop", percentage: 85 },
  { name: "Webflow", percentage: 75 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white/5 border-y border-white/10">
      <div className="max-w-4xl mx-auto">
        <FadeInWhenVisible>
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center md:text-left">
            <span className="text-[#c9973a]">03. </span>Habilidades
          </h2>
        </FadeInWhenVisible>

        <div className="grid gap-8">
          {skills.map((skill, index) => (
            <FadeInWhenVisible key={index} delay={index * 0.15}>
              <div className="mb-2 flex justify-between">
                <span className="font-semibold text-white tracking-wide">{skill.name}</span>
                <span className="text-[#c9973a] font-mono">{skill.percentage}%</span>
              </div>
              <div className="h-4 w-full bg-black rounded-full overflow-hidden border border-white/10 p-0.5">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#c9973a]/50 to-[#c9973a] rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1.5, delay: 0.2 + (index * 0.1) }}
                />
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}
