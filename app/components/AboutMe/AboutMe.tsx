import React from "react";
import Picture from "../Picture/Picture";
import Highlight from "../Highlight/Highlight";

const AboutMe = () => {
  const containerClass = "flex flex-col md:flex-row items-center justify-center gap-16 md:gap-6 lg:gap-12 px-6 md:px-0"
  const textContainerClass = "w-full flex flex-col items-start justify-start gap-6"

  return (
    <div className="w-full my-12 flex flex-col gap-12 md:gap-24 relative">
      <div className={containerClass}>
        <div className={textContainerClass}>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight"><Highlight>À propos</Highlight> de moi</h2>
          <p className="opacity-80 text-md lg:text-lg">
            On me connaît sous le nom de KF5. Tout a commencé avec un premier PC, GTA V et l’envie de comprendre comment marchaient les serveurs RP.<br />
            <br />
            Depuis, je passe mon temps entre Figma, VS Code et OBS. Je dessine une interface, je la code, je la mets en ligne sur mon serveur, et je la corrige quand quelqu’un trouve le bug avant moi.
          </p>
        </div>

        <div className="lg:mr-[-120px] hidden md:block">
          <Picture
            src="/projects/photo-pdm.jpg"
            description="PDM sur ordinateur et sur téléphone, le site sur lequel je passe le plus de temps"
            width={24}
          />
        </div>
      </div>

      <div className={containerClass}>
        <div className="lg:ml-[-120px]">
          <Picture
            src="/projects/photo-streamify.jpg"
            description="Les alertes de Streamify. PixelKnight n’existe pas, mais merci pour le follow"
            width={24}
            rotate={-3}
            invert
          />
        </div>

        <div className={textContainerClass}>
          <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight"><Highlight>Mes projets</Highlight> et travaux</h2>
          <p className="opacity-80 text-md lg:text-lg">
            Je travaille surtout pour des serveurs GTA RP et des streamers : site de concession, gestion de contrats, panel de webhooks, overlays de stream. Ce sont des outils utilisés tous les jours, donc ils doivent être clairs et rapides.
            <br />
            <br />
            Côté technique, je jongle entre React, TypeScript, Bun et MariaDB. Et quand il me manque un outil, comme une webcam correcte sur mon PC, je le fabrique.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
