"use client";

import { motion } from "framer-motion";

const CORE_VALUES = [
  {
    num: "01",
    title: "Warm Hospitality",
    desc: "Friendly, attentive service that makes every visitor feel at home.",
    illustration: (
      <svg viewBox="0 0 200 130" className="w-full h-28" fill="none">
        <circle cx="155" cy="28" r="16" fill="#facc15" opacity="0.85" />
        <ellipse cx="100" cy="114" rx="76" ry="9" fill="#e6f0e8" />
        <path d="M58 54 Q100 20 142 54 Z" fill="#eab308" />
        <path d="M74 54 Q100 32 126 54 Z" fill="#facc15" />
        <line x1="100" y1="54" x2="100" y2="108" stroke="#0c2b1d" strokeWidth="3.5" />
        <rect x="70" y="80" width="60" height="6" rx="3" fill="#0c2b1d" />
        <line x1="82" y1="86" x2="76" y2="112" stroke="#1b5e3f" strokeWidth="3" />
        <line x1="118" y1="86" x2="124" y2="112" stroke="#1b5e3f" strokeWidth="3" />
        <circle cx="86" cy="73" r="4.5" fill="#1b5e3f" />
        <circle cx="114" cy="73" r="4.5" fill="#1b5e3f" />
        <path d="M34 112 Q24 88 44 78 Q52 98 34 112 Z" fill="#1b5e3f" />
        <path d="M166 112 Q176 88 156 78 Q148 98 166 112 Z" fill="#22c55e" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Joyful Recreation",
    desc: "Active outdoor fun for children, families, and groups of all ages.",
    illustration: (
      <svg viewBox="0 0 200 130" className="w-full h-28" fill="none">
        <ellipse cx="100" cy="114" rx="76" ry="9" fill="#e6f0e8" />
        <path
          d="M36 98 Q54 88 72 98 T108 98 T144 98 T164 98"
          stroke="#1b5e3f"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="70" cy="76" r="15" stroke="#0c2b1d" strokeWidth="4.5" />
        <circle cx="70" cy="76" r="5" fill="#facc15" />
        <line x1="70" y1="61" x2="70" y2="28" stroke="#0c2b1d" strokeWidth="4" strokeLinecap="round" />
        <line x1="58" y1="28" x2="82" y2="28" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="134" cy="56" r="20" stroke="#1b5e3f" strokeWidth="3.5" />
        <circle cx="134" cy="56" r="11" stroke="#facc15" strokeWidth="3.5" />
        <circle cx="134" cy="56" r="4.5" fill="#0c2b1d" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Nature & Care",
    desc: "Respecting our green spaces, gardens, and farm animals every day.",
    illustration: (
      <svg viewBox="0 0 200 130" className="w-full h-28" fill="none">
        <ellipse cx="100" cy="114" rx="76" ry="9" fill="#e6f0e8" />
        <rect x="56" y="68" width="7" height="42" rx="3" fill="#0c2b1d" />
        <circle cx="60" cy="54" r="22" fill="#1b5e3f" />
        <circle cx="44" cy="60" r="13" fill="#22c55e" />
        <circle cx="76" cy="60" r="13" fill="#22c55e" />
        <rect x="112" y="72" width="32" height="24" rx="5" fill="#facc15" />
        <path d="M144 78 L162 66" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M112 76 Q98 76 98 86 Q98 96 112 94" stroke="#0c2b1d" strokeWidth="3" fill="none" />
        <path d="M132 110 L132 98" stroke="#1b5e3f" strokeWidth="3" />
        <path d="M132 100 Q122 92 116 96 Q122 104 132 100 Z" fill="#22c55e" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Safety First",
    desc: "Well-maintained grounds and guided safety for pool and adventure activities.",
    illustration: (
      <svg viewBox="0 0 200 130" className="w-full h-28" fill="none">
        <ellipse cx="100" cy="114" rx="76" ry="9" fill="#e6f0e8" />
        <path
          d="M100 20 L138 35 V66 C138 88 120 103 100 110 C80 103 62 88 62 66 V35 L100 20 Z"
          fill="#0c2b1d"
          stroke="#facc15"
          strokeWidth="4"
        />
        <path
          d="M85 64 L95 74 L117 52"
          stroke="#facc15"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M38 104 Q28 84 46 76 Q54 94 38 104 Z" fill="#22c55e" />
        <path d="M162 104 Q172 84 154 76 Q146 94 162 104 Z" fill="#1b5e3f" />
      </svg>
    ),
  },
];

export function CoreValuesShowcase() {
  return (
    <div className="relative">
      {/* Connecting golden-yellow curved line animated on scroll */}
      <svg
        viewBox="0 0 1000 60"
        fill="none"
        className="hidden lg:block w-full h-12 mb-2 pointer-events-none"
        preserveAspectRatio="none"
      >
        <path
          d="M 125 45 Q 250 10, 375 45 T 625 45 T 875 45"
          stroke="#e5ede6"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <motion.path
          d="M 125 45 Q 250 10, 375 45 T 625 45 T 875 45"
          stroke="#eab308"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {CORE_VALUES.map((val, idx) => (
          <motion.div
            key={val.num}
            initial={{ opacity: 0.25, filter: "grayscale(90%)", y: 16 }}
            whileInView={{ opacity: 1, filter: "grayscale(0%)", y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: idx * 0.18, ease: "easeOut" }}
            className="text-center flex flex-col items-center p-4"
          >
            <div className="w-full mb-3">{val.illustration}</div>

            <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full mb-2 bg-[#facc15] text-[#071a11]">
              {val.num}
            </span>

            <h3 className="text-lg font-extrabold text-[#071a11] mb-1.5">
              {val.title}
            </h3>
            <p className="text-xs text-[#3f5949] leading-relaxed">{val.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
