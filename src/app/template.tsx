"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";
import { EASE_PREMIUM } from "@/lib/motionTokens";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0.96, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: EASE_PREMIUM }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
