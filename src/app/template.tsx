"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 1, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 180,
              damping: 24,
              mass: 0.7,
            }
      }
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}
