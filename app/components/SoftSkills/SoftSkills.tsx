'use client';

import React from "react";
import { motion } from 'motion/react';
import { Papicons } from '@getpapillon/papicons';


const SoftSkills = () => {
  const softskills = [
    {
      icon: "palette",
      title: "Sens du détail",
      description: "Un pixel de travers, une animation trop lente : je le vois. Je soigne les interfaces jusqu’aux petites interactions."
    },
    {
      icon: "gears",
      title: "Autonomie",
      description: "Je monte mes projets de A à Z : maquette, code, base de données, serveur. Quand je bloque, je cherche jusqu’à comprendre."
    },
    {
      icon: "grades",
      title: "Communication",
      description: "Le stream m’a appris à parler clairement, à écouter une communauté et à expliquer ce que je fais pendant que je le fais."
    },
    {
      icon: "pie",
      title: "Organisation",
      description: "Entre les lives et plusieurs sites en ligne en même temps, je priorise, je découpe et je livre par étapes."
    },
  ];

  return (
    <div className="w-full mt-24 flex-col flex gap-8 px-6 lg:px-0">
      <h2 className="text-4xl lg:text-5xl font-light tracking-tight">Soft-skills</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
        {softskills.map((skill, index) => (
          <motion.div
            key={index}
            className="w-full flex flex-col gap-2"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.05, duration: 0.5, type: 'spring' }}
          >
            <div className="flex items-center gap-2">
              <Papicons name={skill.icon} />
              <h3 className="text-xl font-semibold">{skill.title}</h3>
            </div>
            <p className="opacity-70 leading-relaxed">
              {skill.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
};

export default SoftSkills;
