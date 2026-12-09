export interface Activity {
  id: string;
  title: string;
  category:
    | "Adventure"
    | "Water & Pool"
    | "Farm & Animals"
    | "Creative & Scenic";
  description: string;
  image: string;
  ageRequirement: string;
  duration: string;
  priceNote: string;
  safetyNote: string;
  featured?: boolean;
}

export interface PackagePlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  unit: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  ctaText: string;
}

export interface EventPackage {
  id: string;
  title: string;
  guests: string;
  duration: string;
  includes: string[];
  priceNote: string;
  image: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  category: "Pizza, Chips & Chicken" | "Drinks & Refreshments" | "Bar & Alcohol";
}

export const FARM_INFO = {
  name: "Nankhoma Urban Farm",
  tagline: "Adventure, Farm Experiences, Dining & Nature in Lilongwe",
  location: "Area 49, New Shire, Lilongwe, Malawi",
  plusCode: "3P6R+86Q",
  rating: "4.0",
  reviewCount: 23,
  category: "Adventure, Leisure & Outdoor Recreation",
  instagram: "https://www.instagram.com/nankhomaurbanfarm/",
  facebook: "https://www.facebook.com/p/Nankhomaurbanfarm-61578575256499/",
  tiktok: "https://www.tiktok.com/@nankhomaurbanfarm1?_r=1&_t=ZS-9C1modGrRFE",
  youtubeVisit: "https://www.youtube.com/watch?v=flPC2NdKBrE",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Nankhoma+Urban+Farm+Area+49+New+Shire+Lilongwe",
  hoursNote: "Opening hours to be confirmed with management",
};

export const ACTIVITIES: Activity[] = [
  {
    id: "segway-riding",
    title: "Segway Riding",
    category: "Adventure",
    description:
      "Guided or recreational Segway experiences along scenic farm trails—an exciting way for teens, adults, and groups to explore the grounds.",
    image: "/images/ridibg.jpg",
    ageRequirement: "10+ years (confirm weight/age limits)",
    duration: "20–45 mins per session",
    priceNote: "Per person / session — confirm rate",
    safetyNote: "Helmets & brief orientation provided before riding.",
    featured: true,
  },
  {
    id: "paintball-shooting",
    title: "Paintball Shooting",
    category: "Adventure",
    description:
      "Competitive, adrenaline-filled recreational paintball sessions ideal for friend groups, birthdays, and corporate team-building challenges.",
    image: "/images/tap.jpg",
    ageRequirement: "12+ years",
    duration: "1–2 hours",
    priceNote: "Per person / group package — confirm rate",
    safetyNote: "Full protective masks and safety briefing mandatory.",
    featured: true,
  },
  {
    id: "swimming-pool",
    title: "Outdoor Swimming Pool",
    category: "Water & Pool",
    description:
      "Cool off in our signature outdoor swimming pool surrounded by lush greenery and shaded seating. Ideal for weekend family dips and sunny afternoons.",
    image: "/images/pool.jpg",
    ageRequirement: "All ages (children must be supervised)",
    duration: "Full-day or session access",
    priceNote: "Adult / child rate — confirm at gate",
    safetyNote: "Adult supervision required for children; swimwear recommended.",
    featured: true,
  },
  {
    id: "outdoor-recreation",
    title: "Outdoor Recreation & Family Lawns",
    category: "Adventure",
    description:
      "Spacious manicured lawns and open-air leisure zones for picnics, lawn games, and relaxed family time away from city traffic.",
    image: "/images/picnic.jpg",
    ageRequirement: "All ages",
    duration: "Flexible (2–6 hours)",
    priceNote: "Included with general admission",
    safetyNote: "Open-air grounds; comfortable footwear recommended.",
  },
  {
    id: "rabbit-feeding",
    title: "Rabbit Feeding",
    category: "Farm & Animals",
    description:
      "Interactive, gentle rabbit feeding sessions—a favorite hands-on experience for children and families visiting the farm.",
    image: "/images/petting zoo.jpg",
    ageRequirement: "All ages (kid-friendly)",
    duration: "20–30 mins",
    priceNote: "Per person / feeding session — confirm rate",
    safetyNote: "Gentle handling; follow staff guidance.",
    featured: true,
  },
  {
    id: "bird-watching",
    title: "Bird Watching",
    category: "Farm & Animals",
    description:
      "Observe local birdlife in a peaceful, green urban-farm environment—perfect for nature lovers, photographers, and quiet morning walks.",
    image: "/images/bird.jpg",
    ageRequirement: "All ages",
    duration: "45–90 mins",
    priceNote: "Per person / guided tour — confirm rate",
    safetyNote: "Quiet observation recommended.",
  },
  {
    id: "animal-viewing",
    title: "Farm Animal Viewing",
    category: "Farm & Animals",
    description:
      "Discover and observe farm animals in a clean, well-kept outdoor setting designed for curious young minds and family outings.",
    image: "/images/foam.jpg",
    ageRequirement: "All ages",
    duration: "30–60 mins",
    priceNote: "Confirm if included in admission",
    safetyNote: "Stay behind designated viewing fences.",
  },
  {
    id: "sculpting",
    title: "Creative Sculpting",
    category: "Creative & Scenic",
    description:
      "Hands-on creative sculpting experiences alongside our decorative garden sculptures. Confirm the specific sculpting medium and session schedule.",
    image: "/images/photo.jpg",
    ageRequirement: "6+ years",
    duration: "45–60 mins",
    priceNote: "Per person / session — confirm rate",
    safetyNote: "Materials provided during scheduled sessions.",
  },
  {
    id: "scenic-views",
    title: "Scenic Views & Photo Spots",
    category: "Creative & Scenic",
    description:
      "Relaxation, sightseeing, and photography opportunities across landscaped gardens, viewpoints, and handcrafted decorative features.",
    image: "/images/view.jpg",
    ageRequirement: "All ages",
    duration: "Self-guided",
    priceNote: "Confirm if included in admission",
    safetyNote: "Respect garden displays and viewpoints.",
  },
];

