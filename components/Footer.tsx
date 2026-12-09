import Link from "next/link";
import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from "react-icons/fa";
import { FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FARM_INFO } from "@/data/farmData";

export function Footer() {
  return (
    <footer className="bg-[#071a11] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <a
                href={FARM_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href={FARM_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a
                href={FARM_INFO.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
              >
                <FaTiktok className="w-4 h-4" />
              </a>
              <a
                href={FARM_INFO.youtubeVisit}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#facc15] hover:text-[#071a11] flex items-center justify-center transition-colors"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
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
                  Photo & Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/visit" className="hover:text-[#facc15] transition-colors">
                  Visit & Contact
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
                  Family & Kids Activities
                </Link>
              </li>
              <li>
                <Link href="/experiences#activities" className="hover:text-[#facc15] transition-colors">
                  Photo Spots & Sculptures
                </Link>
              </li>
              <li>
                <Link href="/experiences#events" className="hover:text-[#facc15] transition-colors">
                  Birthdays & Private Events
                </Link>
              </li>
              <li>
                <Link href="/experiences#packages" className="hover:text-[#facc15] transition-colors">
                  Group & School Packages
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
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071a11] bg-[#facc15] hover:bg-[#eab308] px-4 py-2 rounded-full transition-colors mt-2"
            >
              Get Directions
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9cb8a5]">
          <p>© 2026 Nankhoma Urban Farm. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/visit" className="hover:text-[#facc15] transition-colors">
              Plan Your Visit
            </Link>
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
      </div>
    </footer>
  );
}
