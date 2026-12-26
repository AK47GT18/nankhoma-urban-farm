"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-[#f8faf6] flex items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-md space-y-3"
      >
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="text-7xl sm:text-8xl font-extrabold tracking-tight text-[#0c2b1d]"
        >
          4
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block text-[#eab308]"
          >
            0
          </motion.span>
          4
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl font-extrabold text-[#071a11]"
        >
          Page not found
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm text-[#3f5949] leading-relaxed"
        >
          The page you are looking for doesn&apos;t exist or another error
          occurred. Go back, or head over to{" "}
          <Link
            href="/"
            className="inline-block font-bold text-[#1b5e3f] transition-transform hover:translate-x-0.5 hover:underline"
          >
            Home
          </Link>
          .
        </motion.p>
      </motion.div>
    </section>
  );
}
