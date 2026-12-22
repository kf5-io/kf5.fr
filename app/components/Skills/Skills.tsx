'use client';

import Image from "next/image";
import React, { useState } from "react";
import { AnimatePresence, motion } from 'motion/react';
import clsx from "clsx";
import { SkillsDetailBun, SkillsDetailFigma, SkillsDetailObs, SkillsDetailReact, SkillsDetailSwift } from "./SkillsDetail";

const Skills = () => {
  const skills = [
    {
      slug: "react",
      icon: "/comp-react.svg",
      title: "React & TypeScript",
      type: "Développement front-end",
      component: SkillsDetailReact
    },
    {
      slug: "figma",
      icon: "/comp-figma.svg",
      title: "Figma",
      type: "Design d’interfaces",
      component: SkillsDetailFigma
    },
    {
      slug: "bun",
      icon: "/comp-bun.svg",
      title: "Bun & MariaDB",
      type: "Back-end et bases de données",
      component: SkillsDetailBun
    },
    {
      slug: "swift",
      icon: "/comp-swift.svg",
      title: "Swift",
      type: "Applications iPhone",
      component: SkillsDetailSwift
    },
    {
      slug: "obs",
      icon: "/comp-obs.svg",
      title: "OBS & Twitch",
      type: "Overlays et outils de stream",
      component: SkillsDetailObs
    },
  ];

  const [selectedSkill, setSelectedSkill] = useState<string | null>("react");

  return (
    <div className="w-full mt-2 mb-12 flex-col flex gap-4 px-4 lg:px-0">
      <h2 className="text-4xl lg:text-5xl font-light tracking-tight">Compétences techniques</h2>

      <div className="w-full flex gap-2 flex-col lg:flex-row mt-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.slug}
            className="flex-1"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.1, duration: 0.7, type: 'spring' }}
          >
            <div
              className={clsx("h-full flex p-4 flex-row lg:flex-col items-center justify-start lg:justify-center bg-white border shadow-md rounded-xl gap-4 lg:gap-0 hover:shadow-lg hover:-translate-y-1  transition-all duration-150 cursor-pointer active:scale-95 border-neutral-300",
                selectedSkill === skill.slug ? "lg:border-neutral-400 lg:-translate-y-1" : "lg:hover:border-neutral-400"
              )}
              onClick={() => {
                if (selectedSkill === skill.slug) {
                  setSelectedSkill(null);
                } else {
                  setSelectedSkill(skill.slug);
                }
              }}
            >
              <Image src={skill.icon} alt={skill.title} width={48} height={48} />
              <div className="lg:mt-3 gap-1 flex flex-col items-start lg:items-center">
                <p className="lg:text-center text-lg font-semibold leading-6 tracking-tight">{skill.title}</p>
                <p className="font-sm lg:text-center opacity-60">{skill.type}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div
        className={clsx("hidden lg:block transition-height duration-300", selectedSkill ? "h-112" : "h-1")}
      >
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 0.1, duration: 0.5, type: 'spring' } }}
              exit={{ opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.15, ease: 'easeIn' } }}
              className="h-112 w-full relative bg-white rounded-xl border border-neutral-300 shadow-md"
            >
              <AnimatePresence>
                <motion.div
                  key={selectedSkill}
                  className="w-full h-full absolute h-112"
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 0.1, duration: 0.5, type: 'spring' } }}
                  exit={{ opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.15, ease: 'easeIn' } }}
                >
                  {selectedSkill && (() => {
                    const skill = skills.find(s => s.slug === selectedSkill);
                    if (skill && skill.component) {
                      return <skill.component />;
                    }
                    return null;
                  })()}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
};

export default Skills;
