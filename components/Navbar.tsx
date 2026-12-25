"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useScroll,
  useSpring,
} from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/experiences", label: "Activities" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
];

function PulseItem({
  pulseKey,
  delay,
  className = "",
  children,
}: {
  pulseKey: number;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  const controls = useAnimationControls();

  useEffect(() => {
    if (pulseKey === 0) return;
    controls.start({
      scale: [1, 1.06, 1],
      transition: {
        duration: 0.48,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    });
  }, [pulseKey, delay, controls]);

  return (
    <motion.div animate={controls} className={className}>
      {children}
    </motion.div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let wasScrolled = window.scrollY > 24;

    const onScroll = () => {
      const nowScrolled = window.scrollY > 24;
      setScrolled(nowScrolled);

      if (nowScrolled && !wasScrolled) {
        setPulseKey((key) => key + 1);
      }

      wasScrolled = nowScrolled;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLight = open || scrolled;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLight
          ? "bg-white/95 backdrop-blur-md text-[#071a11] shadow-md border-b border-[#e5ede6]"
          : "bg-transparent"
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] bg-gradient-to-r from-[#1b5e3f] via-[#facc15] to-[#eab308] origin-left"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <PulseItem pulseKey={pulseKey} delay={0} className="inline-flex">
          <Link href="/" className="flex items-center gap-2.5 group">
            <motion.img
              whileHover={{ rotate: -6, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              src="/logo.jpg"
              alt="Nankhoma Urban Farm Logo"
              className="w-10 h-10 rounded-full object-cover shadow-sm"
            />
            <div className="leading-tight">
              <span
                className={`block font-extrabold text-lg tracking-tight transition-colors ${
                  isLight ? "text-[#071a11]" : "text-white"
                }`}
              >
                Nankhoma
              </span>
              <span
                className={`block text-[10px] font-semibold uppercase tracking-widest transition-colors ${
                  isLight ? "text-[#1b5e3f]" : "text-[#facc15]"
                }`}
              >
                Urban Farm
              </span>
            </div>
          </Link>
        </PulseItem>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link, idx) => {
            const active = pathname === link.href;
            return (
              <PulseItem
                key={link.href}
                pulseKey={pulseKey}
                delay={0.04 + idx * 0.03}
                className="inline-flex"
              >
                <Link
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? isLight
                        ? "text-[#1b5e3f]"
                        : "text-[#facc15]"
                      : isLight
                      ? "text-[#071a11] hover:text-[#1b5e3f]"
                      : "text-white/90 hover:text-[#facc15]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-[2.5px] rounded-full bg-[#facc15]"
                    />
                  )}
                </Link>
              </PulseItem>
            );
          })}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <PulseItem
            pulseKey={pulseKey}
            delay={0.04 + NAV_LINKS.length * 0.03}
            className="hidden sm:block"
          >
            <motion.div
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              <Link
                href="/visit"
                className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-colors"
              >
                Book a Visit
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </PulseItem>

          <PulseItem
            pulseKey={pulseKey}
            delay={0.09 + NAV_LINKS.length * 0.03}
            className="lg:hidden"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              className={`p-2 transition-colors cursor-pointer ${
                isLight ? "text-[#071a11]" : "text-white hover:text-[#facc15]"
              }`}
            >
              {open ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </motion.button>
          </PulseItem>
        </div>
      </div>

      {/* Mobile menu (animated dropdown) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white border-t border-[#e5ede6] overflow-hidden shadow-xl"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((link, idx) => {
                const active = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#facc15] text-[#071a11]"
                          : "text-[#071a11] hover:bg-[#f8faf6]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.04, duration: 0.25 }}
              >
                <Link
                  href="/visit"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 w-full bg-[#facc15] text-[#071a11] font-bold text-sm px-5 py-3 rounded-xl"
                >
                  Book a Visit
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
