"use client";

import { motion } from "framer-motion";

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  className?: string;
}

export function MotionReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: MotionRevealProps) {
  const initialOffset =
    direction === "left"
      ? { x: -40, y: 0 }
      : direction === "right"
      ? { x: 40, y: 0 }
      : { x: 0, y: 24 };

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(8px)", ...initialOffset }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
