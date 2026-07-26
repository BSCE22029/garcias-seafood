// Central content/config file. Swap this file (+ tailwind color tokens) to retarget
// the entire template at a different client — all pages/components read from here.

export const siteConfig = {
  name: "Garcia's Seafood Grille & Fish Market",
  tagline: "Miami's Family-Run Seafood Grille & Fish Market",
  industry: "fast-food" as const, // reusing the restaurant template architecture
  domain: "https://garciasmiami-demo.com",
  description:
    "Garcia's Seafood Grille & Fish Market is a Miami River institution — dockside-fresh seafood, a working fish counter, and three generations of the Garcia family behind it.",
  owner: "Maria Garcia, Esteban Garcia Jr., and Luis Garcia",
  address: "398 NW North River Dr, Miami, FL 33128",
  phone: "(305) 375-0765",
  phoneAlt: "Not publicly available",
  whatsapp: "13053750765",
  email: "info@garciasmiami-demo.com",
  mapsEmbedQuery: "Garcia%27s+Seafood+Grille+%26+Fish+Market+398+NW+North+River+Dr+Miami+FL",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Garcia%27s+Seafood+Grille+%26+Fish+Market+398+NW+North+River+Dr+Miami+FL+33128",
  social: {
    facebook: "https://www.facebook.com/GarciasSeafood",
    instagram: "https://www.instagram.com/garciasseafood/",
  },
  stats: [
    { label: "Google Reviews", value: "~4,200" },
    { label: "Yelp Reviews", value: "1,442" },
    { label: "Generations Strong", value: "3rd" },
  ],
  // Specific hours were not publicly available at research time — showing a
  // call-to-confirm note rather than inventing times that could be wrong.
  hours: [{ day: "Hours", time: "Call ahead to confirm — hours vary by season" }],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks: [string, string][] = [
  ["/menu", "Menu"],
  ["/gallery", "Gallery"],
  ["/testimonials", "Reviews"],
  ["/faqs", "FAQs"],
  ["/privacy-policy", "Privacy Policy"],
];

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: "bestseller" | "new" | "spicy";
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

// SAMPLE MENU CONTENT — Garcia's real menu/pricing was not publicly available at
// research time. This is realistic seafood-restaurant-industry-standard content to
// demonstrate the template — replace with the real menu before launch.
export const menu: MenuCategory[] = [
  {
    id: "market-fresh",
    name: "From the Fish Counter",
    items: [
      { name: "Today's Catch (Market Price)", description: "Whatever came off the boat this morning — ask your server.", price: "Market Price", tag: "bestseller" },
      { name: "Stone Crab Claws (in season)", description: "Chilled, cracked, mustard sauce.", price: "Market Price" },
    ],
  },
  {
    id: "starters",
    name: "Starters",
    items: [
      { name: "Conch Fritters", description: "House-made, sweet chili dipping sauce.", price: "$12", tag: "bestseller" },
      { name: "Ceviche Mixto", description: "Shrimp, fish, and octopus, citrus-cured.", price: "$16" },
    ],
  },
  {
    id: "grille",
    name: "From the Grille",
    items: [
      { name: "Whole Grilled Snapper", description: "Market-fresh, citrus-garlic marinade, rice and beans.", price: "$34", tag: "bestseller" },
      { name: "Garlic Butter Shrimp", description: "Jumbo shrimp, garlic butter, white rice.", price: "$24" },
      { name: "Seafood Paella", description: "Shrimp, mussels, calamari, saffron rice — serves two.", price: "$52", tag: "new" },
    ],
  },
  {
    id: "sandwiches",
    name: "Sandwiches & Baskets",
    items: [
      { name: "Fried Fish Sandwich", description: "Catch of the day, fries, coleslaw.", price: "$16" },
      { name: "Shrimp Basket", description: "Golden fried shrimp, fries, cocktail sauce.", price: "$18" },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      { name: "Key Lime Pie", description: "A Florida classic, graham crust, whipped cream.", price: "$9", tag: "bestseller" },
    ],
  },
];

// SAMPLE TESTIMONIALS (fictional) — for demo/pitch purposes only.
// Replace with real customer reviews before launch.
export const testimonials = [
  {
    name: "Alicia M.",
    location: "Miami, FL",
    quote:
      "Nearly 4,000 reviews and every one of them is right — this is the real deal. The whole grilled snapper is unbeatable.",
    rating: 5,
  },
  {
    name: "Roberto S.",
    location: "Miami, FL",
    quote: "Buy your fish at the counter, then eat it grilled ten feet away. Three generations of doing it right.",
    rating: 5,
  },
  {
    name: "Diane K.",
    location: "Coral Gables, FL",
    quote: "A true Miami River institution. The Garcia family treats every table like regulars.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "Can I buy fresh fish to take home?",
    a: "Yes — our fish market counter is open alongside the grille, with the same day's fresh catch.",
  },
  {
    q: "Do you take reservations?",
    a: "We welcome walk-ins and also take reservations for larger groups — call us at (305) 375-0765.",
  },
  {
    q: "Is parking available?",
    a: "Yes, on-site parking is available for guests.",
  },
  {
    q: "Do you offer takeout?",
    a: "Yes, call ahead and we'll have your order ready for pickup.",
  },
  {
    q: "What are your hours?",
    a: "Hours vary by season and day of week — please call us at (305) 375-0765 to confirm before you visit.",
  },
];

export const galleryPlaceholders = [
  "The Fish Market Counter",
  "Whole Grilled Snapper",
  "Riverside Dining",
  "Today's Catch on Ice",
  "The Garcia Family",
  "Seafood Paella",
  "The Working Dock",
  "Key Lime Pie",
];
