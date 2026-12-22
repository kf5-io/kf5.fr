import Image from "next/image";
import Link from "next/link";
import React from "react";

const Detail = ({ title, lead, caption, image, children }: { title: string; lead: string; caption: string; image: string; children: React.ReactNode }) => (
  <div className="w-full h-full p-4 flex gap-4">
    <div className="w-full h-full p-4 flex flex-col gap-4 justify-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="opacity-60">{lead}</p>
      <p>{children}</p>
      <p className="opacity-60 text-sm">{caption}</p>
    </div>
    <div className="w-full h-full relative rounded-xl overflow-hidden">
      <Image src={image} alt="" fill className="object-cover" />
    </div>
  </div>
);

export const SkillsDetailReact = () => (
  <Detail title="React et TypeScript" lead="React sert à construire des interfaces dynamiques. TypeScript ajoute le typage par-dessus, et évite pas mal de surprises." caption="Ici, une fiche véhicule de PDM sur mobile." image="/projects/skill-react.jpg">
    J’utilise les deux tous les jours, sur <Link className="link" href="/projects/pdm">PDM</Link>, <Link className="link" href="/projects/kf-webhooks">KF Webhooks</Link> et <Link className="link" href="/projects/streamify">Streamify</Link>. PDM tourne avec Next.js, les deux autres avec React et Bun.
  </Detail>
);

export const SkillsDetailFigma = () => (
  <Detail title="Figma" lead="Figma est l’outil de référence pour dessiner des interfaces et des prototypes." caption="Ici, la page d’accueil de PDM." image="/projects/skill-figma.jpg">
    Je m’en sers pour poser une idée avant de la coder : structure de la page, composants, couleurs. Ça évite de coder dans le vide et de tout refaire ensuite.
  </Detail>
);

export const SkillsDetailBun = () => (
  <Detail title="Bun, Express et MariaDB" lead="Bun exécute le TypeScript côté serveur, Express gère les routes et MariaDB stocke les données." caption="Ici, le logo de KF Webhooks." image="/projects/skill-bun.jpg">
    Sur <Link className="link" href="/projects/kf-webhooks">KF Webhooks</Link>, le serveur crée les tables tout seul à partir de ce qu’il reçoit, puis envoie chaque événement en direct au navigateur. J’héberge mes sites moi-même, sur un serveur Linux.
  </Detail>
);

export const SkillsDetailSwift = () => (
  <Detail title="Swift" lead="Swift est le langage d’Apple pour les applications iPhone." caption="Ici, l’image de l’iPhone reçue dans AirCam sur Windows." image="/projects/skill-swift.jpg">
    C’est ce que j’utilise pour l’application iPhone d’<Link className="link" href="/projects/aircam">AirCam</Link>, qui filme et envoie l’image au PC. Le côté Windows est en JavaScript, avec Electron.
  </Detail>
);

export const SkillsDetailObs = () => (
  <Detail title="OBS et Twitch" lead="OBS diffuse le live. Tout ce qui s’affiche par-dessus peut être une page web." caption="Ici, un overlay et une alerte de Streamify." image="/projects/skill-obs.jpg">
    Comme je stream, je sais ce qui manque pendant un live. <Link className="link" href="/projects/streamify">Streamify</Link> gère mes alertes, mon chat, mes sondages et mes objectifs, avec un éditeur où l’on déplace les éléments à la souris.
  </Detail>
);
