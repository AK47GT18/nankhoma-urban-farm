"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { PageHero } from "@/components/PageHero";
import { MotionReveal } from "@/components/MotionReveal";
import { GALLERY_ITEMS } from "@/data/farmData";

const GALLERY_CATEGORIES = [
  "All",
  "Swimming Pool",
  "Adventure",
  "The Farm",
  "Animals",
  "Dining",
  "Events",
];

const ORIENTATION_SPANS: Record<string, string> = {
  portrait: "col-span-1 row-span-2",
  landscape: "col-span-2 row-span-2",
  square: "col-span-2 row-span-3",
};

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    activeCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeCat);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  const currentItem =
    lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  return (
    <div className="flex flex-col">
      <PageHero
        title="Photo & Video Gallery"
        description="Browse our spaces, from the swimming pool and green lawns to paintball, family outings, and celebrations."
        breadcrumb="Gallery"
      />

      {/* Filter & Grid */}
      <section className="py-16 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {GALLERY_CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
                onClick={() => {
                  setActiveCat(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeCat === cat
                    ? "bg-[#0c2b1d] text-[#facc15]"
                    : "bg-white text-[#1e3a2b] border border-[#dce6dd] hover:bg-[#eef4ee]"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </MotionReveal>

          <div className="grid grid-flow-dense grid-cols-2 auto-rows-[110px] gap-4 sm:auto-rows-[220px] sm:gap-5 lg:grid-cols-4 lg:auto-rows-[140px] lg:gap-6 xl:auto-rows-[190px]">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => (
                <MotionReveal
                  key={item.id}
                  layout
                  delay={(idx % 3) * 0.06}
                  className={`h-full ${
                    ORIENTATION_SPANS[item.orientation] ?? "col-span-1 row-span-2"
                  }`}
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative w-full h-full rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden bg-white border border-[#e5ede6] shadow-sm hover:shadow-xl text-left cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/80 via-transparent to-transparent flex flex-col justify-end p-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#facc15]">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    </div>
                  </motion.button>
                </MotionReveal>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox Slider */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <FiX className="w-6 h-6" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08, x: -2 }}
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 w-12 h-12 rounded-full bg-white/15 hover:bg-[#facc15] hover:text-[#071a11] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiChevronLeft className="w-6 h-6" />
            </motion.button>

            <div
              className="max-w-4xl w-full space-y-4 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="w-full max-h-[75vh] object-contain rounded-2xl mx-auto"
                  />
                  <div className="text-white space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#facc15]">
                      {currentItem.category} • {lightboxIndex + 1} / {items.length}
                    </span>
                    <h3 className="text-xl font-extrabold">{currentItem.title}</h3>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08, x: 2 }}
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 w-12 h-12 rounded-full bg-white/15 hover:bg-[#facc15] hover:text-[#071a11] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiChevronRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
