import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG, TRAINERS } from "@/data/site-data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Trainers",
  description:
    "Meet FitCore's certified strength coaches, functional trainers, and yoga instructors.",
  alternates: { canonical: "/trainers" },
};

export default function TrainersPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Trainers", item: `${SITE_CONFIG.url}/trainers` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumb} />
      <header className="max-w-3xl space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          Our Coaching Team
        </h1>
        <p className="text-lg text-[var(--color-text-muted)]">
          Experienced, certified professionals dedicated to safe progression and lasting results.
        </p>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {TRAINERS.map((trainer) => (
          <article
            key={trainer.id}
            className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:flex-row"
          >
            <Image
              src={trainer.image}
              alt={`${trainer.name}, ${trainer.role}`}
              width={160}
              height={160}
              className="h-36 w-36 shrink-0 rounded-[var(--radius-md)] object-cover"
            />
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[var(--color-text)]">{trainer.name}</h2>
              <p className="text-sm font-semibold text-[var(--color-primary)]">{trainer.role}</p>
              <p className="text-xs text-[var(--color-text-muted)]">
                Specialization: {trainer.specialization} &bull; {trainer.experience} experience
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">{trainer.bio}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {trainer.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded bg-[var(--color-surface-elevated)] px-2 py-0.5 text-xs font-medium text-[var(--color-text)]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
