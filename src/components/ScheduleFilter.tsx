"use client";

import { useState } from "react";
import { CLASS_SCHEDULE, type ScheduleItem } from "@/data/site-data";

const CATEGORIES: Array<"All" | ScheduleItem["category"]> = [
  "All",
  "Strength",
  "Cardio",
  "Yoga",
  "Functional",
  "Meditation",
];

export function ScheduleFilter() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ScheduleItem["category"]>("All");

  const filtered =
    selectedCategory === "All"
      ? CLASS_SCHEDULE
      : CLASS_SCHEDULE.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter classes by category">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={active}
              data-testid={`filter-${cat.toLowerCase()}`}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-[var(--color-primary)] text-white"
                  : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="schedule-grid">
        {filtered.map((item) => (
          <article
            key={item.id}
            data-testid="schedule-item"
            className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)]"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              <span>{item.day} &bull; {item.time}</span>
              <span>{item.category}</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-[var(--color-text)]">{item.className}</h2>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              Trainer: {item.trainer}
            </p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
              {item.branch} &bull; {item.level}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