export const PACKAGES: PackagePlan[] = [
  {
    id: "day-visitor",
    name: "Day Visitor Pass",
    subtitle: "General admission & sightseeing",
    price: "Confirm Rate",
    unit: "/ person",
    features: [
      "Farm grounds & scenic views",
      "Photo spots & garden trail",
      "Lawn seating & shaded areas",
      "Add-on: Swimming, Segway, or Rabbit Feeding",
    ],
    ctaText: "Enquire Day Pass",
  },
  {
    id: "adventure-family",
    name: "Adventure & Pool Bundle",
    subtitle: "Most popular weekend choice",
    price: "Confirm Rate",
    unit: "/ person or family",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "General admission + Swimming pool",
      "Choice of Segway or Paintball session",
      "Rabbit feeding & animal viewing",
      "On-site Restaurant dining access",
    ],
    ctaText: "Book Adventure Pass",
  },
  {
    id: "corporate-group",
    name: "Team Building & Groups",
    subtitle: "Corporates, schools & churches",
    price: "Custom Quote",
    unit: "/ group",
    features: [
      "Paintball & Segway group challenges",
      "Dedicated event lawn or venue hire",
      "Group catering from our Restaurant",
      "Coordinated full-day itinerary",
    ],
    ctaText: "Request Group Quote",
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: "team-building",
    title: "Corporate Team Building",
    guests: "15 – 150+ guests",
    duration: "Half-day or full-day",
    includes: [
      "Paintball & Segway team challenges",
      "Outdoor lawn bonding games",
      "Restaurant group catering options",
    ],
    priceNote: "Custom corporate rates — enquire with group size",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "birthdays",
    title: "Birthdays & Children's Parties",
    guests: "10 – 60 guests",
    duration: "Half-day or full-day",
    includes: [
      "Shaded party zone & photo backdrops",
      "Swimming pool & rabbit feeding",
      "Kids' meal packages from Restaurant",
    ],
    priceNote: "Custom packages — enquire with preferred date",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "group-recreation",
    title: "Group Recreation & School Trips",
    guests: "20 – 120 guests",
    duration: "Full-day",
    includes: [
      "Guided animal viewing & bird watching",
      "Creative sculpting & outdoor games",
      "Dedicated picnic & dining areas",
    ],
    priceNote: "Tailored institutional & group pricing",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "garden-celebrations",
    title: "Private Garden Celebrations & Showers",
    guests: "20 – 100 guests",
    duration: "Half-day or full-day",
    includes: [
      "Scenic garden & sculpture photo backdrops",
      "Custom seating & marquee setup",
      "Full Restaurant & bar catering",
    ],
    priceNote: "Custom venue & catering packages",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80",
  },
];

