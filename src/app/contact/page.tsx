import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact FitCore Fitness & Yoga for membership enquiries, personal training, or studio tours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_CONFIG.url}/contact` },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumb} />
      <header className="mb-8 space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          Contact Us
        </h1>
        <p className="text-lg text-[var(--color-text-muted)]">
          Have questions about memberships, yoga classes, or studio tours? Send us a message below.
        </p>
      </header>

      <ContactForm />
    </div>
  );
}
