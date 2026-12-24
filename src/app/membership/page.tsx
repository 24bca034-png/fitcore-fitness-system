import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { MEMBERSHIP_PLANS, SITE_CONFIG } from "@/data/site-data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Membership Plans",
  description:
    "Compare Monthly, Quarterly, and Yearly gym and yoga studio membership plans at FitCore Fitness & Yoga.",
  alternates: { canonical: "/membership" },
};

export default function MembershipPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Membership Plans", item: `${SITE_CONFIG.url}/membership` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumb} />
      <header className="max-w-3xl space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
          Membership Plans
        </h1>
        <p className="text-lg text-[var(--color-text-muted)]">
          Choose the plan that fits your training rhythm. Upgrade, pause, or switch branches anytime.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {MEMBERSHIP_PLANS.map((plan) => (
          <article
            key={plan.id}
            data-testid={`plan-card-${plan.id}`}
            className={`flex flex-col justify-between rounded-[var(--radius-lg)] border p-6 ${
              plan.popular
                ? "border-[var(--color-primary)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[var(--color-text)]">{plan.name}</h2>
                {plan.savings && (
                  <span className="rounded-full bg-[var(--color-primary)]/15 px-3 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                    {plan.savings}
                  </span>
                )}
              </div>
              <p className="mt-3 text-4xl font-extrabold text-[var(--color-text)]">
                {plan.price}
                <span className="text-sm font-normal text-[var(--color-text-muted)]">{plan.period}</span>
              </p>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{plan.description}</p>
              <ul className="mt-6 space-y-2.5 text-sm text-[var(--color-text-muted)]">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/contact?subject=${encodeURIComponent(`Membership Enquiry: ${plan.name}`)}`}
              className="mt-8 block w-full rounded-[var(--radius-md)] bg-[var(--color-primary)] py-3 text-center text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
            >
              Enquire About {plan.name}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
