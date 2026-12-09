"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/experiences", label: "Activities" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#071a11]/95 backdrop-blur-md shadow-lg border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-[#facc15] flex items-center justify-center text-[#071a11] shadow-sm group-hover:scale-105 transition-transform">
            <FaLeaf className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-extrabold text-lg tracking-tight text-white">
              Nankhoma
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#facc15]">
              Urban Farm
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#facc15] border-b-2 border-[#facc15]"
                    : "text-white/90 hover:text-[#facc15]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/visit#enquire"
            className="hidden sm:inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-all"
          >
            Book a Visit
            <FiArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2.5 rounded-xl bg-white/15 text-white hover:bg-white/25"
          >
            {open ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#071a11]/98 backdrop-blur-md border-t border-white/10 px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold ${
                  active
                    ? "bg-[#facc15] text-[#071a11]"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/visit#enquire"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 w-full bg-[#facc15] text-[#071a11] font-bold text-sm px-5 py-3 rounded-xl"
          >
            Book a Visit
            <FiArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
