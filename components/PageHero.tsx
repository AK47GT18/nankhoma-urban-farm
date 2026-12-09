import Link from "next/link";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumb: string;
  image?: string;
}

export function PageHero({
  title,
  description,
  breadcrumb,
  image = "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1600&q=80",
}: PageHeroProps) {
  return (
    <section className="relative bg-[#0c2b1d] text-white py-20 lg:py-24 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-[#d8e6dc] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="pt-2 text-xs font-semibold text-[#facc15]">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          <span className="mx-1.5 text-white/60">&gt;&gt;</span>{" "}
          <span className="text-white">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
}
