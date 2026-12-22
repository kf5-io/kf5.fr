import React from "react";
import ExperienceItem from "./ExperienceItem";

const Experience = () => {
  const experiences = [
    {
      logo: "/icon-pdm.png",
      title: "Patron RP, designer et développeur",
      company: "Premium Deluxe Motorsport",
      location: "FlashFA (GTA RP)",
      date: "22 décembre 2023 à aujourd’hui",
      description:
        <>Je gère la concession en tant que patron RP. J’ai créé son site avec <a className="link" href="https://github.com/Maniak14" target="_blank" rel="noopener noreferrer">Maniak14</a> : catalogue, location, occasions, loterie, et tout l’espace de gestion des employés avec les contrats.</>,
      remote: true,
      link: "https://pdm.kf5.fr"
    },
    {
      logo: "/icon-twitch.svg",
      title: "Streamer et LM FlashFA",
      company: "Twitch",
      location: "Lille (59)",
      date: "près de 17 000 followers",
      description:
        "Je stream sous le nom d’imKF5. Je suis LM sur FlashFA, et je fais des lives modération GTA RP sur le serveur. Je développe aussi Streamify, mon propre panel de contrôle, avec ses alertes et ses overlays.",
      remote: false,
      link: "https://twitch.tv/imkf5"
    },
  ];

  return (
    <div className="w-full pt-24 flex flex-col gap-10 px-4 md:px-6 lg:px-0">
      <h2 className="text-4xl lg:text-5xl font-light tracking-tight">Expériences</h2>

      {experiences.map((experience, index) => (
        <ExperienceItem
          key={experience.company}
          logo={experience.logo}
          title={experience.title}
          company={experience.company}
          location={experience.location}
          date={experience.date}
          description={experience.description}
          remote={experience.remote}
          delay={index * 0.05}
          link={experience.link}
        />
      ))}
    </div>
  )
}

export default Experience;
