export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "label"; text: string }
  | { type: "list"; items: string[] }
  | { type: "figure"; src: string; alt: string; caption: string };

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  blocks: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-shoppers-leave-your-cart-and-what-to-fix-first",
    title: "Why shoppers leave your cart, and what to fix first",
    category: "Conversion",
    excerpt:
      "A clear cart and a predictable checkout help shoppers understand the total, trust the next step, and finish buying.",
    cover: "/blog/blog-conversion.png",
    coverAlt: "Shopping cart showing selected products, shipping options, totals, and checkout",
    blocks: [
      {
        type: "paragraph",
        text: "A shopper can like your product, trust your brand, and still leave before paying. That does not always mean the product is wrong. The cart may have introduced a surprise, the checkout may feel unfamiliar, or a small usability problem may have made the next step harder than expected.",
      },
      {
        type: "paragraph",
        text: "Cart abandonment is useful to study because it happens near the end of the buying journey. Look at what the shopper sees and needs at that moment before adding another promotion or installing another app.",
      },
      {
        type: "paragraph",
        text: "Start with a simple review on your own phone. Add a product, change its quantity, check delivery details, and continue through the available payment steps. Note every point where you have to stop and think.",
      },
      { type: "h2", text: "Show the full cost early" },
      {
        type: "paragraph",
        text: "Unexpected costs are one of the most avoidable reasons for doubt. If delivery, taxes, or a required fee only become clear at the last screen, the shopper has to revise the decision they already made. Make shipping expectations visible on product pages and in the cart, and make any conditions easy to understand.",
      },
      { type: "h2", text: "Keep the cart easy to review" },
      {
        type: "paragraph",
        text: "The cart should confirm the shopper's choice, not make them repeat their research. Show a readable product name, selected option, quantity, and price. Keep remove and quantity controls easy to find, and make the update visible when someone changes an item.",
      },
      {
        type: "paragraph",
        text: "A cart that hides product details or sends people back to the product page for every correction interrupts momentum. If you sell variants, display the chosen size, colour, or pack clearly. If an item is on sale, make the current price and any original price unambiguous.",
      },
      {
        type: "label",
        text: "Check these cart details:",
      },
      {
        type: "list",
        items: [
          "Product image, name, and selected options are visible.",
          "Quantity changes and removal controls work on touch screens.",
          "The subtotal and delivery information are easy to locate.",
          "The checkout button looks like the clear next action.",
        ],
      },
      {
        type: "figure",
        src: "/blog/blog-store-design.png",
        alt: "Shopify theme displayed in desktop and mobile storefront layouts",
        caption:
          "A responsive storefront layout shows how a Shopify theme can adapt across screen sizes.",
      },
      { type: "h2", text: "Make the next step feel familiar" },
      {
        type: "paragraph",
        text: "A checkout button should explain what happens next. Use a direct label and place it close to the order summary. Keep secondary actions, such as continuing to shop, available without giving them the same visual weight as checkout.",
      },
      { type: "h2", text: "Offer help without getting in the way" },
      {
        type: "paragraph",
        text: "Some buyers have a question about delivery, returns, sizing, or payment before they commit. Put answers where that question comes up: link to the policy from the cart, or provide a compact way to contact your team. Avoid covering the checkout control with pop-ups or chat windows.",
      },
      {
        type: "paragraph",
        text: "Trust details should be specific and true. Explain your returns process in ordinary language and show the payment options that are actually available. A collection of generic badges cannot replace a clear policy or a working support route.",
      },
      {
        type: "label",
        text: "Useful reassurance can include:",
      },
      {
        type: "list",
        items: [
          "A short, easy-to-find returns summary.",
          "Accurate delivery timing and shipping conditions.",
          "A visible support contact for order questions.",
        ],
      },
      { type: "h2", text: "Measure one change at a time" },
      {
        type: "paragraph",
        text: "Before changing the cart, record what you can about the current journey: where people leave, what device they use, and whether a particular step causes errors. Compare the same kind of period after a change, but remember that traffic, season, product mix, and campaigns also affect store behaviour.",
      },
      {
        type: "paragraph",
        text: "Make one focused improvement, then check it on real devices and review the available analytics. If several things change together, it becomes harder to tell which one helped or created a new problem. Keep a note of the change and its date so your team can learn from each iteration.",
      },
      {
        type: "figure",
        src: "/blog/blog-mobile-checkout.png",
        alt: "Mobile shopping screens with product browsing and add-to-cart controls",
        caption:
          "Review mobile product details and add-to-cart controls to spot friction in the buying journey.",
      },
      {
        type: "h3",
        text: "Quick tip: Complete a test order on your phone this week.",
      },
      {
        type: "paragraph",
        text: "Use a real product, check the total, change the quantity, and follow the checkout as far as your test setup allows. Write down every confusing label, hidden cost, or awkward tap before you decide what to improve first.",
      },
      {
        type: "paragraph",
        text: "A better cart is usually the result of removing uncertainty, not adding more decoration. Make the order easy to review, explain what comes next, and fix the biggest point of friction you can observe. Then keep checking the journey as your products and store change.",
      },
    ],
  },
  {
    slug: "theme-or-headless-choosing-your-shopify-build",
    title: "Theme or headless: choosing your Shopify build",
    category: "Development",
    excerpt:
      "A Shopify theme is a practical starting point for many stores, while a headless build suits teams with specific needs and room to maintain it.",
    cover: "/blog/blog-store-design.png",
    coverAlt: "Shopify storefront theme presented on desktop and mobile screens",
    blocks: [
      {
        type: "paragraph",
        text: "Choosing between a Shopify theme and a headless storefront can sound like a technical decision, but it affects your budget, launch plan, editing workflow, and ongoing work. The best choice depends on what your store needs to do and who will look after it.",
      },
      {
        type: "paragraph",
        text: "A theme uses Shopify's storefront system and lets your team manage much of the content through the admin. Headless separates the customer-facing website from Shopify's commerce backend, giving developers more control over how the storefront is built.",
      },
      {
        type: "paragraph",
        text: "Neither approach is automatically faster, better designed, or more profitable. Start by writing down the constraints and tasks your current store cannot handle, then compare the real cost of meeting them with each approach.",
      },
      { type: "h2", text: "Start with the work your store needs" },
      {
        type: "paragraph",
        text: "List the important experiences for your customers and your staff. That might include browsing a large catalogue, choosing product options, reading buying guides, updating a campaign page, or connecting an inventory system. Separate essential needs from ideas that would simply be nice to have.",
      },
      { type: "h2", text: "Understand what a theme gives you" },
      {
        type: "paragraph",
        text: "A theme keeps the store close to Shopify's standard tools. Your team can use sections and templates to update many pages, while Shopify handles core commerce features. This can make a theme a sensible choice when the team wants to launch with familiar workflows and maintain the site without a dedicated development team.",
      },
      {
        type: "paragraph",
        text: "Themes still need thoughtful setup. Too many apps, heavy media, or custom code can make a storefront harder to maintain. Check the theme's product, collection, accessibility, and mobile layouts against your content before committing, and avoid assuming every feature can be added cleanly later.",
      },
      {
        type: "label",
        text: "A theme may be a good fit when:",
      },
      {
        type: "list",
        items: [
          "Your catalogue and page needs fit Shopify's storefront model.",
          "Your team needs to edit content in the Shopify admin.",
          "You want a clear path to launch and ongoing maintenance.",
          "Custom interactions are limited or can be added carefully.",
        ],
      },
      {
        type: "figure",
        src: "/blog/blog-conversion.png",
        alt: "Cart review with line items, shipping choices, totals, and checkout button",
        caption:
          "A cart should make products, shipping choices, and the final total easy to compare.",
      },
      { type: "h2", text: "Know what headless changes" },
      {
        type: "paragraph",
        text: "With headless, Shopify remains responsible for commerce while a separate frontend presents the storefront. This can support a more specialised experience or connect content and shopping in a way that standard theme structures do not easily allow.",
      },
      {
        type: "paragraph",
        text: "That flexibility brings more decisions. Your team needs a plan for previews, publishing, performance, analytics, search, accessibility, and updates. Some familiar theme features may need a replacement or custom implementation, and product or content edits can depend on how the frontend was designed.",
      },
      { type: "h2", text: "Compare the whole cost, not one line" },
      {
        type: "paragraph",
        text: "A theme can have costs for its licence, custom work, and apps. A headless project can include frontend development, hosting, integrations, content tooling, testing, and ongoing technical support. These are different cost patterns, so compare the work over the period you plan to operate the store.",
      },
      {
        type: "figure",
        src: "/blog/blog-mobile-checkout.png",
        alt: "Mobile ecommerce screens for browsing products and adding an item to cart",
        caption:
          "Check the phone layout to see whether product choices and controls remain clear.",
      },
      { type: "h2", text: "Choose the simplest approach that fits" },
      {
        type: "paragraph",
        text: "A short decision document can prevent the team from choosing based on fashion or fear. Describe the customer problem, required features, publishing workflow, team skills, budget range, and expected support. Ask each proposed approach to show how it handles those needs and what it leaves out.",
      },
      {
        type: "paragraph",
        text: "If a theme meets the requirements, starting there can leave more time and budget for product content, merchandising, and customer support. If a distinct storefront capability is essential and you have the people to maintain it, headless may be worth exploring. You can also begin with a theme and revisit the architecture when a clear constraint appears.",
      },
      {
        type: "h3",
        text: "Quick tip: Ask your team to list the five store tasks they repeat most.",
      },
      {
        type: "paragraph",
        text: "Include publishing a sale, updating product details, and checking an order. The approach that supports those day-to-day tasks may matter more than a feature that appears only in a technical presentation.",
      },
      {
        type: "paragraph",
        text: "A successful Shopify build is one your customers can use and your team can operate. Choose around the actual jobs to be done, account for the effort after launch, and leave room to improve once you understand how people use the store.",
      },
    ],
  },
  {
    slug: "a-product-page-checklist-for-mobile-buyers",
    title: "A product page checklist for mobile buyers",
    category: "Design",
    excerpt:
      "Mobile product pages work best when photos, choices, delivery details, and the add-to-cart action are easy to understand and use.",
    cover: "/blog/blog-mobile-checkout.png",
    coverAlt: "Mobile shopping screens showing product browsing, details, and add-to-cart controls",
    blocks: [
      {
        type: "paragraph",
        text: "A product page has a focused job: help someone understand what is for sale, decide whether it suits them, and choose what to do next. On a phone, limited screen space makes clarity and order especially important.",
      },
      {
        type: "paragraph",
        text: "Small controls, unclear photos, or important details hidden far below the fold can turn a simple question into extra effort. A strong mobile page does not squeeze every desktop detail into a narrow column. It gives each piece of information a useful place.",
      },
      {
        type: "paragraph",
        text: "Review your most important products on a real phone. Start at the top, scroll naturally, choose every option, and try to reach the cart without pinching or zooming. This quick check often reveals issues that a desktop preview will not show.",
      },
      { type: "h2", text: "Make product images answer questions" },
      {
        type: "paragraph",
        text: "The first image should make the product easy to recognise. Additional images can show a different angle, scale, texture, packaging, or the item in use. Choose visuals based on the questions buyers are likely to have, rather than adding several nearly identical views.",
      },
      {
        type: "paragraph",
        text: "Use consistent framing so the gallery feels considered, and make sure images remain clear when viewed on a smaller screen. If a detail matters to the purchase, show it in a photo and explain it in the copy too. Avoid relying on an image to communicate a size or material that is not described in text.",
      },
      { type: "h2", text: "Put the buying essentials in order" },
      {
        type: "paragraph",
        text: "A shopper should not have to search for the product name, price, selected option, or next action. Present these elements in a clear sequence, with the most decision-relevant information close to the product image. Keep the primary action distinct from secondary links.",
      },
      {
        type: "paragraph",
        text: "Descriptions should be specific enough to help someone choose. Explain what the product is, what it is made from when relevant, how it fits or works, and what comes in the package. Break longer copy into short paragraphs or scannable details so mobile readers can find an answer.",
      },
      {
        type: "label",
        text: "Check the product essentials:",
      },
      {
        type: "list",
        items: [
          "Name, price, and sale details are readable at a glance.",
          "Variant choices have clear labels and selected states.",
          "The main action is visible and comfortable to tap.",
          "Product details answer practical questions in plain language.",
        ],
      },
      {
        type: "figure",
        src: "/blog/blog-store-design.png",
        alt: "A Shopify theme shown in desktop and mobile storefront layouts",
        caption:
          "Product imagery and key choices should stay easy to scan across screen sizes.",
      },
      { type: "h2", text: "Design choices for thumbs" },
      {
        type: "paragraph",
        text: "Touch controls need enough room to use without accidental taps. Give option selectors and quantity controls clear spacing, and make the selected option visually obvious. Do not use colour alone to show a choice; pair it with a label or another visible state.",
      },
      {
        type: "paragraph",
        text: "Pay attention to loading as well. Large images and unnecessary scripts can delay the moment when a shopper can interact. Use appropriately sized media and review apps on product templates, especially those that add galleries, recommendations, reviews, or chat.",
      },
      { type: "h2", text: "Answer delivery and trust questions" },
      {
        type: "paragraph",
        text: "Before buying, a customer may want to know when an order will arrive, what delivery costs, or whether returns are accepted. Put a short, accurate summary close to the purchase decision and link to full policies for details. Keep wording consistent across the product page, cart, and checkout.",
      },
      {
        type: "figure",
        src: "/blog/blog-conversion.png",
        alt: "Shopping cart with product rows, delivery options, order total, and checkout",
        caption:
          "Keep cart and checkout details clear as shoppers move from product choice to order.",
      },
      { type: "h2", text: "Test with your real catalogue" },
      {
        type: "paragraph",
        text: "Templates often look tidy with short sample text and one simple variant. Real catalogues are less uniform. Check products with long names, many options, low stock, sale pricing, detailed specifications, and multiple images. Confirm the page remains understandable in each case.",
      },
      {
        type: "label",
        text: "A practical mobile review:",
      },
      {
        type: "list",
        items: [
          "Open a product page on a phone, not only in a desktop emulator.",
          "Select options and verify the cart receives the right item.",
          "Check text size, contrast, keyboard focus, and image loading.",
          "Repeat with a product that has different content or options.",
        ],
      },
      {
        type: "h3",
        text: "Quick tip: Ask a first-time visitor to buy one product while you watch.",
      },
      {
        type: "paragraph",
        text: "Give them a simple task and stay quiet. Note what they look for, where they hesitate, and whether the controls behave as expected. Fix the clearest obstacle before redesigning the whole template.",
      },
      {
        type: "paragraph",
        text: "A mobile product page earns confidence by making the choice understandable and the next step straightforward. Keep important details close, make controls comfortable to use, and test with the products your customers actually see.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
