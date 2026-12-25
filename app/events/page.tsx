"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiCalendar, FiClock } from "react-icons/fi";
import { PageHero } from "@/components/PageHero";
import { MotionReveal } from "@/components/MotionReveal";
import { EVENT_POSTS } from "@/data/farmData";

const EVENT_CATEGORIES = [
  "All",
  "Upcoming",
  "Family & Kids",
  "Corporate",
  "Music & Dining",
] as const;

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredPosts =
    activeCategory === "All"
      ? EVENT_POSTS
      : EVENT_POSTS.filter((p) => p.category === activeCategory);

  return (
    <div className="flex flex-col">
      <PageHero
        title="Events & Happenings"
        description="Stay up to date with upcoming weekend specials, corporate team-building days, and family celebrations at Nankhoma Urban Farm."
        breadcrumb="Events"
        image="/images/event.jpg"
      />

      <section className="py-16 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Filter Bar */}
          <MotionReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#dce6dd] pb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                Events Board
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071a11]">
                Latest &amp; Upcoming Events
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {EVENT_CATEGORIES.map((cat) => (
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

          {/* Editorial Event Cards (3-column compact grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, idx) => (
                <MotionReveal
                  key={post.id}
                  layout
                  delay={(idx % 3) * 0.08}
                >
                  <Link
                    href={`/events/${post.id}`}
                    className="group h-full bg-white rounded-2xl overflow-hidden border border-[#e5ede6] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                  <div>
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/60 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 bg-[#facc15] text-[#071a11] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#1b5e3f]">
                        <span className="inline-flex items-center gap-1">
                          <FiCalendar /> {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FiClock /> {post.time}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#071a11] group-hover:text-[#1b5e3f] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#3f5949] leading-relaxed line-clamp-2">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-[#0c2b1d]">
                    <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                      Read Event Details <FiArrowUpRight className="w-4 h-4 text-[#1b5e3f]" />
                    </span>
                  </div>
                  </Link>
                </MotionReveal>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
