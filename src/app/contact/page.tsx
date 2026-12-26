import type { Metadata } from "next";
import ContactForm from "@/app/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact the Shopify Agency",
  description:
    "Contact Pixkad to discuss your Shopify store design, development or ecommerce growth project and find the right next step for your business.",
  openGraph: {
    title: "Contact the Shopify Agency | Pixkad",
    description:
      "Contact Pixkad to discuss your Shopify store design, development or ecommerce growth project and find the right next step for your business.",
    url: "/contact",
    siteName: "Pixkad",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Contact Pixkad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact the Shopify Agency | Pixkad",
    description:
      "Contact Pixkad to discuss your Shopify store design, development or ecommerce growth project and find the right next step for your business.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="min-h-[100svh] px-6 py-32 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1000px] gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
        <header>
          <p className="text-sm font-medium text-mist">Contact</p>
          <h1 className="mt-4 text-[clamp(3.25rem,7vw,6.5rem)] font-medium leading-[1.02] tracking-tight">
            Let&apos;s talk.
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist md:text-base">
            Tell us what you are building, improving or preparing to launch.
          </p>
        </header>
        <ContactForm />
      </div>
    </main>
  );
}
