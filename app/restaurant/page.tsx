"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageHero } from "@/components/PageHero";
import { MotionReveal } from "@/components/MotionReveal";
import { RESTAURANT_MENU } from "@/data/farmData";

const MENU_CATEGORIES = [
  "All",
  "Pizza, Chips & Chicken",
  "Drinks & Refreshments",
  "Bar & Alcohol",
] as const;

export default function RestaurantPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredItems =
    activeCategory === "All"
      ? RESTAURANT_MENU
      : RESTAURANT_MENU.filter((item) => item.category === activeCategory);

  return (
    <div className="flex flex-col">
      <PageHero
        title="The Nankhoma Restaurant"
        description="Refuel after a swim, Segway ride, or paintball match with freshly prepared pizza, chicken & chips, chilled drinks, and bar favorites."
        breadcrumb="Restaurant"
        image="/images/bar.jpg"
      />

      {/* Interactive Filter + Visual Menu */}
      <section className="py-16 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Filter Bar */}
          <MotionReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#dce6dd] pb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                Our Menu
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071a11]">
                Food, Drinks &amp; Bar
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {MENU_CATEGORIES.map((cat) => (
                <motion.button
                  key={cat}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#0c2b1d] text-[#facc15]"
                      : "bg-white text-[#1e3a2b] border border-[#dce6dd] hover:bg-[#eef4ee]"
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </MotionReveal>

          {/* Refined Menu Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <MotionReveal
                  key={item.name}
                  layout
                  delay={(idx % 3) * 0.08}
                >
                  <div className="group h-full bg-white rounded-2xl overflow-hidden border border-[#e5ede6] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 space-y-2">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1b5e3f]">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#071a11] leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#3f5949] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#f8faf6] border-t border-[#e5ede6] flex items-center justify-between">
                    <span className="text-base font-extrabold text-[#071a11]">
                      {item.price}
                    </span>
                  </div>
                </div>
                </MotionReveal>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
