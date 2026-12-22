'use client';

import React from "react";
import { motion } from "motion/react"

const Nord = () => {
  return (
    <div className="aspect-square relative -mr-16">
      <img src={"/nord.svg"} alt="" className="w-full h-full absolute dark:opacity-15" />

      <div
        className="absolute left-[60.6%] top-[24.7%] flex flex-col gap-0"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={55}
          height={93}
          fill="none"
          style={{ overflow: "visible" }}
        >
          <motion.rect
            width={20}
            height={20}
            x={4}
            y={4}
            stroke="#0054DB"
            strokeOpacity={0.2}
            strokeWidth={8}
            rx={10}
            animate={{
              scale: [0, 1.5],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 2, ease: "easeInOut", times: [0, 0.7, 1], repeat: Infinity }}
          />
          <motion.rect
            width={14}
            height={14}
            x={7}
            y={7}
            fill="#0054DB"
            stroke="#fff"
            strokeWidth={2}
            rx={7}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, ease: "easeInOut", times: [0, 0.5, 1], repeat: Infinity }}
          />
          <motion.path
            stroke="var(--foreground)"
            strokeLinecap="round"
            strokeWidth={3}
            d="M18.308 38.886c.055.268.254.892.706 2.161.66 1.85 3.369 7.483 7.234 14.967 2.186 4.232 4.55 7.186 7.387 10.58 2.606 3.119 6.577 6.355 10.476 9.58 3.645 2.685 5.876 4.47 6.691 5.181.408.333.803.607 1.75 1.245"
            initial={{ pathOffset: 1, pathLength: 1, opacity: 0 }}
            whileInView={{ pathOffset: 0, opacity: 1 }}
            transition={{
              pathOffset: { duration: 0.3, delay: 0.1 },
              opacity: { duration: 0.01, delay: 0.1 }
            }}
          />
          <motion.path
            stroke="var(--foreground)"
            strokeLinecap="round"
            strokeWidth={3}
            d="M13.592 55.154c.19-.633 1.563-3.663 2.591-6.814 2-6.123 1.918-7.943 2.406-9.162.64-1.595 3.281 2.387 5.744 4.808 1.641 1.613 3.615 2.736 5.034 3.766.78.516 1.627.98 2.425 1.36.369.187.665.363.97.544"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 0.5, delay: 0.5 },
              opacity: { duration: 0.01, delay: 0.5 }
            }}
          />
        </svg>

        <motion.p
          className="text-md font-semibold ml-10"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.6, type: "spring" }}
        >
          j’habite ici 🏠
        </motion.p>

        <motion.p
          className="text-sm mt-[-3px] ml-10"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 0.6, x: 0 }}
          transition={{ duration: 0.7, delay: 0.7, type: "spring" }}
        >
          (à Lille)
        </motion.p>
      </div>
    </div>
  );
};


export default Nord;
