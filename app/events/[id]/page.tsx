"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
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
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0c2b1d] hover:text-[#1b5e3f]"
          >
            <FiArrowLeft /> Back to All Events
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Main Section (Open Editorial Layout, No Card Wrapper) */}
            <div className="lg:col-span-8 space-y-8">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-80 sm:h-[420px] object-cover rounded-3xl shadow-md"
              />

              <div className="space-y-4">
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
              </div>

              <div className="pt-6 border-t border-[#dce6dd] space-y-4">
                <h3 className="text-xl font-extrabold text-[#071a11]">
                  What&apos;s Included
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#3f5949]">
                  <li className="flex items-center gap-2.5">
                    <FiCheck className="text-[#1b5e3f] shrink-0" />
                    <span>Full access to landscaped farm grounds</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FiCheck className="text-[#1b5e3f] shrink-0" />
                    <span>Shaded seating &amp; picnic lawns</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FiCheck className="text-[#1b5e3f] shrink-0" />
                    <span>On-site Restaurant &amp; Bar service</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FiCheck className="text-[#1b5e3f] shrink-0" />
                    <span>Dedicated staff coordination &amp; safety briefing</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#dce6dd] space-y-3">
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
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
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
                    className="flex items-center justify-center gap-2 w-full bg-[#facc15] hover:bg-[#eab308] text-[#071a11] text-sm font-bold py-3.5 rounded-full transition-colors"
                  >
                    Book / Enquire <FiArrowUpRight />
                  </Link>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3 rounded-full transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <FiCheck className="text-[#facc15]" /> Link Copied!
                      </>
                    ) : (
                      <>
                        <FiShare2 /> Share Event
                      </>
                    )}
                  </button>
                </div>
              </div>
            </aside>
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
