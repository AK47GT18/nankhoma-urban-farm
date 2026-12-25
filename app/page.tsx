"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCheck,
  FiCompass,
  FiPlay,
  FiPlus,
  FiUsers,
} from "react-icons/fi";
import { FaLeaf, FaUtensils } from "react-icons/fa";
import { PACKAGES, FAQS, FARM_INFO } from "@/data/farmData";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const HERO_FACILITIES = [
  {
    name: "Swimming Pool",
    image: "/images/pool1.jpg",
    alt: "Swimming pool at Nankhoma Urban Farm",
  },
  {
    name: "Paintball Arena",
    image: "/images/tap.jpg",
    alt: "Paintball arena at Nankhoma Urban Farm",
  },
  {
    name: "Restaurant",
    image: "/images/pizza.jpg",
    alt: "Wood-fired pizza from the on-site restaurant",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const scaleReveal = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.05, 1.15]);
  const heroContentY = useTransform(heroScroll, [0, 1], ["0%", "22%"]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.85], [1, 0]);
  const facilityImgY = useTransform(heroScroll, [0, 0.25], ["-4%", "0%"]);
  const facilityImgScale = useTransform(heroScroll, [0, 0.25], [1.12, 1.04]);

  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* 1. FULL-BLEED 100VH HERO WITH PARALLAX & TRANSPARENT NAVBAR OVERLAY */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-end pb-24 sm:pb-40 lg:pb-52 bg-[#071a11] text-white pt-28"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <motion.div
            style={{ y: heroImgY, scale: heroImgScale }}
            className="absolute inset-0 will-change-transform"
          >
            <motion.img
              initial={{ scale: 1.08 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 8, ease: "easeOut" }}
              src="/images/pool3.jpg"
              alt="Nankhoma Urban Farm outdoor pool and greenery"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Ambient warm sunlight drift */}
          <motion.div
            animate={{
              opacity: [0.18, 0.34, 0.18],
              scale: [1, 1.12, 1],
              x: [0, 28, 0],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#facc15] blur-[130px]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/95 via-[#071a11]/60 to-[#071a11]/25" />
        </div>

        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full will-change-transform"
        >
          <div className="max-w-2xl space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 38, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.78, ease: EASE_OUT_EXPO }}
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]"
            >
              Where Nature,{" "}
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="text-[#facc15] inline-block"
              >
                Adventure &amp; Family
              </motion.span>{" "}
              Come Together
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="text-sm sm:text-base text-[#d8e6dc] leading-relaxed"
            >
              Lilongwe&apos;s premier outdoor leisure destination, featuring
              Segway riding, paintball, swimming, rabbit feeding, bird watching,
              sculpting, and on-site dining.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <motion.div
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 380, damping: 20 }}
              >
                <Link
                  href="/experiences"
                  className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold px-5 py-3 text-sm rounded-full shadow-lg hover:shadow-xl transition-colors"
                >
                  Explore Activities
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll down indicator */}
        <motion.a
          href="#about-preview"
          aria-label="Scroll to explore"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="hidden sm:flex absolute bottom-32 lg:bottom-44 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-white/75 hover:text-[#facc15] transition-colors"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiArrowDown className="w-4 h-4" />
          </motion.span>
        </motion.a>

        {/* Facility photo strip straddling the hero and the section below */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 hidden translate-y-1/2 px-4 sm:block sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2.5 sm:gap-4 lg:gap-6">
            {HERO_FACILITIES.map((facility, index) => (
              <motion.figure
                key={facility.name}
                initial={{ opacity: 0, y: 36, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.42 + index * 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 320, damping: 22 },
                }}
                whileTap={{ scale: 0.98 }}
                className="group pointer-events-auto relative h-40 sm:h-56 lg:h-72 overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl bg-[#0c2b1d] shadow-2xl ring-1 ring-white/20"
              >
                <motion.div
                  style={{ y: facilityImgY, scale: facilityImgScale }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src={facility.image}
                    alt={facility.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/85 via-[#071a11]/20 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4 lg:p-5">
                  <span className="block text-[10px] sm:text-xs lg:text-sm font-bold uppercase leading-tight tracking-wide text-white drop-shadow-md">
                    {facility.name}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT / DESTINATION SPLIT (Editorial + Animated) */}
      <section
        id="about-preview"
        className="relative z-10 bg-white pt-24 pb-24 sm:pt-44 lg:pt-52"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Framed Editorial Visual + Floating Badge + Video Pill */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="relative rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-2xl aspect-[4/3] ring-1 ring-[#0c2b1d]/10 group"
            >
              <img
                src="/images/view.jpg"
                alt="Scenic gardens at Nankhoma Urban Farm"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/50 via-transparent to-transparent" />
            </motion.div>

            {/* Floating circular badge: enters first, then bobs gently */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4, y: 12, rotate: -12 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
                rotate: 0,
                transition: {
                  type: "spring",
                  stiffness: 280,
                  damping: 18,
                  delay: 0,
                },
              }}
              viewport={{ once: true, amount: "some" }}
              whileHover={{
                scale: 1.1,
                rotate: -6,
                transition: { type: "spring", stiffness: 320, damping: 18 },
              }}
              className="hidden sm:flex absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#facc15] text-[#071a11] border-4 border-white shadow-xl items-center justify-center text-center p-2 cursor-default"
            >
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.75,
                }}
                className="flex flex-col items-center justify-center"
              >
                <FaLeaf className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] font-extrabold uppercase leading-tight">
                  Area 49 Lilongwe
                </span>
              </motion.div>
            </motion.div>

            {/* Bottom glassmorphic story card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:left-6 sm:right-10 bg-[#071a11]/95 backdrop-blur-md text-white rounded-2xl p-4 shadow-2xl border border-white/10 flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-bold text-[#facc15] uppercase tracking-wider">
                  Soul of Malawi Visit
                </p>
                <p className="text-xs text-[#d8e6dc] mt-0.5">
                  Watch real visitor moments from Nankhoma Urban Farm
                </p>
              </div>
              <div className="relative shrink-0">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-full bg-[#facc15]"
                />
                <motion.a
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  href={FARM_INFO.youtubeVisit}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch Soul of Malawi video"
                  className="relative w-11 h-11 rounded-full bg-[#facc15] text-[#071a11] flex items-center justify-center shadow-md"
                >
                  <FiPlay className="w-4 h-4 fill-current ml-0.5" />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right: Narrative + "What Makes Us Different" */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 space-y-6 pt-4 lg:pt-0"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
              About Nankhoma Urban Farm
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11] leading-tight">
              More Than a Farm: A Complete Outdoor Destination
            </h2>
            <p className="text-sm sm:text-base text-[#3f5949] leading-relaxed">
              Located in Area 49, New Shire, Nankhoma Urban Farm brings together
              adventure sports, family-friendly animal encounters, creative
              sculpting, and relaxed garden dining in one accessible venue.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-6">
              <div className="flex-1 space-y-2.5">
                <h3 className="font-extrabold text-[#071a11] text-sm uppercase tracking-wider">
                  What Makes Us Different
                </h3>
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: "some" }}
                  className="space-y-2 text-xs sm:text-sm text-[#3f5949]"
                >
                  {[
                    "Segway, Paintball & Swimming Pool on site",
                    "Rabbit feeding, bird watching & sculpting",
                    "Dedicated Restaurant & Team Building",
                  ].map((item) => (
                    <motion.li
                      key={item}
                      variants={{
                        hidden: { opacity: 0, x: -16 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.45, ease: EASE_OUT_EXPO },
                        },
                      }}
                      className="flex items-center gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                        <FiCheck className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: "some" }}
                whileHover={{ scale: 1.05, rotate: -1 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="w-full sm:w-36 h-28 rounded-2xl overflow-hidden shrink-0 shadow-md"
              >
                <img
                  src="/images/picnic.jpg"
                  alt="Family picnic"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                  delay: 0.78,
                  ease: EASE_OUT_EXPO,
                },
              }}
              viewport={{ once: true, amount: "some" }}
              whileHover={{
                scale: 1.04,
                y: -2,
                transition: { type: "spring", stiffness: 380, damping: 20 },
              }}
              whileTap={{
                scale: 0.96,
                transition: { type: "spring", stiffness: 380, damping: 20 },
              }}
              className="inline-block"
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-sm px-7 py-3.5 rounded-full shadow-md transition-colors"
              >
                More About Us
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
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
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="text-center max-w-2xl mx-auto mb-14 space-y-3"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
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
                img: "/images/pool1.jpg",
                icon: FiCompass,
              },
              {
                href: "/restaurant",
                title: "The Farm Restaurant",
                desc: "Freshly grilled mains, family platters, and chilled drinks served in a scenic garden setting.",
                img: "/images/pizza.jpg",
                icon: FaUtensils,
              },
              {
                href: "/events",
                title: "Team Building & Events",
                desc: "Corporate outings, birthdays, school trips, and private group celebrations tailored to your team.",
                img: "/images/event.jpg",
                icon: FiUsers,
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={scaleReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.58,
                    delay: idx * 0.12,
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={{ y: -8 }}
                >
                  <Link
                    href={card.href}
                    className="group relative block h-[400px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
                  >
                    <img
                      src={card.img}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a11] via-[#071a11]/55 to-transparent" />
                    <div className="relative h-full p-7 flex flex-col justify-between text-white">
                      <motion.div
                        whileHover={{ rotate: -8, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        className="w-12 h-12 rounded-2xl bg-[#facc15] text-[#071a11] flex items-center justify-center shadow-md"
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-extrabold">{card.title}</h3>
                        <p className="text-sm text-[#d8e6dc] leading-relaxed">
                          {card.desc}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#facc15] pt-2 group-hover:translate-x-1.5 transition-transform">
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

      {/* 4. PACKAGES & PRICING (Dark Forest Green with Breathing Radial Glow) */}
      <section className="relative py-24 bg-[#071a11] text-white overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.08, 0.18, 0.08], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-[#facc15] blur-[130px] rounded-full pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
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
                variants={scaleReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.12,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -8, scale: pkg.highlighted ? 1.02 : 1.01 }}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-shadow duration-300 ${
                  pkg.highlighted
                    ? "bg-[#facc15] text-[#071a11] shadow-[0_20px_50px_rgba(250,204,21,0.22)] ring-4 ring-[#facc15]/30"
                    : "bg-[#0c2b1d]/90 backdrop-blur-sm text-white border border-white/10 hover:border-[#facc15]/40"
                }`}
              >
                <div>
                  {pkg.badge && (
                    <motion.span
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="inline-block bg-[#071a11] text-[#facc15] text-[11px] font-bold uppercase px-3 py-1 rounded-full mb-4"
                    >
                      {pkg.badge}
                    </motion.span>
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
                    {pkg.features.map((feat, fIdx) => (
                      <motion.li
                        key={feat}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.08 + fIdx * 0.05,
                        }}
                        className="flex items-start gap-2.5"
                      >
                        <FiCheck
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.highlighted ? "text-[#071a11]" : "text-[#facc15]"
                          }`}
                        />
                        <span>{feat}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href="/visit"
                    className={`block w-full text-center font-bold py-3.5 rounded-full transition-colors ${
                      pkg.highlighted
                        ? "bg-[#071a11] text-white hover:bg-[#13442e]"
                        : "bg-[#facc15] text-[#071a11] hover:bg-[#eab308]"
                    }`}
                  >
                    {pkg.ctaText}
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENTO GALLERY TEASER */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          >
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f] mb-2">
                Life at Nankhoma
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
                Moments Captured Across the Farm
              </h2>
            </div>
            <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 320 }}>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0c2b1d] hover:text-[#1b5e3f]"
              >
                View Full Gallery <FiArrowUpRight />
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <motion.div
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0, ease: EASE_OUT_EXPO }}
              className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden h-72 md:h-full shadow-md group relative"
            >
              <img
                src="/images/pool1.jpg"
                alt="Swimming pool"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#071a11]/0 group-hover:bg-[#071a11]/25 transition-colors duration-500 flex items-end p-5">
                <span className="text-white text-sm font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Outdoor Swimming Pool
                </span>
              </div>
            </motion.div>
            <motion.div
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="rounded-3xl overflow-hidden h-56 shadow-md group relative"
            >
              <img
                src="/images/petting zoo.jpg"
                alt="Rabbit feeding"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#071a11]/0 group-hover:bg-[#071a11]/25 transition-colors duration-500 flex items-end p-4">
                <span className="text-white text-xs font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Rabbit Feeding
                </span>
              </div>
            </motion.div>
            <motion.div
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="rounded-3xl overflow-hidden h-56 shadow-md group relative"
            >
              <img
                src="/images/picnic.jpg"
                alt="Family outing"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#071a11]/0 group-hover:bg-[#071a11]/25 transition-colors duration-500 flex items-end p-4">
                <span className="text-white text-xs font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Family Picnic Lawns
                </span>
              </div>
            </motion.div>
            <motion.div
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT_EXPO }}
              className="md:col-span-2 rounded-3xl overflow-hidden h-56 shadow-md group relative"
            >
              <img
                src="/images/view1.jpg"
                alt="Scenic gardens"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#071a11]/0 group-hover:bg-[#071a11]/25 transition-colors duration-500 flex items-end p-5">
                <span className="text-white text-sm font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Scenic Gardens &amp; Views
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE FAQ ACCORDION (Left) + LEAF-SHAPED VISUAL (Right) */}
      <section className="py-24 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="mb-8 space-y-2"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                Got Questions?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={item.q}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.07,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`bg-white border rounded-2xl overflow-hidden shadow-sm transition-colors ${
                      isOpen ? "border-[#1b5e3f]/30 shadow-md" : "border-[#e5ede6]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                    >
                      <span className="font-bold text-[#071a11] text-base">
                        {item.q}
                      </span>
                      <motion.span
                        animate={{
                          rotate: isOpen ? 45 : 0,
                          backgroundColor: isOpen ? "#facc15" : "#f1f5ed",
                        }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="w-8 h-8 rounded-full text-[#0c2b1d] flex items-center justify-center shrink-0"
                      >
                        <FiPlus className="w-4 h-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-[#3f5949] leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <motion.div
            variants={scaleReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="relative rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-xl h-80 group">
              <img
                src="/images/view1.jpg"
                alt="Nankhoma Urban Farm gardens"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071a11]/85 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#facc15]">
                  Area 49, New Shire • Lilongwe
                </p>
                <p className="text-lg font-extrabold mt-1">
                  Still have questions? Visit or message our team.
                </p>
                <Link
                  href="/visit"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#facc15] hover:translate-x-1 transition-transform"
                >
                  Plan Your Visit <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
