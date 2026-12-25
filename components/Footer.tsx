"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from "react-icons/fa";
import { FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FARM_INFO } from "@/data/farmData";
import { MotionReveal } from "@/components/MotionReveal";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#071a11] text-white"
    >
      {/* Single shared background layer for the CTA and footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.img
          style={{ y: bgY, scale: 1.12 }}
          src="/images/view.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071a11]/85 via-[#071a11]/92 to-[#071a11]" />
      </div>

      <div className="relative z-10">
        {/* CTA band */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl text-center md:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight"
            >
              Ready for Your{" "}
              <span className="text-[#facc15]">Next Day Out?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 text-sm sm:text-base text-[#d8e6dc] max-w-xl mx-auto md:mx-0"
            >
              Book a family visit, group outing, or event in Area 49, New
              Shire, Lilongwe.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.5,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex justify-center md:justify-end shrink-0"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
            >
              <Link
                href="/visit"
                className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-sm px-7 py-3.5 rounded-full shadow-lg transition-colors"
              >
                Book Your Visit
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <MotionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-2.5">
                <img
                  src="/logo.jpg"
                  alt="Nankhoma Urban Farm Logo"
                  className="w-10 h-10 rounded-full object-cover shadow-sm"
                />
                <div className="leading-tight">
                  <span className="block font-extrabold text-lg text-white">
                    Nankhoma
                  </span>
                  <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#facc15]">
                    Urban Farm
                  </span>
                </div>
              </Link>
              <p className="text-sm text-[#b9cfc0] leading-relaxed">
                A family-oriented leisure and outdoor recreation destination in
                Area 49, New Shire, Lilongwe. Escape the ordinary and create
                lasting memories.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <motion.a
                  whileHover={{ y: -3, scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  href={FARM_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
                >
                  <FaInstagram className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  href={FARM_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
                >
                  <FaFacebookF className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  href={FARM_INFO.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
                >
                  <FaTiktok className="w-4 h-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  href={FARM_INFO.youtubeVisit}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
                >
                  <FaYoutube className="w-4 h-4" />
                </motion.a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#facc15] mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#d8e6dc]">
                <li>
                  <Link href="/" className="hover:text-[#facc15] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#facc15] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/experiences" className="hover:text-[#facc15] transition-colors">
                    Activities &amp; Packages
                  </Link>
                </li>
                <li>
                  <Link href="/restaurant" className="hover:text-[#facc15] transition-colors">
                    Restaurant &amp; Menu
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-[#facc15] transition-colors">
                    Events &amp; Happenings
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-[#facc15] transition-colors">
                    Photo &amp; Video Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/visit" className="hover:text-[#facc15] transition-colors">
                    Visit &amp; Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Experiences */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#facc15] mb-4">
                Experiences
              </h3>
              <ul className="space-y-2.5 text-sm text-[#d8e6dc]">
                <li>
                  <Link href="/experiences#activities" className="hover:text-[#facc15] transition-colors">
                    Swimming Pool
                  </Link>
                </li>
                <li>
                  <Link href="/experiences#activities" className="hover:text-[#facc15] transition-colors">
                    Family &amp; Kids Activities
                  </Link>
                </li>
                <li>
                  <Link href="/experiences#activities" className="hover:text-[#facc15] transition-colors">
                    Photo Spots &amp; Sculptures
                  </Link>
                </li>
                <li>
                  <Link href="/experiences#events" className="hover:text-[#facc15] transition-colors">
                    Birthdays &amp; Private Events
                  </Link>
                </li>
                <li>
                  <Link href="/experiences#packages" className="hover:text-[#facc15] transition-colors">
                    Group &amp; School Packages
                  </Link>
                </li>
              </ul>
            </div>

            {/* Location */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#facc15] mb-4">
                Location
              </h3>
              <div className="flex items-start gap-2.5 text-sm text-[#d8e6dc]">
                <FiMapPin className="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Area 49, New Shire</p>
                  <p>Lilongwe, Malawi</p>
                  <p className="text-xs text-[#9cb8a5] mt-1">
                    Plus Code: {FARM_INFO.plusCode}
                  </p>
                </div>
              </div>
              <a
                href={FARM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071a11] bg-[#facc15] hover:bg-[#eab308] px-4 py-2 rounded-full transition-all hover:scale-105 active:scale-95 mt-2"
              >
                Get Directions
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9cb8a5]">
            <p>© 2026 Nankhoma Urban Farm. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/terms" className="hover:text-[#facc15] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="/privacy" className="hover:text-[#facc15] transition-colors">
                Privacy Policy
              </Link>
              <span className="hidden md:inline text-white/20">|</span>
              <a
                href="https://goldenhour265.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#facc15] transition-colors font-semibold"
              >
                Developed by Goldenhour
              </a>
            </div>
          </div>
        </MotionReveal>
      </div>
    </footer>
  );
}
