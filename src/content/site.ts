// All website copy lives here.
// Everything marked SAMPLE is made up. Replace it with real data, or remove the section, before launch.

export const site = {
  name: "Pixkad",
  email: "hello@example.com", // SAMPLE
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact",
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Blog", href: "/#blog" },
    { label: "About", href: "/#about" },
  ],
  hero: {
    pill: "Shopify design and development agency",
    titleLines: ["Shopify store design", "that turns visitors", "into buyers"],
  },
  // SAMPLE: demo numbers for the dashboard drawing
  dashboard: {
    label: "Demo store, sample data",
    totalSales: 48250,
    orders: 1284,
    conversionRate: 3.4,
    averageOrder: 62,
    monthly: [18, 24, 22, 31, 29, 38, 36, 48],
    weeklyOrders: [34, 41, 52, 38, 66, 29, 47],
  },
  showcaseNotes: ["Mobile-first product pages", "A faster path to checkout", "Sections your team can edit"],
  tools: ["Liquid", "Hydrogen", "Checkout", "Metafields", "Shopify Flow", "Markets", "Analytics", "APIs"],
  statement: "We plan, design, build and grow your Shopify store, and you can see every step of the work.",
  // SAMPLE
  stats: [
    { value: 120, prefix: "", suffix: "+", label: "Stores launched (sample)" },
    { value: 40, prefix: "", suffix: "%", label: "Average conversion lift (sample)" },
    { value: 15, prefix: "$", suffix: "M", label: "Client sales supported (sample)" },
    { value: 6, prefix: "", suffix: " yrs", label: "Building stores (sample)" },
  ],
  stages: [
    {
      name: "Launch",
      sub: "Your first store",
      text: "You have a product and need a store that looks trustworthy and takes orders from day one.",
      highlight: "We set up theme, payments, shipping and analytics.",
    },
    {
      name: "Grow",
      sub: "More sales",
      text: "You have traffic and orders, and you want more visitors to finish buying.",
      highlight: "We redesign product, cart and landing pages, then test them.",
    },
    {
      name: "Scale",
      sub: "Bigger operations",
      text: "You sell in several markets and manual work is slowing your team down.",
      highlight: "We build custom apps, integrations and automations.",
    },
  ],
  services: [
    { id: "strategy", title: "Store strategy", text: "We study your products, buyers and numbers before drawing anything." },
    { id: "brand", title: "Brand identity", text: "Logo, colour and type that make your store easy to recognise." },
    { id: "theme", title: "Theme design", text: "Custom Shopify themes designed around how your customers shop." },
    { id: "apps", title: "Apps and integrations", text: "Connect stock, email and support tools to your store." },
    { id: "mobile", title: "Mobile shopping", text: "Screens designed for thumbs, with a short path to checkout." },
    { id: "development", title: "Development", text: "Clean Liquid and headless builds that stay fast and editable." },
  ],
  // SAMPLE: replace these names and marks with real client brands after approval
  clients: [
    { name: "North & Co.", mark: "north" },
    { name: "Everwell", mark: "everwell" },
    { name: "Fieldwork", mark: "fieldwork" },
    { name: "Solis", mark: "solis" },
    { name: "Goodform", mark: "goodform" },
  ],
  cases: Array.from({ length: 6 }, (_, i) => ({
    title: `Case study ${i + 1}`,
    text: "Replace with the client's problem, what you changed and the measured result.",
  })),
  reviews: Array.from({ length: 5 }, (_, i) => ({
    name: `Sample client ${i + 1}`,
    role: "Founder",
    rating: 5,
    quote: "Replace this with a real quote from a real client.",
  })),
  launches: Array.from({ length: 6 }, (_, i) => ({
    store: `Sample store ${i + 1}`,
    category: ["Fashion", "Beauty", "Home", "Food", "Fitness", "Electronics"][i],
    work: "Theme design",
    year: "2026",
  })),
  posts: [
    { title: "Why shoppers leave your cart, and what to fix first", tag: "Conversion" },
    { title: "Theme or headless: choosing your Shopify build", tag: "Development" },
    { title: "A product page checklist for mobile buyers", tag: "Design" },
  ],
  // SAMPLE: edit every answer so it matches how you really work
  faqs: [
    { q: "How soon can we start?", a: "After a short call we confirm the scope and a start date." },
    { q: "How does a project run?", a: "Discovery, design, build, testing, launch, then support." },
    { q: "Do you charge a fixed price?", a: "Fixed price for a defined scope, hourly for ongoing work." },
    { q: "Can you move my store to Shopify?", a: "Yes. We plan products, customers, orders and redirects first." },
    { q: "How long does a store take?", a: "It depends on scope. You get a timeline with the quote." },
    { q: "Can my team edit the store afterwards?", a: "Yes. Pages are built from sections you can edit." },
    { q: "Do you redesign existing stores?", a: "Yes, from one page to the whole store." },
    { q: "Do you help after launch?", a: "Yes, with fixes, improvements and new features." },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Behance", href: "#" },
    { label: "X", href: "#" },
  ],
};
