"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumb: string;
  image?: string;
}

export function PageHero({
  title,
  description,
  breadcrumb,
  image = "/images/view.jpg",
}: PageHeroProps) {
  return (
    <section className="relative bg-[#0c2b1d] text-white py-20 lg:py-24 overflow-hidden">
      <motion.img
        initial={{ scale: 1.08, opacity: 0.15 }}
        animate={{ scale: 1.01, opacity: 0.25 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm sm:text-base text-[#d8e6dc] max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="pt-2 text-xs font-semibold text-[#facc15]"
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          <span className="mx-1.5 text-white/60">&gt;&gt;</span>{" "}
          <span className="text-white">{breadcrumb}</span>
        </motion.div>
      </div>
    </section>
  );
}