export const RESTAURANT_MENU: MenuItem[] = [
  {
    name: "Wood-Fired / Farmhouse Pizza",
    description: "Freshly baked Margherita, Chicken, or Meat Feast pizza.",
    price: "MK 18,000",
    image: "/images/pizza.jpg",
    category: "Pizza, Chips & Chicken",
  },
  {
    name: "Crispy Chicken & Chips",
    description: "Golden fried or flame-grilled chicken served with crispy chips.",
    price: "MK 12,500",
    image: "/images/pizza1.jpg",
    category: "Pizza, Chips & Chicken",
  },
  {
    name: "Farmhouse Braai & Chicken Platter",
    description: "Chargrilled chicken & cuts served with chips or nsima and salad.",
    price: "MK 25,000",
    image: "/images/bar.jpg",
    category: "Pizza, Chips & Chicken",
  },
  {
    name: "Freshly Pressed Juices & Smoothies",
    description: "Seasonal tropical fruit blends served chilled.",
    price: "MK 4,500",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    category: "Drinks & Refreshments",
  },
  {
    name: "Soft Drinks, Water & Hot Beverages",
    description: "Chilled sodas, bottled water, tea, and freshly brewed coffee.",
    price: "MK 2,000",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
    category: "Drinks & Refreshments",
  },
  {
    name: "Local & Imported Beers",
    description: "Ice-cold lagers and craft beers served at the bar.",
    price: "MK 3,500",
    image:
      "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80",
    category: "Bar & Alcohol",
  },
  {
    name: "Ciders, Wines & Spirits",
    description: "Selection of chilled ciders, wines, and mixed spirits.",
    price: "MK 5,500",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
    category: "Bar & Alcohol",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Sunlit Swimming Pool",
    category: "Swimming Pool",
    image: "/images/pool.jpg",
  },
  {
    id: "g2",
    title: "Poolside Lounging & Fun",
    category: "Swimming Pool",
    image: "/images/pool1.jpg",
  },
  {
    id: "g3",
    title: "Weekend Pool Splash",
    category: "Swimming Pool",
    image: "/images/pool3.jpg",
  },
  {
    id: "g4",
    title: "Paintball & Group Action",
    category: "Adventure",
    image: "/images/tap.jpg",
  },
  {
    id: "g5",
    title: "Paintball Arena",
    category: "Adventure",
    image: "/images/tap1.jpg",
  },
  {
    id: "g6",
    title: "Segway Trail Riding",
    category: "Adventure",
    image: "/images/ridibg.jpg",
  },
  {
    id: "g7",
    title: "Lush Garden Walkways",
    category: "The Farm",
    image: "/images/view.jpg",
  },
  {
    id: "g8",
    title: "Scenic Farm Views",
    category: "The Farm",
    image: "/images/view1.jpg",
  },
  {
    id: "g9",
    title: "Outdoor Photo Spots",
    category: "The Farm",
    image: "/images/photo.jpg",
  },
  {
    id: "g10",
    title: "Rabbit Feeding & Petting Zoo",
    category: "Animals",
    image: "/images/petting zoo.jpg",
  },
  {
    id: "g11",
    title: "Bird Watching",
    category: "Animals",
    image: "/images/bird.jpg",
  },
  {
    id: "g12",
    title: "Wood-Fired Pizza",
    category: "Dining",
    image: "/images/pizza.jpg",
  },
  {
    id: "g13",
    title: "Bar & Refreshments",
    category: "Dining",
    image: "/images/bar.jpg",
  },
  {
    id: "g14",
    title: "Family Picnic Lawns",
    category: "Events",
    image: "/images/picnic.jpg",
  },
  {
    id: "g15",
    title: "Team Building & Celebrations",
    category: "Events",
    image: "/images/event.jpg",
  },
  {
    id: "g16",
    title: "Paintball Group Match",
    category: "Adventure",
    image: "/images/tap3.jpg",
  },
  {
    id: "g17",
    title: "Garden Sunset View",
    category: "The Farm",
    image: "/images/view3.jpg",
  },
  {
    id: "g18",
    title: "Crispy Chicken & Chips",
    category: "Dining",
    image: "/images/pizza1.jpg",
  },
  {
    id: "g19",
    title: "Farmyard & Nature",
    category: "Animals",
    image: "/images/foam.jpg",
  },
];

