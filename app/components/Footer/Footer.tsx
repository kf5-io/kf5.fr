import React from "react";

import GitHubBlueIcon from "../Icons/GitHubBlue";
import InstagramIcon from "../Icons/Instagram";
import MailIcon from "../Icons/Mail";
import TwitchIcon from "../Icons/Twitch";
import XIcon from "../Icons/X";

interface FooterProps {
  backgroundColor?: string;
}

export default function Footer({ backgroundColor = "var(--background)" }: FooterProps) {
  return (
    <footer className="w-full bg-[#26214D] text-white mh-12 min-w-0  w-full max-w-4xl rounded-2xl lg:rounded-3xl p-10 lg:p-20 gap-10 flex flex-col overflow-hidden">
      <p className="text-white text-4xl lg:text-5xl font-light tracking-tight">Besoin d’échanger autour d’un café ou d’un <span className="text-[#A3C7FF] font-medium">Domino’s</span> ?</p>

      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 max-w-160">
        {/* Sinon Cloudflare masque l'adresse mail derrière un lien /cdn-cgi/ qui répond 404 à Google. */}
        <span hidden dangerouslySetInnerHTML={{ __html: "<!--email_off-->" }} />
        <a href="mailto:contact.kf5pro@gmail.com" className="flex gap-3 items-center hover:text-[#A3C7FF]">
          <MailIcon />
          <p className="font-medium">contact.kf5pro@gmail.com</p>
        </a>
        <span hidden dangerouslySetInnerHTML={{ __html: "<!--/email_off-->" }} />

        <a href="https://twitch.tv/imkf5" target="_blank" rel="noopener noreferrer" className="flex gap-3 items-center hover:text-[#A3C7FF]">
          <TwitchIcon className="w-6 h-6 m-1 text-[#A3C7FF]" />
          <p className="font-medium">Twitch</p>
        </a>

        <a href="https://github.com/kf5-io" target="_blank" rel="noopener noreferrer" className="flex gap-3 items-center hover:text-[#A3C7FF]">
          <GitHubBlueIcon />
          <p className="font-medium">GitHub</p>
        </a>

        <a href="https://x.com/imKF5_" target="_blank" rel="noopener noreferrer" className="flex gap-3 items-center hover:text-[#A3C7FF]">
          <XIcon className="w-6 h-6 m-1 text-[#A3C7FF]" />
          <p className="font-medium">X</p>
        </a>

        <a href="https://instagram.com/matheo.bda" target="_blank" rel="noopener noreferrer" className="flex gap-3 items-center hover:text-[#A3C7FF]">
          <InstagramIcon className="w-6 h-6 m-1 text-[#A3C7FF]" />
          <p className="font-medium">Instagram</p>
        </a>
      </div>

      <p className="text-white/60 text-sm">
        © 2026 KF5, tous droits réservés sur le contenu.<br />
        Site basé sur le <a href="https://github.com/ecnivtwelve/vincelinise.com" target="_blank" rel="noopener noreferrer" className="link-hidden-stale text-white">portfolio open source de Vince Linise</a>, modifié par KF5. Le <a href="https://github.com/kf5-io/kf5.fr" target="_blank" rel="noopener noreferrer" className="link-hidden-stale text-white">code</a> est sous <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener noreferrer" className="link-hidden-stale text-white">licence GPL-3.0</a>.
      </p>

      <p aria-hidden className="serif italic text-center leading-none select-none text-[9rem] md:text-[17rem] -mb-20 md:-mb-40 -mt-4 md:-mt-12" style={{ color: backgroundColor }}>
        KF5
      </p>
    </footer>
  );
}
