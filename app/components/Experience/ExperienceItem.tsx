'use client';

import Image from "next/image";
import React from "react";
import { motion } from 'motion/react';

const ExperienceItem = ({
  logo,
  title,
  company,
  location,
  date,
  description,
  remote,
  delay,
  link
}: {
  logo?: string;
  title?: string;
  company?: string;
  location?: string;
  date?: string;
  description?: React.ReactNode;
  remote?: boolean;
  delay?: number;
  link?: string;
}) => {
  return (
    <motion.div
      className="flex flex-row gap-4"
      initial={{ scale: 0.95, y: 50, opacity: 0 }}
      whileInView={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: 'spring', duration: 0.9, delay }}
    >
      {logo &&
        <Image src={logo} alt="" width={56} height={56} className="w-[56px] h-[56px] rounded-lg border border-neutral-300 shadow-sm" />
      }

      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-md font-semibold"><a className="link-hidden" href={link} target="_blank" rel="noopener noreferrer">{company}</a><span className="opacity-60 font-normal">{remote ? ", à distance pour " : ", à "}</span>{location}</p>
        <p className="opacity-60">{date}</p>
        <p className="mt-3">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export default ExperienceItem;