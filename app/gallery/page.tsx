"use client";

import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { GALLERY_ITEMS } from "@/data/farmData";

const GALLERY_CATEGORIES = [
  "All",
  "Swimming Pool",
  "The Farm",
  "Family Visits",
  "Animals",
  "Events",
];

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState("All");

  const items =
    activeCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeCat);

  return (
    <div className="flex flex-col">
      <PageHero
        title="Photo & Video Gallery"
        description="Browse our spaces—from the swimming pool and green lawns to paintball, family outings, and celebrations."
        breadcrumb="Gallery"
      />

      {/* Filter & Grid */}
      <section className="py-16 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeCat === cat
                    ? "bg-[#0c2b1d] text-[#facc15]"
                    : "bg-white text-[#1e3a2b] border border-[#dce6dd] hover:bg-[#eef4ee]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden bg-white border border-[#e5ede6] shadow-sm aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/80 via-transparent to-transparent flex flex-col justify-end p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#facc15]">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
