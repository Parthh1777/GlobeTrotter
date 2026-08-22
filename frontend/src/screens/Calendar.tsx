import { useState } from "react";
import { Chip } from "../components/ui";

type Ev = { day: number; label: string; tone: "coral" | "forest" | "sun" };
const EVENTS: Ev[] = [
  { day: 4, label: "Paris trip", tone: "coral" },
  { day: 7, label: "Rome — Colosseum", tone: "forest" },
  { day: 10, label: "Japan adventure", tone: "sun" },
  { day: 15, label: "NYC getaway", tone: "coral" },
  { day: 22, label: "Weekend in Porto", tone: "forest" },
];

const toneClass = {
  coral: "bg-coral-soft text-coral",
  forest: "bg-forest/10 text-forest",
  sun: "bg-sun/20 text-[#a5761a]",
};

export function Calendar() {
  const [month, setMonth] = useState(0);
  const months = ["September 2025", "October 2025", "November 2025"];
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  // September 2025 starts on Monday -> offset 1
  const offset = 1;
  const daysInMonth = 30;
  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const today = 4;

  return (
    <div className="animate-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Calendar</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Your travel timeline</h1>
        </div>
        <div className="flex gap-2">
          <Chip active>Month</Chip>
          <Chip>Agenda</Chip>
          <Chip>Filter</Chip>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-paper shadow-sm">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <button
            onClick={() => setMonth((m) => Math.max(0, m - 1))}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft hover:border-coral hover:text-coral"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <h2 className="font-display text-xl font-semibold text-ink">{months[month]}</h2>
          <button
            onClick={() => setMonth((m) => Math.min(months.length - 1, m + 1))}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft hover:border-coral hover:text-coral"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        <div className="grid grid-cols-7 border-b border-line bg-cream text-center text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
          {dows.map((d) => (
            <div key={d} className="py-2.5">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            const ev = month === 0 && day ? EVENTS.find((e) => e.day === day) : undefined;
            const isToday = month === 0 && day === today;
            return (
              <div key={i} className="min-h-[92px] border-b border-r border-line p-2 last:border-r-0 [&:nth-child(7n)]:border-r-0">
                {day && (
                  <>
                    <span className={`inline-grid h-6 w-6 place-items-center rounded-full text-xs font-semibold ${
                      isToday ? "bg-coral text-white" : "text-ink-soft"
                    }`}>
                      {day}
                    </span>
                    {ev && (
                      <div className={`mt-1.5 truncate rounded-md px-1.5 py-1 text-[10px] font-semibold ${toneClass[ev.tone]}`}>
                        {ev.label}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-4 text-xs text-ink-soft">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-coral" /> Trips</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-forest" /> Activities</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sun" /> Getaways</span>
      </div>
    </div>
  );
}
