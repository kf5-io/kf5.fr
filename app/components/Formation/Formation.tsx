import React from "react";
import FormationItem from "./FormationItem";

type FormationData = {
  icon: string;
  year: string;
  establishment: string;
  city: string;
  title: string;
  subtitle: string;
  specificity: string;
  description: string;
};

// À remplir : la section apparaît dès qu'il y a une formation ici.
const formations: FormationData[] = [];

const Formation = () => {
  if (formations.length === 0) return null;

  return (
    <div className="w-full pt-24 flex flex-col gap-10 px-4 md:px-6 lg:px-0">
      <h2 className="text-4xl lg:text-5xl font-light tracking-tight">Ma formation</h2>

      <div className="flex flex-col md:flex-row gap-8 px-1">
        {formations.map((formation, index) => (
          <React.Fragment key={formation.establishment}>
            {index > 0 && <div className="h-0.5 md:h-auto md:w-0.5 bg-neutral-300" />}
            <FormationItem
              icon={formation.icon}
              year={formation.year}
              establishment={formation.establishment}
              city={formation.city}
              title={formation.title}
              subtitle={formation.subtitle}
              specificity={formation.specificity}
              description={formation.description}
              delay={index * 0.1}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default Formation;
