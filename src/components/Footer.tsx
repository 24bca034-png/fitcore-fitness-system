import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-data";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-[var(--color-text)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white">
                <Dumbbell className="h-4 w-4" />
              </span>
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Strength training, functional conditioning, and mindful yoga studios built for every body.
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">{SITE_CONFIG.demoNotice}</p>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">
              Studios & Classes
            </h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/programs" className="hover:text-[var(--color-primary)]">Fitness Programs</Link></li>
              <li><Link href="/yoga" className="hover:text-[var(--color-primary)]">Yoga Classes</Link></li>
              <li><Link href="/schedule" className="hover:text-[var(--color-primary)]">Weekly Schedule</Link></li>
              <li><Link href="/trainers" className="hover:text-[var(--color-primary)]">Our Trainers</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">
              Company
            </h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-[var(--color-primary)]">About Us</Link></li>
              <li><Link href="/membership" className="hover:text-[var(--color-primary)]">Membership Plans</Link></li>
              <li><Link href="/locations" className="hover:text-[var(--color-primary)]">Locations</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-primary)]">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[var(--color-primary)]">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">
              Contact (Demo)
            </h2>
            <ul className="space-y-2 text-sm">
              <li>Phone: {SITE_CONFIG.phone}</li>
              <li>Email: {SITE_CONFIG.email}</li>
              <li>Mon–Fri: 5:30 AM – 10:00 PM</li>
              <li>Sat–Sun: 7:00 AM – 8:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-xs sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Stage 4 Performance &amp; SEO Audit Project</p>
        </div>
      </div>
    </footer>
  );
}
