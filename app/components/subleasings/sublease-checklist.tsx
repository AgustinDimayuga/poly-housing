"use client";

import { useState } from "react";

const items = [
  {
    title: "Read your original lease's sublease clause",
    detail:
      "Most leases either ban subletting outright or require written landlord approval first. Check before you do anything else."
  },
  {
    title: "Get written approval from the landlord",
    detail:
      "A text or email saying \"that's fine\" counts. A verbal okay doesn't hold up if there's a dispute later."
  },
  {
    title: "Put the sublease terms in writing",
    detail:
      "Dates, monthly rent, who holds the security deposit, and what happens if the next tenant backs out."
  },
  {
    title: "Walk the unit and photograph its condition",
    detail:
      "Do this together, before move-in. It's the only record you'll have if there's a dispute over damage later."
  },
  {
    title: "Set up rent and utility payments",
    detail:
      "Decide who pays the landlord directly, who pays whom, and what day of the month it's due."
  },
  {
    title: "Share house rules and access",
    detail:
      "Parking, laundry, mailbox keys, Wi-Fi password, trash day — the things you'd only learn by living there."
  },
  {
    title: "Exchange emergency contacts",
    detail:
      "Yours, the landlord's or property manager's, and whoever handles maintenance requests."
  },
  {
    title: "Plan the key handoff",
    detail:
      "Pick an exact date, time and location. Don't leave it to \"sometime that week.\""
  }
];

export default function SubleaseChecklist() {
  const [checked, setChecked] = useState<boolean[]>(
    () => items.map(() => false)
  );

  function toggle(index: number) {
    setChecked((current) =>
      current.map((value, i) => (i === index ? !value : value))
    );
  }

  const done = checked.filter(Boolean).length;

  return (
    <section className="surface p-6 sm:p-8" aria-labelledby="checklist-title">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="checklist-title"
          className="text-2xl font-medium tracking-tight">
          Sublease checklist
        </h2>
        <p className="text-sm text-muted">
          {done} of {items.length}
        </p>
      </div>
      <p className="mt-2 text-sm text-muted">
        Work through this with whoever you’re handing the lease
        to. Nothing here is saved — it’s just for the two of you
        to get through together.
      </p>
      <ul className="mt-6 space-y-1">
        {items.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-pressed={checked[index]}
              className="flex w-full items-start gap-3.5 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-paper">
              <span
                aria-hidden="true"
                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full transition-colors ${
                  checked[index]
                    ? "bg-brand text-white"
                    : "ring-1 ring-line ring-inset"
                }`}>
                {checked[index] && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-3">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                )}
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-sm font-medium ${checked[index] ? "text-muted line-through" : "text-ink"}`}>
                  {item.title}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                  {item.detail}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
