import type { Metadata } from "next";
import { ScheduleFilter } from "@/components/ScheduleFilter";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Class Schedule",
  description:
    "View the weekly FitCore Fitness & Yoga class schedule with category filters, timings, and trainers.",
  alternates: { canonical: "/schedule" },
};

export default function SchedulePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Class Schedule", item: `${SITE_CONFIG.url}/schedule` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumb} />
      <header className="mb-8 max-w-3xl space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          Weekly Class Schedule
        </h1>
        <p className="text-lg text-[var(--color-text-muted)]">
          Filter by training style to find your next strength, cardio, functional, or yoga session.
        </p>
      </header>

      <ScheduleFilter />
    </div>
  );
}
