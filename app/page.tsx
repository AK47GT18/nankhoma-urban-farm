"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiCompass,
  FiPlay,
  FiPlus,
  FiMinus,
  FiUsers,
} from "react-icons/fi";
import { FaLeaf, FaUtensils } from "react-icons/fa";
import { PACKAGES, FAQS, FARM_INFO } from "@/data/farmData";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* 1. FULL-BLEED 100VH HERO WITH TRANSPARENT NAVBAR OVERLAY */}
      <section className="relative min-h-screen flex items-end pb-10 lg:pb-14 bg-[#071a11] text-white overflow-hidden pt-28">
        <img
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1800&q=80"
          alt="Nankhoma Urban Farm outdoor pool and greenery"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/95 via-[#071a11]/65 to-[#071a11]/30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]"
            >
              Where Nature,{" "}
              <span className="text-[#facc15]">Adventure &amp; Family</span> Come
              Together
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: "easeOut" }}
              className="text-base sm:text-lg text-[#d8e6dc] leading-relaxed"
            >
              Lilongwe&apos;s premier outdoor leisure destination—featuring
              Segway riding, paintball, swimming, rabbit feeding, bird watching,
              sculpting, and on-site dining.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <Link
                href="/experiences"
                className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Explore Activities
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT / DESTINATION SPLIT (Editorial + Animated) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Framed Editorial Visual + Floating Badge + Video Pill */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-2xl aspect-[4/3] ring-1 ring-[#0c2b1d]/10">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80"
                alt="Scenic gardens at Nankhoma Urban Farm"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/50 via-transparent to-transparent" />
            </div>

            {/* Floating circular badge */}
            <div className="hidden sm:flex absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#facc15] text-[#071a11] border-4 border-white shadow-xl flex-col items-center justify-center text-center p-2">
              <FaLeaf className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-extrabold uppercase leading-tight">
                Area 49 Lilongwe
              </span>
            </div>

            {/* Bottom glassmorphic story card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:left-6 sm:right-10 bg-[#071a11]/95 backdrop-blur-md text-white rounded-2xl p-4 shadow-2xl border border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#facc15] uppercase tracking-wider">
                  Soul of Malawi Visit
                </p>
                <p className="text-xs text-[#d8e6dc] mt-0.5">
                  Watch real visitor moments from Nankhoma Urban Farm
                </p>
              </div>
              <a
                href={FARM_INFO.youtubeVisit}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch Soul of Malawi video"
                className="shrink-0 w-11 h-11 rounded-full bg-[#facc15] text-[#071a11] flex items-center justify-center hover:scale-110 transition-transform shadow-md"
              >
                <FiPlay className="w-4 h-4 fill-current ml-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Narrative + "What Makes Us Different" */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 space-y-6 pt-4 lg:pt-0"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f] bg-[#e6f0e8] px-4 py-1.5 rounded-full">
              About Nankhoma Urban Farm
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11] leading-tight">
              More Than a Farm — A Complete Outdoor Destination
            </h2>
            <p className="text-sm sm:text-base text-[#3f5949] leading-relaxed">
              Located in Area 49, New Shire, Nankhoma Urban Farm brings together
              adventure sports, family-friendly animal encounters, creative
              sculpting, and relaxed garden dining in one accessible venue.
            </p>

            <div className="bg-[#f8faf6] border border-[#dce6dd] rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
              <div className="flex-1 space-y-2.5">
                <h3 className="font-extrabold text-[#071a11] text-sm uppercase tracking-wider">
                  What Makes Us Different
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#3f5949]">
                  <li className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                      <FiCheck className="w-3 h-3" />
                    </span>
                    <span>Segway, Paintball &amp; Swimming Pool on site</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                      <FiCheck className="w-3 h-3" />
                    </span>
                    <span>Rabbit feeding, bird watching &amp; sculpting</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                      <FiCheck className="w-3 h-3" />
                    </span>
                    <span>Dedicated Restaurant &amp; Team Building</span>
                  </li>
                </ul>
              </div>
              <img
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=500&q=80"
                alt="Family picnic"
                className="w-full sm:w-36 h-28 rounded-2xl object-cover shrink-0 shadow-md"
              />
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-sm px-7 py-3.5 rounded-full shadow-md hover:-translate-y-0.5 transition-all"
            >
              More About Us
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3. LAVISH IMMERSIVE EXPERIENCES (Full-Bleed Image Cards) */}
      <section className="py-24 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14 space-y-3"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f] bg-[#e6f0e8] px-4 py-1.5 rounded-full">
              Our Experiences
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
              Adventure, Dining &amp; Nature in One Place
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                href: "/experiences",
                title: "Adventure & Pool",
                desc: "Segway riding, paintball shooting, and our outdoor swimming pool for families and groups.",
                img: "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=80",
                icon: FiCompass,
              },
              {
                href: "/restaurant",
                title: "The Farm Restaurant",
                desc: "Freshly grilled mains, family platters, and chilled drinks served in a scenic garden setting.",
                img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
                icon: FaUtensils,
              },
              {
                href: "/experiences#events",
                title: "Team Building & Events",
                desc: "Corporate outings, birthdays, school trips, and private group celebrations tailored to your team.",
                img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80",
                icon: FiUsers,
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Link
                    href={card.href}
                    className="group relative block h-[400px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                  >
                    <img
                      src={card.img}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a11] via-[#071a11]/55 to-transparent" />
                    <div className="relative h-full p-7 flex flex-col justify-between text-white">
                      <div className="w-12 h-12 rounded-2xl bg-[#facc15] text-[#071a11] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-extrabold">{card.title}</h3>
                        <p className="text-sm text-[#d8e6dc] leading-relaxed">
                          {card.desc}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#facc15] pt-2 group-hover:translate-x-1 transition-transform">
                          Explore More <FiArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PACKAGES & PRICING (Dark Forest Green with Radial Glow) */}
      <section className="relative py-24 bg-[#071a11] text-white overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#facc15]/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14 space-y-3"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#facc15] bg-[#13442e] px-4 py-1.5 rounded-full">
              Packages &amp; Admission
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Flexible Options for Every Visit
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 ${
                  pkg.highlighted
                    ? "bg-[#facc15] text-[#071a11] shadow-2xl ring-4 ring-[#facc15]/30"
                    : "bg-[#0c2b1d]/90 backdrop-blur-sm text-white border border-white/10"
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENTO GALLERY TEASER */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f] bg-[#e6f0e8] px-4 py-1.5 rounded-full mb-2">
                Life at Nankhoma
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
                Moments Captured Across the Farm
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0c2b1d] hover:text-[#1b5e3f]"
            >
              View Full Gallery <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden h-72 md:h-full shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80"
                alt="Swimming pool"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="rounded-3xl overflow-hidden h-56 shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=700&q=80"
                alt="Rabbit feeding"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="rounded-3xl overflow-hidden h-56 shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=80"
                alt="Family outing"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-2 rounded-3xl overflow-hidden h-56 shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80"
                alt="Scenic gardens"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE FAQ ACCORDION (Left) + LEAF-SHAPED VISUAL (Right) */}
      <section className="py-24 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="mb-8 space-y-2">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f] bg-[#e6f0e8] px-4 py-1.5 rounded-full">
                Got Questions?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-white border border-[#e5ede6] rounded-2xl overflow-hidden shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                    >
                      <span className="font-bold text-[#071a11] text-base">
                        {item.q}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#f1f5ed] text-[#0c2b1d] flex items-center justify-center shrink-0">
                        {isOpen ? <FiMinus /> : <FiPlus />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-[#3f5949] leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-xl h-80">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80"
                alt="Nankhoma Urban Farm gardens"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/85 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#facc15]">
                  Area 49, New Shire • Lilongwe
                </p>
                <p className="text-lg font-extrabold mt-1">
                  Still have questions? Visit or message our team.
                </p>
                <Link
                  href="/visit#enquire"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#facc15] hover:underline"
                >
                  Plan Your Visit <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
