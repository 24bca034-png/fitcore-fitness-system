import type { Metadata } from "next";
import Link from "next/link";
import { Award, Compass, Dumbbell, HeartHandshake } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about FitCore Fitness & Yoga's mission, vision, gym facilities, and holistic training philosophy.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_CONFIG.url}/about` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumb} />
      <header className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          About FitCore Fitness &amp; Yoga
        </h1>
        <p className="text-lg leading-relaxed text-[var(--color-text-muted)]">
          FitCore Fitness &amp; Yoga was created to bridge high-performance strength training with
          restorative mindfulness. Across our three studios, members train with calibrated equipment
          and practice in sunlit yoga rooms under one unified community.
        </p>
      </header>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <Compass className="mb-3 h-7 w-7 text-[var(--color-primary)]" />
          <h2 className="text-xl font-bold text-[var(--color-text)]">Our Mission</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
            To make evidence-based strength coaching and accessible yoga instruction available to
            every fitness level in a welcoming, ego-free environment.
          </p>
        </article>
        <article className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <Award className="mb-3 h-7 w-7 text-[var(--color-accent)]" />
          <h2 className="text-xl font-bold text-[var(--color-text)]">Our Vision</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
            A healthier urban community where physical resilience and mental clarity reinforce each
            other every day.
          </p>
        </article>
      </section>

      <section className="mt-12 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
        <h2 className="text-2xl font-bold text-[var(--color-text)]">Gym Facilities &amp; Philosophy</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--color-text)]">
              <Dumbbell className="h-5 w-5 text-[var(--color-primary)]" />
              Modern Training Floors
            </h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              Olympic lifting platforms, turf conditioning lanes, Concept2 rowers, and dedicated
              recovery lounges with infrared saunas.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--color-text)]">
              <HeartHandshake className="h-5 w-5 text-[var(--color-accent)]" />
              Balanced Fitness Philosophy
            </h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              We pair progressive overload with intentional recovery—helping members build lasting
              strength without burnout.
            </p>
          </div>
        </div>
        <div className="mt-8">
          <Link
            href="/locations"
            className="inline-block rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
          >
            Explore Our Studios
          </Link>
        </div>
      </section>
    </div>
  );
}
