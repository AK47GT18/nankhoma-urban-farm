"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiCheck, FiCompass, FiShield, FiSun } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { CoreValuesShowcase } from "@/components/CoreValuesShowcase";
import { MotionReveal } from "@/components/MotionReveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Green-Tinted Hero Banner (matching reference) */}
      <section className="relative bg-[#0c2b1d] text-white py-20 lg:py-26 overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.16 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src="/images/view.jpg"
          alt="Nankhoma Urban Farm lush greenery"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-sm sm:text-base text-[#d8e6dc] max-w-2xl mx-auto leading-relaxed"
          >
            Discover Nankhoma Urban Farm in Area 49, New Shire, Lilongwe, where
            adventure, farm experiences, dining, and nature come together for
            families, friends, and corporate groups.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-2 text-xs font-semibold text-[#facc15]"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-white/60">&gt;&gt;</span>{" "}
            <span className="text-white">About Us</span>
          </motion.div>
        </div>
      </section>

      {/* 2. "A Paradise Urban Farm" 3-Column Section (matching reference) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Title + 4 Stats + CTA */}
          <MotionReveal direction="left" className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                About Nankhoma
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11] mt-1 leading-tight">
                A Paradise Urban Farm
              </h2>
              <p className="text-sm text-[#3f5949] mt-3 leading-relaxed">
                More than a conventional farm, Nankhoma combines outdoor
                adventure, animal encounters, poolside relaxation, and fresh
                dining in one welcoming destination.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-2">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  <AnimatedCounter target={4.0} decimals={1} suffix="★" />
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  Google Rating (23 Reviews)
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  <AnimatedCounter target={9} suffix="+" />
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  Outdoor &amp; Farm Experiences
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  Area 49
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  New Shire, Lilongwe
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  All Ages
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  Families &amp; Groups
                </p>
              </div>
            </div>

            <Link
              href="/experiences"
              className="inline-flex items-center justify-center bg-[#0c2b1d] hover:bg-[#13442e] text-[#facc15] font-bold text-xs px-6 py-3 rounded-full transition-colors"
            >
              Explore Experiences
            </Link>
          </MotionReveal>

          {/* Center Column: Staggered 3-Photo Collage + Green Badge */}
          <div className="lg:col-span-4 relative space-y-4">
            <motion.img
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                scale: 1.025,
                transition: { type: "spring", stiffness: 260, damping: 20 },
              }}
              src="/images/pool3.jpg"
              alt="Swimming pool at Nankhoma"
              className="rounded-2xl w-4/5 h-36 object-cover shadow-md"
            />
            <div className="relative flex justify-end">
              <motion.img
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: 0.17,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.025,
                  transition: { type: "spring", stiffness: 260, damping: 20 },
                }}
                src="/images/picnic.jpg"
                alt="Family outdoor recreation"
                className="rounded-2xl w-4/5 h-44 object-cover shadow-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                  delay: 0.32,
                }}
                className="absolute -left-2 top-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="bg-[#0c2b1d] text-white p-4 rounded-2xl shadow-xl border-2 border-[#facc15] max-w-[140px]"
                >
                  <FaLeaf className="w-5 h-5 text-[#facc15] mb-1.5" />
                  <p className="text-xs font-bold leading-snug">
                    Embrace the nature &amp; fun
                  </p>
                </motion.div>
              </motion.div>
            </div>
            <motion.img
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: 0.29,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                scale: 1.025,
                transition: { type: "spring", stiffness: 260, damping: 20 },
              }}
              src="/images/bird.jpg"
              alt="Rabbit feeding experience"
              className="rounded-2xl w-4/5 h-36 object-cover shadow-md"
            />
          </div>

          {/* Right Column: Narrative & Checkmarks */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.65,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-4 space-y-5"
          >
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071a11] leading-tight">
              Authentic Nature &amp; Adventure, Where Fun Knows No Bounds
            </h3>
            <p className="text-sm text-[#3f5949] leading-relaxed">
              From Segway riding and paintball shooting to rabbit feeding, bird
              watching, sculpting, and dining at our on-site restaurant, every
              visit offers something new.
            </p>
            <ul className="space-y-2.5 text-sm font-semibold text-[#0c2b1d]">
              {[
                "Fresh Air, Lush Lawns & Scenic Views",
                "Adventure Sports & Poolside Leisure",
                "On-Site Restaurant & Group Catering",
                "Ideal for Families, Schools & Corporates",
              ].map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: 0.24 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-2.5"
                >
                  <FiCheck className="text-[#1b5e3f] shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. "Why Nankhoma" Section (matching reference) */}
      <section className="py-20 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: 4 Leaf-Shaped Photos + 2 Feature Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <motion.img
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.025,
                  transition: { type: "spring", stiffness: 260, damping: 20 },
                }}
                src="/images/tap.jpg"
                alt="Paintball adventure"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md"
              />
              <motion.img
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: 0.17,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.025,
                  transition: { type: "spring", stiffness: 260, damping: 20 },
                }}
                src="/images/bar.jpg"
                alt="Restaurant dining"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md mt-4"
              />
              <motion.img
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: 0.29,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.025,
                  transition: { type: "spring", stiffness: 260, damping: 20 },
                }}
                src="/images/pool3.jpg"
                alt="Swimming pool"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md"
              />
              <motion.img
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: 0.41,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.025,
                  transition: { type: "spring", stiffness: 260, damping: 20 },
                }}
                src="/images/bird.jpg"
                alt="Rabbit feeding and nature"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md mt-4"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
                className="bg-white border border-[#e5ede6] rounded-2xl p-5 shadow-sm"
              >
                <h4 className="font-extrabold text-[#071a11] mb-1">
                  Adventure
                </h4>
                <p className="text-xs text-[#3f5949] leading-relaxed">
                  Segway riding, paintball shooting, and active outdoor games
                  for groups and thrill-seekers.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
                className="bg-white border border-[#e5ede6] rounded-2xl p-5 shadow-sm"
              >
                <h4 className="font-extrabold text-[#071a11] mb-1">Serenity</h4>
                <p className="text-xs text-[#3f5949] leading-relaxed">
                  Peaceful bird watching, scenic viewpoints, and shaded gardens
                  to unwind with family.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right: "Perfect Destination" + 3 Icon Rows */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                Why Nankhoma
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11] mt-1 leading-tight">
                Perfect Destination for Family &amp; Group Outings
              </h2>
            </motion.div>

            <div className="space-y-5">
              {[
                {
                  icon: <FiCompass className="w-5 h-5" />,
                  title: "All-in-One Recreation",
                  desc: "Swimming, adventure sports, farm animals, sculpting, and dining, all in one convenient Area 49 location.",
                },
                {
                  icon: <FiSun className="w-5 h-5" />,
                  title: "Nature & Hospitality",
                  desc: "Enjoy fresh air, green lawns, and warm Malawian hospitality with on-site restaurant service.",
                },
                {
                  icon: <FiShield className="w-5 h-5" />,
                  title: "Welcoming & Safe Community",
                  desc: "Designed for families, children, school trips, and corporate teams to connect safely outdoors.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-start gap-4"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 18,
                      delay: 0.28 + idx * 0.12,
                    }}
                    className="w-11 h-11 rounded-xl bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0"
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <h4 className="font-bold text-[#071a11]">{item.title}</h4>
                    <p className="text-sm text-[#3f5949] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Vision & Mission */}
      <section className="py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="bg-[#facc15] text-[#071a11] rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl p-8 sm:p-10 space-y-3 shadow-xl"
            >
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest bg-[#071a11] text-[#facc15] px-3.5 py-1 rounded-full">
                Our Vision
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Lilongwe&apos;s Favorite Outdoor Escape
              </h3>
              <p className="text-sm text-[#1e3a2b] leading-relaxed font-medium">
                To be the leading family-oriented leisure, adventure, and
                agri-tourism destination in Malawi, where nature, recreation,
                and warm hospitality bring people together.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.6,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="bg-[#0c2b1d] border border-white/15 text-white rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl p-8 sm:p-10 space-y-3 shadow-xl"
            >
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest bg-[#13442e] text-[#facc15] px-3.5 py-1 rounded-full">
                Our Mission
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Memorable Experiences for Every Guest
              </h3>
              <p className="text-sm text-[#d8e6dc] leading-relaxed">
                To provide safe, engaging outdoor activities, clean facilities,
                freshly prepared dining, and tailored group spaces that create
                lasting memories for families, schools, and corporate teams.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Full-Width White Core Values Section */}
      <section className="py-14 bg-white text-[#071a11]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
              What Guides Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
              Our Core Values
            </h2>
          </MotionReveal>

          <CoreValuesShowcase />
        </div>
      </section>
    </div>
  );
}
