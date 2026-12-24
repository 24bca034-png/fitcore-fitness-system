import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { FITNESS_PROGRAMS, SITE_CONFIG } from "@/data/site-data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Fitness Programs",
  description:
    "Explore strength training, cardio conditioning, personal training, functional fitness, and group classes at FitCore.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Fitness Programs", item: `${SITE_CONFIG.url}/programs` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumb} />
      <header className="max-w-3xl space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          Fitness Programs
        </h1>
        <p className="text-lg text-[var(--color-text-muted)]">
          Five specialized training tracks engineered for strength, stamina, and sustainable
          results.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FITNESS_PROGRAMS.map((program) => (
          <article
            key={program.id}
            data-testid={`program-card-${program.id}`}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                <span>{program.category}</span>
                <span>{program.duration}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[var(--color-text)]">{program.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {program.description}
              </p>
              <div className="mt-4 flex gap-3 text-xs text-[var(--color-text-muted)]">
                <span className="rounded bg-[var(--color-surface-elevated)] px-2.5 py-1">
                  Level: {program.level}
                </span>
                <span className="rounded bg-[var(--color-surface-elevated)] px-2.5 py-1">
                  Est. {program.calories}
                </span>
              </div>
            </div>

            <ul className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-text-muted)]">
              {program.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/schedule"
          className="inline-block rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
        >
          Check Weekly Class Schedule
        </Link>
      </div>
    </div>
  );
}
