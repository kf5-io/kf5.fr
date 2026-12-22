'use client';

import { Button } from "../Button/Button";
import GridIcon from "../Icons/Grid";
import GitHubIcon from "../Icons/GitHub";
import TwitchIcon from "../Icons/Twitch";
import Image from "next/image";
import User from "./User";

import { motion } from "motion/react"

import Highlight from "../Highlight/Highlight";

const online = [
  { name: "PDM", icon: "/icon-pdm.png", href: "https://pdm.kf5.fr" },
  { name: "KF Webhooks", icon: "/icon-kfwebhooks.png", href: "https://kfwebhooks.kf5.fr" },
  { name: "Streamify", icon: "/icon-streamify.png", href: "https://streamify.kf5.fr" },
];

export default function Hero() {
  const initialAnimation = { scale: 0.9, opacity: 0, translateY: 40 }
  const finalAnimation = { scale: 1, opacity: 1, translateY: 0 }
  const transition = { type: 'spring', duration: 0.9, bounce: 0.5 } as const

  return (
    <div className="w-full items-center justify-center flex flex-col gap-5 max-w-2xl">

      <User />

      <motion.h1
        initial={initialAnimation}
        animate={finalAnimation}
        transition={{ ...transition, delay: 0.1 }}
        className="text-3xl md:text-[2.5rem] tracking-tight leading-[2.8rem] md:leading-[2.9rem] text-center mt-[-10px]">
        Enchanté, moi c&apos;est <span className="whitespace-nowrap"><Highlight delay={0.2}>KF5</Highlight>,</span><br />
        <Highlight delay={0.5} className="vl-light">designer</Highlight> d&apos;interfaces & développeur
      </motion.h1>

      <motion.p
        className="text-center"
        initial={initialAnimation}
        animate={finalAnimation}
        transition={{ ...transition, delay: 0.2 }}
      >
        Je dessine des interfaces et je les code en React et TypeScript. Je fais surtout des outils pour les streamers et des sites pour <strong className="font-semibold text-(--primary)">FlashFA</strong>, un serveur GTA RP, depuis Lille. À côté, je stream sur <a className="link" href="https://twitch.tv/imkf5" target="_blank" rel="noopener noreferrer">Twitch</a>.
      </motion.p>

      <motion.div
        className="flex gap-2"
      >
        <motion.div
          initial={initialAnimation}
          animate={finalAnimation}
          transition={{ ...transition, delay: 0.35 }}
          className="hidden md:block"
        >
          <Button variant="outlined" leading={<GridIcon />}
            href="/projects">Projets</Button>
        </motion.div>

        <motion.div
          initial={initialAnimation}
          animate={finalAnimation}
          transition={{ ...transition, delay: 0.3 }}
        >
          <Button leading={<TwitchIcon className="w-5 h-5" />} href="https://twitch.tv/imkf5" target="_blank">Ma chaîne Twitch</Button>
        </motion.div>

        <motion.div
          initial={initialAnimation}
          animate={finalAnimation}
          transition={{ ...transition, delay: 0.35 }}
        >
          <Button href="https://github.com/kf5-io" target="_blank" variant="outlined" leading={<GitHubIcon className="w-6 h-6" />}>GitHub</Button>
        </motion.div>
      </motion.div>

      <div className="flex gap-4 flex-col items-center mt-2">
        <motion.div
          initial={initialAnimation}
          animate={finalAnimation}
          transition={{ ...transition, delay: 0.4 }}
        >
          <motion.p
            className="opacity-60"
          >
            En ligne en ce moment
          </motion.p>
        </motion.div>
        <motion.div
          className="flex gap-4 md:gap-8 items-center"
          initial={initialAnimation}
          animate={finalAnimation}
          transition={{ ...transition, delay: 0.5 }}
        >
          {online.map((site) => (
            <a key={site.name} href={site.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
              <Image src={site.icon} alt="" width={28} height={28} className="rounded-lg" />
              <span className="font-semibold text-sm md:text-lg tracking-tight whitespace-nowrap">{site.name}</span>
            </a>
          ))}
        </motion.div>
      </div>

    </div>
  );
}
