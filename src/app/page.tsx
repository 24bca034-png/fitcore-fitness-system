import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Dumbbell, HeartPulse, Sparkles, Users } from "lucide-react";
import {
  BRANCH_LOCATIONS,
  FITNESS_PROGRAMS,
  MEMBERSHIP_PLANS,
  SITE_CONFIG,
  TESTIMONIALS,
  TRAINERS,
} from "@/data/site-data";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  const healthClubSchema = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: BRANCH_LOCATIONS[0].address,
      addressLocality: "Metropolis",
      addressRegion: "NY",
      postalCode: BRANCH_LOCATIONS[0].postalCode,
      addressCountry: "US",
    },
    openingHours: ["Mo-Fr 05:30-22:00", "Sa-Su 07:00-20:00"],
  };

  return (
    <>
      <JsonLd data={healthClubSchema} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              Gyms &amp; Yoga Studios
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-5xl">
              Build Strength.{" "}
              <span className="text-[var(--color-primary)]">Find Balance.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[var(--color-text-muted)]">
              {SITE_CONFIG.tagline}. Train with Olympic lifting equipment, metabolic conditioning
              circuits, and restorative yoga studios under one unified membership.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                Explore Memberships
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/schedule"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-elevated)]"
              >
                View Class Schedule
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <Image
              src="/images/hero-fitness.svg"
              alt="FitCore Fitness and Yoga Studio equipment and mindfulness illustration"
              width={800}
              height={560}
              priority
              className="h-auto w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] shadow-[var(--shadow-md)]"
            />
          </div>
        </div>
      </section>

      {/* Gym & Yoga Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]">
            <Dumbbell className="mb-4 h-8 w-8 text-[var(--color-primary)]" />
            <h2 className="mb-2 text-xl font-bold text-[var(--color-text)]">Strength &amp; Conditioning</h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
              Calibrated plates, power racks, sled turf, and coach-led strength blocks designed for
              measurable progression.
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]">
            <HeartPulse className="mb-4 h-8 w-8 text-[var(--color-accent)]" />
            <h2 className="mb-2 text-xl font-bold text-[var(--color-text)]">Yoga &amp; Mindfulness</h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
              Sunlit studios offering beginner foundations, power vinyasa, and guided breathwork to
              restore mobility and calm.
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)]">
            <Users className="mb-4 h-8 w-8 text-[var(--color-primary)]" />
            <h2 className="mb-2 text-xl font-bold text-[var(--color-text)]">Multi-Branch Access</h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
              Train at Downtown Studio, Westside Hub, or Riverside Loft with seamless scheduling and
              supportive coaches.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-text)]">Featured Fitness Programs</h2>
              <p className="mt-2 text-[var(--color-text-muted)]">
                Structured training tracks for strength, endurance, and everyday athleticism.
              </p>
            </div>
            <Link href="/programs" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">
              View all programs &rarr;
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {FITNESS_PROGRAMS.slice(0, 3).map((program) => (
              <article
                key={program.id}
                className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                    {program.category} &bull; {program.duration}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[var(--color-text)]">{program.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">{program.description}</p>
                </div>
                <ul className="mt-4 space-y-1.5 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-text-muted)]">
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[var(--color-text)]">Flexible Membership Plans</h2>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Transparent pricing with access to both gym floors and yoga studios.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-[var(--radius-lg)] border p-6 ${
                plan.popular
                  ? "border-[var(--color-primary)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)]"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-[var(--color-text)]">{plan.name}</h3>
                {plan.savings && (
                  <span className="rounded-full bg-[var(--color-primary)]/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                    {plan.savings}
                  </span>
                )}
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[var(--color-text)]">
                {plan.price}
                <span className="text-sm font-normal text-[var(--color-text-muted)]">{plan.period}</span>
              </p>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{plan.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-[var(--color-text-muted)]">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/membership"
                className="mt-6 block w-full rounded-[var(--radius-md)] bg-[var(--color-primary)] py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                Choose {plan.billing}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Trainers */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-text)]">Meet Our Coaches</h2>
              <p className="mt-2 text-[var(--color-text-muted)]">
                Certified strength specialists and experienced yoga instructors.
              </p>
            </div>
            <Link href="/trainers" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">
              All trainers &rarr;
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINERS.map((trainer) => (
              <div
                key={trainer.id}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5"
              >
                <Image
                  src={trainer.image}
                  alt={`${trainer.name} — ${trainer.role}`}
                  width={320}
                  height={320}
                  className="mb-4 h-44 w-full rounded-[var(--radius-md)] object-cover"
                />
                <h3 className="text-lg font-bold text-[var(--color-text)]">{trainer.name}</h3>
                <p className="text-xs font-semibold text-[var(--color-primary)]">{trainer.role}</p>
                <p className="mt-2 text-xs text-[var(--color-text-muted)]">{trainer.specialization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[var(--color-text)]">Member Stories (Demo)</h2>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Sample testimonials for demonstration purposes.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4 text-xs font-semibold text-[var(--color-text)]">
                {item.name} &bull; <span className="text-[var(--color-primary)]">{item.branch}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-primary)] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to start your FitCore journey?</h2>
            <p className="mt-1 text-sm text-white/90">
              Book a studio tour or reach out to our team for a personalized membership recommendation.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-opacity hover:opacity-90"
          >
            Contact Us Today
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
