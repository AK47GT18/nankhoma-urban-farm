"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheck, FiClock, FiShield, FiUsers } from "react-icons/fi";
import { PageHero } from "@/components/PageHero";
import { MotionReveal } from "@/components/MotionReveal";
import { ACTIVITIES, PACKAGES, EVENT_PACKAGES } from "@/data/farmData";

const CATEGORIES = [
  "All",
  "Water & Pool",
  "Family & Kids",
  "Scenery & Photo",
  "Animals & Nature",
] as const;

export default function ExperiencesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredActivities =
    selectedCategory === "All"
      ? ACTIVITIES
      : ACTIVITIES.filter((a) => a.category === selectedCategory);

  return (
    <div className="flex flex-col">
      <PageHero
        title="Activities &amp; Team Building"
        description="Explore our outdoor adventure activities, swimming pool, farm animal encounters, sculpting, admission packages, and corporate team-building events—all in one place."
        breadcrumb="Activities"
      />

      {/* Activities Catalogue (Full-Width Alternating Sections) */}
      <section id="activities" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-[#071a11]">
                Activities Catalogue
              </h2>
              <p className="text-sm text-[#3f5949] mt-1">
                Filter by experience type to plan your day.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#0c2b1d] text-[#facc15]"
                      : "bg-[#f8faf6] text-[#1e3a2b] border border-[#dce6dd] hover:bg-[#eef4ee]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          {filteredActivities.map((act, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={act.id}
                className={`py-14 ${
                  idx % 2 === 0 ? "bg-[#f8faf6]" : "bg-white"
                }`}
              >
                <MotionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative h-80 sm:h-96 rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-lg">
                      <img
                        src={act.image}
                        alt={act.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-5 left-5 bg-[#071a11]/85 backdrop-blur-sm text-[#facc15] text-xs font-bold px-4 py-1.5 rounded-full">
                        {act.category}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
                      {act.title}
                    </h3>
                    <p className="text-base text-[#3f5949] leading-relaxed">
                      {act.description}
                    </p>

                    <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-[#1e3a2b] pt-1">
                      <span className="inline-flex items-center gap-1.5 bg-white border border-[#dce6dd] px-4 py-2 rounded-full">
                        <FiUsers className="text-[#1b5e3f]" /> {act.ageRequirement}
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-white border border-[#dce6dd] px-4 py-2 rounded-full">
                        <FiClock className="text-[#1b5e3f]" /> {act.duration}
                      </span>
                    </div>

                    <p className="text-xs text-[#3f5949] flex items-start gap-2">
                      <FiShield className="text-[#1b5e3f] shrink-0 mt-0.5" />
                      <span>{act.safetyNote}</span>
                    </p>

                    <div className="pt-4 border-t border-[#dce6dd] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-sm font-bold text-[#1b5e3f]">
                        {act.priceNote}
                      </span>
                      <Link
                        href="/visit#enquire"
                        className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] text-sm font-bold px-6 py-3 rounded-full transition-colors shadow-sm"
                      >
                        Enquire <FiArrowUpRight />
                      </Link>
                    </div>
                  </div>
                </MotionReveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Packages & Pricing */}
      <section id="packages" className="py-20 bg-[#071a11] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#facc15] bg-[#13442e] px-4 py-1.5 rounded-full">
              Packages &amp; Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Admission &amp; Group Packages
            </h2>
            <p className="text-sm text-[#b9cfc0]">
              Gate admission and swimming pool access are displayed separately so
              you know exactly what is covered. Confirm current MK rates with
              our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGES.map((pkg, idx) => (
              <MotionReveal key={pkg.id} delay={idx * 0.1}>
                <div
                  className={`h-full rounded-3xl p-8 flex flex-col justify-between ${
                    pkg.highlighted
                      ? "bg-[#facc15] text-[#071a11] shadow-2xl"
                      : "bg-[#0c2b1d] text-white border border-white/10"
                  }`}
                >
                <div>
                  {pkg.badge && (
                    <span className="inline-block bg-[#071a11] text-[#facc15] text-[11px] font-bold uppercase px-3 py-1 rounded-full mb-4">
                      {pkg.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-extrabold">{pkg.name}</h3>
                  <p
                    className={`text-sm mt-1 ${
                      pkg.highlighted ? "text-[#1e3a2b]" : "text-[#b9cfc0]"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                  <div className="my-6 pb-6 border-b border-current/15">
                    <span className="text-3xl font-extrabold">{pkg.price}</span>
                    <span className="text-sm opacity-80 ml-1">{pkg.unit}</span>
                  </div>
                  <ul className="space-y-3 text-sm mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <FiCheck
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.highlighted ? "text-[#071a11]" : "text-[#facc15]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/visit#enquire"
                  className={`w-full text-center font-bold py-3.5 rounded-full transition-colors ${
                    pkg.highlighted
                      ? "bg-[#071a11] text-white hover:bg-[#13442e]"
                      : "bg-[#facc15] text-[#071a11] hover:bg-[#eab308]"
                  }`}
                >
                  {pkg.ctaText}
                </Link>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events & Celebrations */}
      <section id="events" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f] bg-[#e6f0e8] px-4 py-1.5 rounded-full">
              Events &amp; Celebrations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
              Host Your Next Celebration Outdoors
            </h2>
            <p className="text-sm text-[#3f5949]">
              Birthdays, family reunions, school trips, church outings, and
              corporate team-building in a scenic Lilongwe setting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EVENT_PACKAGES.map((ev) => (
              <div
                key={ev.id}
                className="bg-[#f8faf6] border border-[#e5ede6] rounded-3xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-extrabold text-[#071a11]">
                      {ev.title}
                    </h3>
                    <div className="flex items-center gap-4 text-xs font-semibold text-[#1b5e3f]">
                      <span>{ev.guests}</span>
                      <span>•</span>
                      <span>{ev.duration}</span>
                    </div>
                    <ul className="space-y-2 pt-2 text-sm text-[#3f5949]">
                      {ev.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2">
                          <FiCheck className="text-[#1b5e3f] shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <p className="text-xs font-semibold text-[#3f5949] mb-3">
                    {ev.priceNote}
                  </p>
                  <Link
                    href="/visit#enquire"
                    className="flex items-center justify-center gap-2 w-full bg-[#0c2b1d] hover:bg-[#13442e] text-white font-bold py-3 rounded-full text-sm transition-colors"
                  >
                    Request Event Quote <FiArrowUpRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
