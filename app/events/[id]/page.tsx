"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCalendar,
  FiCheck,
  FiClock,
  FiMapPin,
  FiShare2,
} from "react-icons/fi";
import { PageHero } from "@/components/PageHero";
import { EVENT_POSTS, FARM_INFO } from "@/data/farmData";

function EventDetailContent() {
  const params = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);

  const event = EVENT_POSTS.find((e) => e.id === params.id) ?? EVENT_POSTS[0];

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: event.title, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-col">
      <PageHero
        title={event.title}
        description={event.summary}
        breadcrumb={event.title}
        image={event.image}
      />

      <section className="py-16 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0c2b1d] hover:text-[#1b5e3f] transition-transform hover:-translate-x-0.5"
            >
              <FiArrowLeft /> Back to All Events
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Main Section (Open Editorial Layout, No Card Wrapper) */}
            <div className="lg:col-span-8 space-y-8">
              <motion.img
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                src={event.image}
                alt={event.title}
                className="w-full h-80 sm:h-[420px] object-cover rounded-3xl shadow-md"
              />

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <span className="inline-block bg-[#facc15] text-[#071a11] text-xs font-extrabold px-3.5 py-1 rounded-full uppercase">
                  {event.category}
                </span>
                <h2 className="text-3xl font-extrabold text-[#071a11]">
                  Event Overview &amp; Highlights
                </h2>
                <p className="text-base text-[#3f5949] leading-relaxed">
                  {event.summary}
                </p>
                <p className="text-sm text-[#3f5949] leading-relaxed">
                  Designed for families, friend groups, schools, and corporate
                  teams looking for an energizing outdoor experience in Area 49,
                  New Shire, Lilongwe. Our team coordinates equipment, safety
                  briefings, shaded seating, and fresh food &amp; drinks from the
                  on-site restaurant.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="pt-6 border-t border-[#dce6dd] space-y-4"
              >
                <h3 className="text-xl font-extrabold text-[#071a11]">
                  What&apos;s Included
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#3f5949]">
                  {[
                    "Full access to landscaped farm grounds",
                    "Shaded seating & picnic lawns",
                    "On-site Restaurant & Bar service",
                    "Dedicated staff coordination & safety briefing",
                  ].map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.42,
                        delay: idx * 0.07,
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

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="pt-6 border-t border-[#dce6dd] space-y-3"
              >
                <h3 className="text-xl font-extrabold text-[#071a11]">
                  Good to Know Before You Arrive
                </h3>
                <ul className="text-sm text-[#3f5949] space-y-2 list-disc list-inside">
                  <li>
                    Advance booking is recommended for corporate groups,
                    birthdays, and weekend sessions.
                  </li>
                  <li>
                    Comfortable outdoor footwear and sun protection are
                    recommended.
                  </li>
                  <li>
                    Custom catering platters and bar packages can be arranged
                    through our Restaurant team.
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* Right Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 space-y-6"
            >
              <div className="bg-[#0c2b1d] text-white rounded-3xl p-7 space-y-5 shadow-lg">
                <h3 className="text-xl font-extrabold text-[#facc15]">
                  Event Details
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <FiCalendar className="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold">Date</p>
                      <p className="text-[#cde0d3]">{event.date}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FiClock className="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold">Time</p>
                      <p className="text-[#cde0d3]">{event.time}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FiMapPin className="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold">Location</p>
                      <p className="text-[#cde0d3]">{FARM_INFO.location}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <Link
                    href="/visit#enquire"
                    className="flex items-center justify-center gap-2 w-full bg-[#facc15] hover:bg-[#eab308] text-[#071a11] text-sm font-bold py-3.5 rounded-full transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Book / Enquire <FiArrowUpRight />
                  </Link>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3 rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="inline-flex items-center gap-2"
                        >
                          <FiCheck className="text-[#facc15]" /> Link Copied!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="share"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="inline-flex items-center gap-2"
                        >
                          <FiShare2 /> Share Event
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function EventDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8faf6]" />}>
      <EventDetailContent />
    </Suspense>
  );
}
