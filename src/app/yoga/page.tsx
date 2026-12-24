import type { Metadata } from "next";
import { Clock, Sparkles } from "lucide-react";
import { SITE_CONFIG, YOGA_CLASSES } from "@/data/site-data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Yoga Classes",
  description:
    "Beginner yoga, advanced vinyasa, guided meditation, and power yoga classes with daily studio timings.",
  alternates: { canonical: "/yoga" },
};

export default function YogaPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Yoga Classes", item: `${SITE_CONFIG.url}/yoga` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumb} />
      <header className="max-w-3xl space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          Yoga &amp; Mindfulness Classes
        </h1>
        <p className="text-lg text-[var(--color-text-muted)]">
          From foundational alignment to athletic power flows and restorative breathwork.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {YOGA_CLASSES.map((yoga) => (
          <article
            key={yoga.id}
            data-testid={`yoga-card-${yoga.id}`}
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                {yoga.style}
              </span>
              <span className="text-xs font-medium text-[var(--color-text-muted)]">
                {yoga.duration} &bull; {yoga.instructor}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-bold text-[var(--color-text)]">{yoga.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {yoga.description}
            </p>

            <div className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]">
                <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                Studio Timings
              </h3>
              <ul className="space-y-1 text-sm text-[var(--color-text-muted)]">
                {yoga.timings.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {yoga.benefits.map((b) => (
                <span
                  key={b}
                  className="rounded-[var(--radius-sm)] bg-[var(--color-surface-elevated)] px-2.5 py-1 text-xs text-[var(--color-text-muted)]"
                >
                  {b}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
