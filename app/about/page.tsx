import Link from "next/link";
import { FiCheck, FiCompass, FiShield, FiSun } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { CoreValuesShowcase } from "@/components/CoreValuesShowcase";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Green-Tinted Hero Banner (matching reference) */}
      <section className="relative bg-[#0c2b1d] text-white py-20 lg:py-26 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1600&q=80"
          alt="Nankhoma Urban Farm lush greenery"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            About Us
          </h1>
          <p className="text-sm sm:text-base text-[#d8e6dc] max-w-2xl mx-auto leading-relaxed">
            Discover Nankhoma Urban Farm in Area 49, New Shire, Lilongwe—where
            adventure, farm experiences, dining, and nature come together for
            families, friends, and corporate groups.
          </p>
          <div className="pt-2 text-xs font-semibold text-[#facc15]">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-white/60">&gt;&gt;</span>{" "}
            <span className="text-white">About Us</span>
          </div>
        </div>
      </section>

      {/* 2. "A Paradise Urban Farm" 3-Column Section (matching reference) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Title + 4 Stats + CTA */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                About Nankhoma
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11] mt-1 leading-tight">
                A Paradise Urban Farm
              </h2>
              <p className="text-sm text-[#3f5949] mt-3 leading-relaxed">
                More than a conventional farm, Nankhoma combines outdoor
                adventure, animal encounters, poolside relaxation, and fresh
                dining in one welcoming destination.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-2">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  4.0★
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  Google Rating (23 Reviews)
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  9+
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  Outdoor &amp; Farm Experiences
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  Area 49
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  New Shire, Lilongwe
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1d]">
                  All Ages
                </p>
                <p className="text-xs text-[#3f5949] font-medium">
                  Families &amp; Groups
                </p>
              </div>
            </div>

            <Link
              href="/experiences"
              className="inline-flex items-center justify-center bg-[#0c2b1d] hover:bg-[#13442e] text-[#facc15] font-bold text-xs px-6 py-3 rounded-full transition-colors"
            >
              Explore Experiences
            </Link>
          </div>

          {/* Center Column: Staggered 3-Photo Collage + Green Badge */}
          <div className="lg:col-span-4 relative space-y-4">
            <img
              src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=700&q=80"
              alt="Swimming pool at Nankhoma"
              className="rounded-2xl w-4/5 h-36 object-cover shadow-md"
            />
            <div className="relative flex justify-end">
              <img
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=80"
                alt="Family outdoor recreation"
                className="rounded-2xl w-4/5 h-44 object-cover shadow-md"
              />
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 bg-[#0c2b1d] text-white p-4 rounded-2xl shadow-xl border-2 border-[#facc15] max-w-[140px]">
                <FaLeaf className="w-5 h-5 text-[#facc15] mb-1.5" />
                <p className="text-xs font-bold leading-snug">
                  Embrace the nature &amp; fun
                </p>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=700&q=80"
              alt="Rabbit feeding experience"
              className="rounded-2xl w-4/5 h-36 object-cover shadow-md"
            />
          </div>

          {/* Right Column: Narrative & Checkmarks */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071a11] leading-tight">
              Authentic Nature &amp; Adventure, Where Fun Knows No Bounds
            </h3>
            <p className="text-sm text-[#3f5949] leading-relaxed">
              From Segway riding and paintball shooting to rabbit feeding,
              bird watching, sculpting, and dining at our on-site restaurant,
              every visit offers something new.
            </p>
            <ul className="space-y-2.5 text-sm font-semibold text-[#0c2b1d]">
              <li className="flex items-center gap-2.5">
                <FiCheck className="text-[#1b5e3f] shrink-0" />
                <span>Fresh Air, Lush Lawns &amp; Scenic Views</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiCheck className="text-[#1b5e3f] shrink-0" />
                <span>Adventure Sports &amp; Poolside Leisure</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiCheck className="text-[#1b5e3f] shrink-0" />
                <span>On-Site Restaurant &amp; Group Catering</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiCheck className="text-[#1b5e3f] shrink-0" />
                <span>Ideal for Families, Schools &amp; Corporates</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Green-Tinted Scenic Banner (matching reference) */}
      <section className="relative bg-[#0c2b1d] text-white py-20 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1600&q=80"
          alt="Outdoor gatherings at Nankhoma Urban Farm"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#facc15]">
            Discover Nankhoma
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Endless beauty, natural charm
          </h2>
          <p className="text-sm sm:text-base text-[#d8e6dc] leading-relaxed">
            Whether you are planning a weekend family escape, a corporate
            team-building day, or a birthday celebration, Nankhoma Urban Farm
            is your outdoor haven in Lilongwe.
          </p>
          <div className="pt-2">
            <Link
              href="/visit#enquire"
              className="inline-flex items-center justify-center bg-[#facc15] hover:bg-[#eab308] text-[#071a11] font-bold text-xs px-7 py-3 rounded-full transition-colors"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>

      {/* 4. "Why Nankhoma" Section (matching reference) */}
      <section className="py-20 bg-[#f8faf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: 4 Leaf-Shaped Photos + 2 Feature Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=700&q=80"
                alt="Paintball adventure"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80"
                alt="Restaurant dining"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md mt-4"
              />
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=700&q=80"
                alt="Swimming pool"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=700&q=80"
                alt="Rabbit feeding and nature"
                className="rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl h-44 w-full object-cover shadow-md mt-4"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#e5ede6] rounded-2xl p-5 shadow-sm">
                <h4 className="font-extrabold text-[#071a11] mb-1">
                  Adventure
                </h4>
                <p className="text-xs text-[#3f5949] leading-relaxed">
                  Segway riding, paintball shooting, and active outdoor games
                  for groups and thrill-seekers.
                </p>
              </div>
              <div className="bg-white border border-[#e5ede6] rounded-2xl p-5 shadow-sm">
                <h4 className="font-extrabold text-[#071a11] mb-1">
                  Serenity
                </h4>
                <p className="text-xs text-[#3f5949] leading-relaxed">
                  Peaceful bird watching, scenic viewpoints, and shaded
                  gardens to unwind with family.
                </p>
              </div>
            </div>
          </div>

          {/* Right: "Perfect Destination" + 3 Icon Rows */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
                Why Nankhoma
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11] mt-1 leading-tight">
                Perfect Destination for Family &amp; Group Outings
              </h2>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                  <FiCompass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#071a11]">
                    All-in-One Recreation
                  </h4>
                  <p className="text-sm text-[#3f5949] leading-relaxed">
                    Swimming, adventure sports, farm animals, sculpting, and
                    dining—all in one convenient Area 49 location.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                  <FiSun className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#071a11]">
                    Nature &amp; Hospitality
                  </h4>
                  <p className="text-sm text-[#3f5949] leading-relaxed">
                    Enjoy fresh air, green lawns, and warm Malawian hospitality
                    with on-site restaurant service.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0c2b1d] text-[#facc15] flex items-center justify-center shrink-0">
                  <FiShield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#071a11]">
                    Welcoming &amp; Safe Community
                  </h4>
                  <p className="text-sm text-[#3f5949] leading-relaxed">
                    Designed for families, children, school trips, and
                    corporate teams to connect safely outdoors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Full-Width Vision & Mission */}
      <section className="py-20 bg-[#071a11] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#facc15] text-[#071a11] rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl p-8 sm:p-10 space-y-3 shadow-xl">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest bg-[#071a11] text-[#facc15] px-3.5 py-1 rounded-full">
                Our Vision
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Lilongwe&apos;s Favorite Outdoor Escape
              </h3>
              <p className="text-sm text-[#1e3a2b] leading-relaxed font-medium">
                To be the leading family-oriented leisure, adventure, and
                agri-tourism destination in Malawi—where nature, recreation,
                and warm hospitality bring people together.
              </p>
            </div>

            <div className="bg-[#0c2b1d] border border-white/15 text-white rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl p-8 sm:p-10 space-y-3 shadow-xl">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest bg-[#13442e] text-[#facc15] px-3.5 py-1 rounded-full">
                Our Mission
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Memorable Experiences for Every Guest
              </h3>
              <p className="text-sm text-[#d8e6dc] leading-relaxed">
                To provide safe, engaging outdoor activities, clean facilities,
                freshly prepared dining, and tailored group spaces that create
                lasting memories for families, schools, and corporate teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Full-Width White Core Values Section */}
      <section className="py-14 bg-white text-[#071a11]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1b5e3f]">
              What Guides Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071a11]">
              Our Core Values
            </h2>
          </div>

          <CoreValuesShowcase />
        </div>
      </section>
    </div>
  );
}
