// All website copy lives here.
// Everything marked SAMPLE is made up. Replace it with real data, or remove the section, before launch.

export const site = {
  name: "Pixkad",
  email: "hello@example.com", // SAMPLE
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact",
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ's", href: "/#questions-and-answers" },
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
  cases: [
    {
      title: "North & Co.",
      text: "A clothing brand needed a faster, clearer mobile shopping journey. We rebuilt its collection pages and checkout flow, lifting conversion by 24%.",
    },
    {
      title: "Everwell",
      text: "A growing wellness store was held back by a cluttered product experience. A redesigned catalogue and bundle strategy increased average order value by 18%.",
    },
    {
      title: "Goodform",
      text: "This furniture label needed a premium store that was easy to manage. We created flexible product pages and launched with 32% more completed checkouts.",
    },
    {
      title: "Solis",
      text: "A seasonal accessories brand struggled with app overload and slow pages. We simplified the theme and integrations, improving mobile speed by 41%.",
    },
    {
      title: "Fieldwork",
      text: "Fieldwork needed a clearer route from launch campaign to purchase. We redesigned key landing pages and grew first-month revenue by 28%.",
    },
    {
      title: "Forma",
      text: "A homewares store needed a scalable design system across 80+ products. We built reusable sections and reduced new product setup time by 60%.",
    },
  ],
  reviews: [
    {
      name: "Maya Thompson",
      role: "Founder, North & Co.",
      rating: 4.5,
      quote: "The new store feels clear, premium and easy to shop. Mobile sales started improving within the first month.",
    },
    {
      name: "Daniel Kim",
      role: "Co-founder, Everwell",
      rating: 4.5,
      quote: "They understood the customer journey and turned a cluttered catalogue into a smooth, conversion-led experience.",
    },
    {
      name: "Sophia Laurent",
      role: "Creative Director, Goodform",
      rating: 5,
      quote: "Every detail feels considered, from the product pages to the checkout. The team made a complex launch feel simple.",
    },
    {
      name: "Alex Morgan",
      role: "E-commerce Lead, Solis",
      rating: 5,
      quote: "Our store is now much faster and far easier for the team to manage. We saw stronger engagement right after launch.",
    },
    {
      name: "Priya Shah",
      role: "Owner, Fieldwork",
      rating: 5,
      quote: "Pixkad gave us a sharp launch strategy and a storefront that finally matches the quality of our products.",
    },
  ],
  launches: [
    {
      store: "Dial Fashion",
      category: "Fashion",
      work: "Fashion store design",
      year: "2026",
      image: "/launch-fashion.png",
    },
    {
      store: "GizmoHub",
      category: "Electronics",
      work: "Tech store development",
      year: "2026",
      image: "/launch-electronics.png",
    },
    {
      store: "DEWE Skin",
      category: "Beauty",
      work: "Beauty store & brand",
      year: "2026",
      image: "/launch-beauty.png",
    },
    {
      store: "John Clothes",
      category: "Lifestyle",
      work: "Lifestyle store redesign",
      year: "2025",
      image: "/launch-lifestyle.png",
    },
    {
      store: "Soko Glam",
      category: "Wellness",
      work: "Skincare store launch",
      year: "2025",
      image: "/launch-wellness.png",
    },
    {
      store: "Forma Home",
      category: "Homewares",
      work: "Homeware store design",
      year: "2025",
      image: "/launch-homeware.png",
    },
  ],
  faqs: [
    {
      q: "Can you build a Shopify store from scratch?",
      a: "Yes. I can set up and design a complete Shopify store, including the layout, products, branding, essential apps, and other required store elements.",
    },
    {
      q: "Can you redesign my existing Shopify store?",
      a: "Absolutely. I can redesign your existing store to give it a more modern, professional, mobile-friendly, and conversion-focused look.",
    },
    {
      q: "Can you build a one-product or dropshipping store?",
      a: "Yes. I can create both one-product stores and dropshipping stores, including product setup, store design, branding, and the required apps.",
    },
    {
      q: "Can you help me choose winning products?",
      a: "Yes. Product research is included in the relevant packages, and I can help identify products with good market potential based on your niche and target audience.",
    },
    {
      q: "Can you customize a Shopify theme?",
      a: "Yes. I can customize your Shopify theme to match your brand, improve the layout, and create a smoother shopping experience across desktop and mobile.",
    },
    {
      q: "Can you migrate my WooCommerce store to Shopify?",
      a: "Yes. I can help migrate your WooCommerce store to Shopify while keeping the important store data and structure properly organized.",
    },
    {
      q: "Can you integrate Shopify apps?",
      a: "Yes. I can install and configure the apps your store needs, such as reviews, upsells, marketing, and other essential eCommerce features.",
    },
    {
      q: "Is SEO included in the Shopify store?",
      a: "Yes. Basic on-page SEO is included, such as page titles, meta descriptions and image alt text. Ongoing SEO, such as keyword research and content writing, is quoted separately.",
    },
    {
      q: "Do I need to buy a premium Shopify theme?",
      a: "No. I can work with your existing theme or a suitable free theme.",
    },
    {
      q: "Do you also design a logo?",
      a: "Yes. Logo creation is part of the service, so your store looks complete and consistent.",
    },
    {
      q: "How long does it take to build a store?",
      a: "A starter store with up to 10 products is delivered in 5 days. Larger or custom stores can take longer, depending on what you need.",
    },
    {
      q: "Do you offer support after the store is launched?",
      a: "Yes. I offer post-launch support and can help with store management, optimization and scaling.",
    },
  ],
  socials: [
    { label: "X", href: "https://x.com/pixkad" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/pixkad" },
    { label: "Instagram", href: "https://www.instagram.com/pixkad_" },
  ],
};
