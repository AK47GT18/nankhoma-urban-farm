"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiMapPin,
  FiClock,
  FiCheckCircle,
  FiArrowUpRight,
  FiInfo,
} from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { PageHero } from "@/components/PageHero";
import { MotionReveal } from "@/components/MotionReveal";
import { FARM_INFO } from "@/data/farmData";

export default function VisitContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("4");
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    guests?: string;
  }>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; guests?: string } = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    const guestNum = Number(guests);
    if (!guests || Number.isNaN(guestNum) || guestNum < 1) {
      nextErrors.guests = "Please enter at least 1 guest.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  return (
    <div className="flex flex-col">
      <PageHero
        title="Plan Your Visit & Contact Us"
        description="Everything you need to plan your trip to Area 49, New Shire, get directions, or send a booking enquiry for your family or group."
        breadcrumb="Visit & Contact"
      />

      {/* Main Grid: Visit Info + Enquiry Form */}
      <section className="py-16 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Plan Your Visit (open section layout, no card wrappers) */}
          <MotionReveal direction="left" className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                  Plan Your Visit
                </span>
                <h2 className="text-3xl font-extrabold text-[#071a11] mt-1">
                  Visitor Information
                </h2>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#071a11]">Location</p>
                  <p className="text-sm text-[#3f5949]">{FARM_INFO.location}</p>
                  <p className="text-xs font-semibold text-[#1b5e3f] mt-1">
                    Google Plus Code: {FARM_INFO.plusCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                  <FiClock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#071a11]">Opening Hours</p>
                  <p className="text-sm text-[#3f5949]">
                    {FARM_INFO.hoursNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                  <FiInfo className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#071a11]">
                    Good to Know Before You Arrive
                  </p>
                  <ul className="text-sm text-[#3f5949] space-y-1.5 mt-1 list-disc list-inside">
                    <li>Children must be supervised near the swimming pool.</li>
                    <li>
                      Advance enquiries are recommended for weekends &amp;
                      events.
                    </li>
                    <li>
                      Confirm accepted payment methods &amp; parking on arrival.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={FARM_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-sm px-6 py-3 rounded-full transition-colors"
                >
                  Open in Google Maps <FiArrowUpRight />
                </a>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-6 border-t border-[#dce6dd] space-y-3">
              <h3 className="text-lg font-extrabold text-[#071a11]">
                Connect With Us
              </h3>
              <p className="text-sm text-[#3f5949]">
                Follow our official pages for weekend updates, events, and
                photos.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <motion.a
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  href={FARM_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-full bg-[#0c2b1d] hover:bg-[#13442e] text-[#facc15] flex items-center justify-center transition-colors"
                >
                  <FaInstagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  href={FARM_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 rounded-full bg-[#0c2b1d] hover:bg-[#13442e] text-[#facc15] flex items-center justify-center transition-colors"
                >
                  <FaFacebookF className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  href={FARM_INFO.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-11 h-11 rounded-full bg-[#0c2b1d] hover:bg-[#13442e] text-[#facc15] flex items-center justify-center transition-colors"
                >
                  <FaTiktok className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Booking & Enquiry Form */}
          <MotionReveal
            direction="right"
            className="lg:col-span-7 bg-white border border-[#e5ede6] rounded-3xl p-8 sm:p-10 shadow-sm"
          >
            <div id="enquire">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071a11] mb-2">
              Book a Visit or Request an Event Quote
            </h2>
            <p className="text-sm text-[#3f5949] mb-8">
              Tell us when you&apos;d like to visit, your group size, or the
              event you&apos;re planning.
            </p>

            <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#f1f5ed] border border-[#1b5e3f]/30 rounded-2xl p-8 text-center space-y-3"
              >
                <motion.div
                  initial={{ scale: 0.5, rotate: -12 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.08 }}
                >
                  <FiCheckCircle className="w-12 h-12 text-[#1b5e3f] mx-auto" />
                </motion.div>
                <h3 className="text-xl font-extrabold text-[#071a11]">
                  Enquiry Received!
                </h3>
                <p className="text-sm text-[#3f5949] max-w-md mx-auto">
                  Thank you for contacting Nankhoma Urban Farm. Our team will
                  review your visit or event details and get back to you
                  shortly.
                </p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center justify-center bg-[#0c2b1d] text-white text-xs font-bold px-5 py-2.5 rounded-full cursor-pointer"
                >
                  Send Another Enquiry
                </motion.button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#071a11] uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="e.g. Chisomo Banda"
                      className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-red-500 focus:ring-red-500"
                          : "border-[#dce6dd] focus:ring-[#1b5e3f]"
                      }`}
                    />
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1.5 text-xs font-semibold text-red-600"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#071a11] uppercase tracking-wider mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="e.g. +265 888 000 000"
                      className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? "border-red-500 focus:ring-red-500"
                          : "border-[#dce6dd] focus:ring-[#1b5e3f]"
                      }`}
                    />
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1.5 text-xs font-semibold text-red-600"
                      >
                        {errors.phone}
                      </motion.p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#071a11] uppercase tracking-wider mb-2">
                      Visit / Event Type
                    </label>
                    <select className="w-full rounded-xl border border-[#dce6dd] px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1b5e3f]">
                      <option>Family Day Visit</option>
                      <option>Swimming Pool Access</option>
                      <option>Birthday Celebration</option>
                      <option>School / Church Trip</option>
                      <option>Corporate Team-Building</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#071a11] uppercase tracking-wider mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      className="w-full rounded-xl border border-[#dce6dd] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1b5e3f]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#071a11] uppercase tracking-wider mb-2">
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={guests}
                      onChange={(e) => {
                        setGuests(e.target.value);
                        if (errors.guests) setErrors({ ...errors, guests: undefined });
                      }}
                      className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                        errors.guests
                          ? "border-red-500 focus:ring-red-500"
                          : "border-[#dce6dd] focus:ring-[#1b5e3f]"
                      }`}
                    />
                    {errors.guests && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1.5 text-xs font-semibold text-red-600"
                      >
                        {errors.guests}
                      </motion.p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#071a11] uppercase tracking-wider mb-2">
                    Message / Special Requests
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your visit, swimming plans, or event setup needs..."
                    className="w-full rounded-xl border border-[#dce6dd] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1b5e3f]"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="w-full bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold py-4 rounded-full shadow-sm transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </motion.button>
              </motion.form>
            )}
            </AnimatePresence>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Full-Width Edge-to-Edge Location Map Section */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-[420px] border-t border-[#e5ede6]"
      >
        <iframe
          title="Nankhoma Urban Farm Location Map"
          src="https://www.google.com/maps?q=Nankhoma+Urban+Farm+Area+49+New+Shire+Lilongwe&output=embed"
          className="w-full h-full border-0 block"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.section>
    </div>
  );
}
