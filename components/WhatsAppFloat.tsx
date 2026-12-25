"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export function WhatsAppFloat() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.05, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-5 right-5 z-40"
    >
      <motion.span
        aria-hidden="true"
        animate={{ scale: [1, 1.35], opacity: [0.45, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 rounded-full bg-[#facc15]"
      />
      <motion.div
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 380, damping: 20 }}
      >
        <Link
          href="/visit#enquire"
          aria-label="Enquire or Chat on WhatsApp"
          className="relative flex items-center gap-2 bg-[#13442e] hover:bg-[#0c2b1d] text-white border-2 border-[#facc15] px-4 py-3 rounded-full shadow-xl transition-colors"
        >
          <FaWhatsapp className="w-5 h-5 text-[#facc15]" />
          <span className="text-xs font-bold hidden sm:inline">Enquire Now</span>
        </Link>
      </motion.div>
    </motion.div>
  );
}
