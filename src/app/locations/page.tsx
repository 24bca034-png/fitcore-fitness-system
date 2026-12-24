import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { BRANCH_LOCATIONS, SITE_CONFIG } from "@/data/site-data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Find FitCore Fitness & Yoga studio branches, opening hours, contact details, and map directions.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  const localBusinessSchemas = BRANCH_LOCATIONS.map((branch) => ({
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: branch.name,
    url: `${SITE_CONFIG.url}/locations`,
    telephone: branch.phone,
    email: branch.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      addressLocality: "Metropolis",
      addressRegion: "NY",
      postalCode: branch.postalCode,
      addressCountry: "US",
    },
  }));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_CONFIG.url}/locations` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={[breadcrumb, ...localBusinessSchemas]} />
      <header className="max-w-3xl space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          Studio Locations
        </h1>
        <p className="text-lg text-[var(--color-text-muted)]">
          Three convenient branches across the city. {SITE_CONFIG.demoNotice}
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {BRANCH_LOCATIONS.map((branch) => (
          <article
            key={branch.id}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]"
          >
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[var(--color-text)]">{branch.name}</h2>
              <div className="space-y-2 text-sm text-[var(--color-text-muted)]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <span>{branch.address}, {branch.city}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <span>{branch.phone}</span>
                </p>
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <div>
                    {branch.hours.map((h) => (
                      <p key={h}>{h}</p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {branch.features.map((f) => (
                  <span
                    key={f}
                    className="rounded bg-[var(--color-surface-elevated)] px-2.5 py-1 text-xs text-[var(--color-text-muted)]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={branch.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              Open in Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
