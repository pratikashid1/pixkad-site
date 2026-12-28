type ServiceCardPosition = {
  column: "left" | "right";
  mobileOrder: number;
};

export type ServiceCardSlot =
  | (ServiceCardPosition & {
      id: "strategy";
      title: "Store Strategy";
      status: "ready";
      visual: "strategy";
      description: string;
    })
  | (ServiceCardPosition & {
      id: "brand";
      title: "Brand Design";
      status: "ready";
      visual: "brand";
      description: string;
    })
  | (ServiceCardPosition & {
      id: "apps";
      title: "Apps & Automation";
      status: "ready";
      visual: "apps";
      description: string;
    })
  | (ServiceCardPosition & {
      id: "store";
      title: "Store Design";
      status: "ready";
      visual: "store";
      description: string;
    })
  | (ServiceCardPosition & {
      id: "mobile";
      title: "Mobile Experience";
      status: "ready";
      visual: "mobile";
      description: string;
    })
  | (ServiceCardPosition & {
      id: "development";
      title: "Development";
      status: "ready";
      visual: "development";
      description: string;
    });

export const serviceCardSlots = [
  {
    id: "strategy",
    title: "Store Strategy",
    status: "ready",
    visual: "strategy",
    column: "left",
    mobileOrder: 1,
    description:
      "We study your products, buyers and competitors, then plan a store that is built to sell.",
  },
  {
    id: "brand",
    title: "Brand Design",
    status: "ready",
    visual: "brand",
    column: "right",
    mobileOrder: 2,
    description:
      "We design logos, colours and visuals that show what your brand stands for and match your offer.",
  },
  {
    id: "apps",
    title: "Apps & Automation",
    status: "ready",
    visual: "apps",
    column: "left",
    mobileOrder: 3,
    description:
      "We connect the apps your store needs and automate repeat work, so orders, email and stock stay in step.",
  },
  {
    id: "store",
    title: "Store Design",
    status: "ready",
    visual: "store",
    column: "right",
    mobileOrder: 4,
    description:
      "We don't just design pages. We build a Shopify storefront that sells and is easy to manage.",
  },
  {
    id: "mobile",
    title: "Mobile Experience",
    status: "ready",
    visual: "mobile",
    column: "left",
    mobileOrder: 5,
    description:
      "Most shoppers buy on their phones. We make your store fast and easy to use on a small screen.",
  },
  {
    id: "development",
    title: "Development",
    status: "ready",
    visual: "development",
    column: "right",
    mobileOrder: 6,
    description:
      "Custom Liquid themes, clean code and careful testing, so your store stays quick as it grows.",
  },
] satisfies readonly ServiceCardSlot[];

export type StoreMockupScreen = {
  id: "atelier" | "fieldwork" | "goodform";
  theme: "atelier" | "fieldwork" | "goodform";
  brand: string;
  eyebrow: string;
  headline: string;
  button: string;
  image?: string;
};

export const storeMockupScreens: readonly StoreMockupScreen[] = [
  {
    id: "atelier",
    theme: "atelier",
    brand: "MODA",
    eyebrow: "NEW COLLECTION",
    headline: "Elevate Your Style",
    button: "SHOP NOW",
    image: "/store-moda.png",
  },
  {
    id: "fieldwork",
    theme: "fieldwork",
    brand: "BESTSHOP",
    eyebrow: "PREMIUM THERMOS",
    headline: "Everyday essentials",
    button: "SHOP NOW",
    image: "/store-bestshop.png",
  },
  {
    id: "goodform",
    theme: "goodform",
    brand: "GLOWCARE",
    eyebrow: "BEAUTY AND WELLNESS",
    headline: "Beauty for every day",
    button: "SHOP NOW",
    image: "/store-glowcare.png",
  },
];
