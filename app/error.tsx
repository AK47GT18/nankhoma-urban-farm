"use client";

import Link from "next/link";

export default function GlobalError() {
  return (
    <section className="min-h-screen bg-[#f8faf6] flex items-center justify-center px-4 text-center">
      <div className="max-w-md space-y-3">
        <p className="text-7xl sm:text-8xl font-extrabold tracking-tight text-[#0c2b1d]">
          5<span className="text-[#eab308]">0</span>0
        </p>
        <h1 className="text-2xl font-extrabold text-[#071a11]">
          Server error
        </h1>
        <p className="text-sm text-[#3f5949] leading-relaxed">
          Something went wrong on our end while loading this page. Please
          refresh, or head over to{" "}
          <Link href="/" className="font-bold text-[#1b5e3f] hover:underline">
            Home
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
