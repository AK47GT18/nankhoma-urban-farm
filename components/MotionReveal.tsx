"use client";

import { motion } from "framer-motion";

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  className?: string;
  layout?: boolean;
}

export function MotionReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  layout = false,
}: MotionRevealProps) {
  const initialOffset =
    direction === "left"
      ? { x: -40, y: 0 }
      : direction === "right"
      ? { x: 40, y: 0 }
      : { x: 0, y: 24 };

  return (
    <motion.div
      layout={layout}
      initial={{ opacity: 0, filter: "blur(6px)", ...initialOffset }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
