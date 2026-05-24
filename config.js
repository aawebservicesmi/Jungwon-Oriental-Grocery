// ============================================================
// BUSINESS CONFIG — JUNGWON ORIENTAL GROCERY
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "restaurant",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Jungwon Oriental Grocery",
    shortName: "Jungwon",
    tagline: "Authentic Korean Grocery",
    description:
      "Jungwon Oriental Grocery offers a wide selection of authentic Korean food products, ingredients, and pantry staples in Troy, Michigan. From kimchi and gochujang to fresh produce and seafood, we provide everything needed for Korean cooking.",
    type: "grocery",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#1e3a8a", // deep blue
    secondaryColor: "#3b82f6", // bright blue
    accentColor: "#fbbf24", // amber
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#e0f2fe",
    fontHeading: "Montserrat",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "(248) 528-3911",
    phoneRaw: "2485283911",
    email: "info@jungwonorientalgrocery.com",
    address: {
      street: "2912 E Long Lake Rd",
      city: "Troy",
      state: "MI",
      zip: "48085",
    },
    website: "www.jungwonorientalgrocery.com",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday", time: "10:00 AM – 4:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Finding the freshest Korean ingredients...",
    logoText: "Jungwon",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Products", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Authentic", "Korean", "Grocery", "Fresh"],
    title: "Jungwon Oriental Grocery",
    titleEmoji: "🥢",
    description:
      "Your one‑stop shop for Korean cooking essentials, fresh produce, and specialty ingredients.",
    stats: [
      { number: 0, label: "Products" },
      { number: 0, label: "Happy Customers" },
    ],
    primaryBtn: { label: "Shop Now", href: "#services" },
    secondaryBtn: { label: "Contact Us", href: "#contact" },
    scrollText: "Scroll to explore",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Offerings",
    heading: "Premium Korean Ingredients",
    description:
      "From staple kimchi to specialty sauces, we source the highest quality products for your kitchen.",
    ctaLabel: "Browse Products →",
    ctaHref: "#services",
    items: [
      {
        name: "Kimchi & Ferments",
        description: "Traditional fermented vegetables.",
        badge: "",
      },
      {
        name: "Sauces & Pastes",
        description: "Gochujang, doenjang, and more.",
        badge: "",
      },
      {
        name: "Fresh Produce",
        description: "Seasonal vegetables and herbs.",
        badge: "",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Quality, Freshness, Tradition",
    badgeNumber: "01",
    badgeText: "Our Promise",
    imageAlt: "Fresh produce and Korean pantry items",
    features: [
      {
        icon: "🧄",
        title: "Authentic Sourcing",
        description: "Directly imported from Korean producers.",
      },
      {
        icon: "🥬",
        title: "Fresh Daily",
        description: "Produce delivered daily for peak freshness.",
      },
      {
        icon: "🏪",
        title: "Community Focus",
        description: "Supporting local Korean community events.",
      },
      {
        icon: "📦",
        title: "Convenient Shopping",
        description: "Online ordering and in‑store pickup available.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Bringing Korean Flavors to Troy",
    paragraphs: [
      "Founded to serve the growing Korean community in Troy, Jungwon Oriental Grocery provides authentic ingredients and a welcoming shopping experience.",
      "Our knowledgeable staff helps customers discover new flavors and cooking techniques.",
    ],
    quote: "'Taste the tradition of Korea in every aisle.'",
    quoteTranslation: "We bring authentic Korean flavors to your kitchen.",
    pullQuote: "Your Korean pantry starts here.",
    pullQuoteAuthor: "Jungwon Team",
    ctaLabel: "Visit Us",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Products, Recipes, Events",
    cards: [
      {
        emoji: "🛒",
        title: "In‑Store Shopping",
        body: "Browse our aisles for fresh Korean ingredients.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
      {
        emoji: "💻",
        title: "Online Store",
        body: "Order online for delivery or curbside pickup.",
        ctaLabel: "Shop Online →",
        ctaHref: "#services",
      },
      {
        emoji: "🎉",
        title: "Community Events",
        body: "Cooking classes and cultural celebrations.",
        ctaLabel: "Join Events →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "Wide selection, friendly staff, and authentic products – a must‑visit for Korean cooking.",
    source: "Local Customer",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",
    items: [
      { label: "Welcome Discount", detail: "10% off first purchase" },
      { label: "Monthly Promotion", detail: "Special deals on seasonal items" },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Jungwon Oriental Grocery — Authentic Korean Ingredients",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Products", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

// ============================================================
// END OF CONFIG
// ============================================================
