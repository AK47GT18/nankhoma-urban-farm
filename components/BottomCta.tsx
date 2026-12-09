import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export function BottomCta() {
  return (
    <section className="relative py-14 bg-[#071a11] text-white overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1600&q=80"
        alt="Group outing at Nankhoma Urban Farm"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071a11]/90 via-[#13442e]/80 to-[#facc15]/30" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#071a11] bg-[#facc15] px-3.5 py-1 rounded-full">
          Plan Your Outing Today
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
          Ready for Adventure, Dining &amp;{" "}
          <span className="text-[#facc15]">Unforgettable Memories?</span>
        </h2>
        <p className="text-sm text-[#d8e6dc] max-w-xl mx-auto">
          Book your family weekend, Segway &amp; paintball session, or
          corporate team-building day in Area 49, New Shire, Lilongwe.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/visit#enquire"
            className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-sm px-7 py-3 rounded-full shadow-lg transition-all"
          >
            Book Your Visit
            <FiArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-sm px-7 py-3 rounded-full transition-all"
          >
            View Activities
          </Link>
        </div>
      </div>
    </section>
  );
}