export interface EventPost {
  id: string;
  title: string;
  category: "Upcoming" | "Family & Kids" | "Corporate" | "Music & Dining";
  date: string;
  time: string;
  summary: string;
  image: string;
}

export const EVENT_POSTS: EventPost[] = [
  {
    id: "weekend-family-splash",
    title: "Weekend Family Splash & Braai",
    category: "Family & Kids",
    date: "Every Saturday & Sunday",
    time: "09:00 AM – 05:30 PM",
    summary:
      "Bring the whole family for swimming, rabbit feeding, lawn games, and freshly grilled platters from our restaurant.",
    image:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "paintball-segway-challenge",
    title: "Corporate Paintball & Segway Challenge",
    category: "Corporate",
    date: "Bookings Open All Month",
    time: "Flexible Half-Day / Full-Day",
    summary:
      "Boost team spirit with competitive paintball matches, guided Segway trails, and group catering packages.",
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "sunday-garden-grill",
    title: "Sunday Garden Grill & Acoustic Chill",
    category: "Music & Dining",
    date: "Every Sunday",
    time: "12:00 PM – 06:00 PM",
    summary:
      "Unwind in our scenic gardens with wood-fired pizza, crispy chicken & chips, chilled drinks, and relaxed weekend vibes.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "kids-birthday-bash",
    title: "Kids' Birthday & Sculpting Parties",
    category: "Upcoming",
    date: "Custom Dates Available",
    time: "Morning or Afternoon Sessions",
    summary:
      "Celebrate with shaded party lawns, rabbit feeding, creative sculpting, and kid-friendly meal platters.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80",
  },
];

export const FAQS = [
  {
    q: "Where is Nankhoma Urban Farm located?",
    a: "We are located in Area 49, New Shire, Lilongwe, Malawi (Google Maps Plus Code: 3P6R+86Q). You can use the Google Maps link on our Visit & Contact page for turn-by-turn directions.",
  },
  {
    q: "What adventure and farm activities are available?",
    a: "Visitors can enjoy Segway riding, paintball shooting, swimming, rabbit feeding, bird watching, animal viewing, creative sculpting, scenic photo spots, and dining at our on-site restaurant.",
  },
  {
    q: "Do you host corporate team building and private events?",
    a: "Yes! We have dedicated Team Building & Events packages for corporates, schools, churches, and birthday celebrations. Visit our Events & Team Building page to request a custom quote.",
  },
  {
    q: "Is there a restaurant on site?",
    a: "Yes, our on-site restaurant serves grilled mains, light bites, and refreshing drinks. Check our Restaurant page for menu highlights and operating hours.",
  },
];
