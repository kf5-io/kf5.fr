'use client';

import React from "react";
import ProjectCard from "./ProjectCard";
import { motion } from "motion/react";

const Projects = () => {
  const initialAnimation = { scale: 0.9, opacity: 0, translateY: 40 }
  const finalAnimation = { scale: 1, opacity: 1, translateY: 0 }
  const transition = { type: 'spring', duration: 0.9, bounce: 0.5 } as const

  return (
    <div className="flex flex-col lg:flex-row gap-2 my-16 w-full lg:w-[136%] max-w-[calc(100vw-20px)]">
      <motion.div
        initial={initialAnimation}
        animate={finalAnimation}
        transition={{ ...transition, delay: 0.4 }}
        className="w-full"
      >
        <ProjectCard
          icon="/icon-pdm.png"
          banner="/projects/pdm-accueil.jpg"
          name="Premium Deluxe Motorsport"
          title="La concession de Flash Fa, du catalogue aux contrats"
          type="GTA RP"
          info="Design et développement Next.js"
          href="/projects/pdm"
        />
      </motion.div>
      <motion.div
        initial={initialAnimation}
        animate={finalAnimation}
        transition={{ ...transition, delay: 0.45 }}
        className="w-full"
      >
        <ProjectCard
          icon="/icon-kfwebhooks.png"
          banner="/projects/kfwebhooks-carte.jpg"
          name="KF Webhooks"
          title="Un panel qui reçoit et range les webhooks en direct"
          type="Outil"
          info="Développement React et Bun"
          href="/projects/kf-webhooks"
        />
      </motion.div>
      <motion.div
        initial={initialAnimation}
        animate={finalAnimation}
        transition={{ ...transition, delay: 0.5 }}
        className="w-full"
      >
        <ProjectCard
          icon="/icon-streamify.png"
          banner="/projects/streamify-alertes.jpg"
          name="Streamify"
          title="Le panel Twitch et les overlays OBS que je voulais"
          type="Projet perso"
          info="Design et développement React"
          href="/projects/streamify"
        />
      </motion.div>
    </div>
  );
};

export default Projects;
