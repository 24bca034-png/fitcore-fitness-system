import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and data handling practices for FitCore Fitness & Yoga.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text)]">
        Privacy Policy
      </h1>
      <p className="text-sm text-[var(--color-text-muted)]">
        Effective Date: December 2026 &bull; {SITE_CONFIG.name}
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[var(--color-text)]">1. Information We Collect</h2>
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          When you use our contact or membership enquiry form, we validate your name, email
          address, phone number, subject, and message in your browser. This demonstration site does
          not transmit or store personal data on an external server.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[var(--color-text)]">2. Local Preferences</h2>
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          We store your selected color theme (light or dark mode) in browser{" "}
          <code>localStorage</code> under the key <code>fitcore-theme</code> so your preference
          persists across visits.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-[var(--color-text)]">3. Contact Information</h2>
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          For privacy questions, contact us at {SITE_CONFIG.email} or {SITE_CONFIG.phone}.
        </p>
      </section>
    </div>
  );
}
