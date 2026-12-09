import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export function WhatsAppFloat() {
  return (
    <Link
      href="/visit#enquire"
      aria-label="Enquire or Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[#13442e] hover:bg-[#0c2b1d] text-white border-2 border-[#facc15] px-4 py-3 rounded-full shadow-xl transition-transform hover:scale-105"
    >
      <FaWhatsapp className="w-5 h-5 text-[#facc15]" />
      <span className="text-xs font-bold hidden sm:inline">Enquire Now</span>
    </Link>
  );
}
