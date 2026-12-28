export type StatWidget = "ux" | "badge" | "avatars" | "chart";

export type ProofStat = {
  number: string;
  description: string;
  widget: StatWidget;
};

export type GrowthStage = {
  title: string;
  paragraph: string;
  highlightLead: string;
  highlightText: string;
  image?: string;
  mockup: "launch" | "growth" | "scale";
};

export type ServicesIntroCopy = {
  title: string;
  subtitle: string;
  buttonLabel: string;
  closingParagraph: string;
};

export const servicesIntroCopy: ServicesIntroCopy = {
  title: "Services",
  subtitle:
    "Whether you need a full Shopify partner or help with one task, we have got you.",
  buttonLabel: "Complete solution",
  closingParagraph:
    "Don't just ask us for a store. Tell us you want more orders this season. We suggest what to change, agree a plan with you, then build it from start to finish.",
};

export const statWidgetContent = {
  uxLabel: "Conversion-first UX",
  chartLabel: "Conversion lift",
  chartSuffix: "%",
  avatarInitials: ["JD", "MK", "AR", "SL"],
} as const;

export const proofHeadline =
  "We plan, design, build, and grow your Shopify store with clear pricing and real care at every step";

// SAMPLE VALUES: replace with real Pixkad figures before launch
export const proofStats: ProofStat[] = [
  {
    number: "100K+",
    description: "In sales made through stores we designed",
    widget: "ux",
  },
  {
    number: "10+",
    description: "Shopify stores designed and launched",
    widget: "badge",
  },
  {
    number: "200K",
    description: "Shoppers visiting our clients' stores every month",
    widget: "avatars",
  },
  {
    number: "24%",
    description: "Average lift in conversion rate after a redesign",
    widget: "chart",
  },
];

export const stagesIntro = {
  title: "Stages of Shopify store growth",
  subtitle:
    "How we usually work with brands, from the first launch to scaling up.",
};

export const growthStages: GrowthStage[] = [
  {
    title: "New store launch",
    paragraph:
      "You have a product and need a store that is ready to sell. We set up Shopify, design the theme, connect payments and shipping, and test the checkout.",
    highlightLead: "Our goal",
    highlightText: " is to get you live and taking your first orders.",
    image: "/new-store-launch.png",
    mockup: "launch",
  },
  {
    title: "Growth",
    paragraph:
      "You are making sales and want more of them. We redesign product and collection pages, speed up mobile and set up email flows.",
    highlightLead: "Our focus",
    highlightText: " is a higher conversion rate and more repeat buyers.",
    image: "/growth-store.png",
    mockup: "growth",
  },
  {
    title: "Scale",
    paragraph:
      "You have steady traffic and rising costs. We remove apps you don't need and smooth out the buying journey.",
    highlightLead: "Our focus",
    highlightText: " is to cut costs and improve user experience.",
    image: "/scale-store.png",
    mockup: "scale",
  },
];

export const stageMockupContent = {
  launch: {
    brand: "FIELDWORK",
    navigation: ["SHOP", "STORY", "JOURNAL"],
    cartCount: "0",
    category: "SPRING / SUMMER 26",
    headline: ["Your new season,", "now live"],
    button: "SHOP THE EDIT",
    sectionTitle: "Made for the everyday",
    sectionDescription: "Thoughtful pieces, designed to go further.",
    products: [
      { name: "Everyday Tote", price: "$48" },
      { name: "Field Jacket", price: "$128" },
      { name: "Weekend Cap", price: "$36" },
    ],
  },
  growth: {
    brand: "FORM / OBJECTS",
    navigation: ["OBJECTS", "OUR STORY"],
    category: "NEW ARRIVAL",
    headline: ["The Everyday", "Carryall"],
    price: "$128.00",
    color: "COLOR: NATURAL CANVAS",
    variantLabel: "SIZE",
    variants: ["ONE SIZE", "GIFT SET"],
    button: "ADD TO CART",
    shippingNote: "Complimentary shipping over $100",
  },
  scale: {
    brand: "NORTH / ADMIN",
    navigationTitle: "OVERVIEW",
    navigation: ["Dashboard", "Orders", "Products", "Customers", "Analytics"],
    title: "Store overview",
    description: "A clear view of how your business is doing.",
    dateRange: "LAST 30 DAYS",
    metrics: [
      { label: "Total sales", value: "$48,290", change: "+12.8%" },
      { label: "Orders", value: "1,284", change: "+8.4%" },
      { label: "Conversion", value: "3.8%", change: "+0.6%" },
    ],
    chartTitle: "Sales over time",
    chartDescription: "Daily revenue · last 30 days",
    ordersTitle: "Recent orders",
    orders: [
      { id: "#10482", status: "Paid", amount: "$128" },
      { id: "#10481", status: "Paid", amount: "$128" },
      { id: "#10480", status: "Paid", amount: "$128" },
      { id: "#10479", status: "Paid", amount: "$128" },
    ],
    productsTitle: "Top products",
    products: [
      { name: "Everyday Carryall", sold: "248 sold" },
      { name: "Canvas Pouch", sold: "186 sold" },
      { name: "Studio Bottle", sold: "129 sold" },
    ],
  },
} as const;
