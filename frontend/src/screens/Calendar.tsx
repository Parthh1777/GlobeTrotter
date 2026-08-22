import { useState } from "react";
import { Chip } from "../components/ui";

type Ev = { day: number; month: number; year: number; label: string; tone: "coral" | "forest" | "sun" };

const toneClass = {
  coral: "bg-coral-soft text-coral",
  forest: "bg-forest/10 text-forest",
  sun: "bg-sun/20 text-[#a5761a]",
};

export function Calendar({ onBack }: { onBack?: () => void }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Mock events placed in the current month for demonstration
  const EVENTS: Ev[] = [
    { day: 4, month: new Date().getMonth(), year: new Date().getFullYear(), label: "Paris trip", tone: "coral" },
    { day: 7, month: new Date().getMonth(), year: new Date().getFullYear(), label: "Rome — Colosseum", tone: "forest" },
    { day: 10, month: new Date().getMonth(), year: new Date().getFullYear(), label: "Japan adventure", tone: "sun" },
    { day: 15, month: new Date().getMonth(), year: new Date().getFullYear(), label: "NYC getaway", tone: "coral" },
    { day: 22, month: new Date().getMonth(), year: new Date().getFullYear(), label: "Weekend in Porto", tone: "forest" },
  ];

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  const offset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  
  const today = new Date();
  const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;

  const [view, setView] = useState<"Month" | "Agenda">("Month");

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const monthEvents = EVENTS.filter(e => e.month === month && e.year === year);

  return (
    <div className="animate-in">
      {onBack && (
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back
        </button>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Calendar</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Your travel timeline</h1>
        </div>
        <div className="flex gap-2">
          <Chip active={view === "Month"} onClick={() => setView("Month")}>Month</Chip>
          <Chip active={view === "Agenda"} onClick={() => setView("Agenda")}>Agenda</Chip>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-paper shadow-sm">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <button
            onClick={prevMonth}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft hover:border-coral hover:text-coral"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <h2 className="font-display text-xl font-semibold text-ink">{monthName} {year}</h2>
          <button
            onClick={nextMonth}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft hover:border-coral hover:text-coral"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        {view === "Month" ? (
          <>
            <div className="grid grid-cols-7 border-b border-line bg-cream text-center text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
              {dows.map((d) => (
                <div key={d} className="py-2.5">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {cells.map((day, i) => {
                const ev = day ? monthEvents.find((e) => e.day === day) : undefined;
                const isToday = isCurrentMonth && day === today.getDate();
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
          </>
        ) : (
          <div className="p-6">
            <h3 className="font-semibold text-ink">Upcoming Agenda</h3>
            <div className="mt-4 space-y-3">
              {monthEvents.length > 0 ? monthEvents.map(e => (
                <div key={e.day} className="flex items-center gap-4 border-b border-line pb-3 last:border-0">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-cream-deep">
                    <span className="text-[10px] font-bold uppercase text-ink-soft">{monthName.slice(0,3)}</span>
                    <span className="text-lg font-display font-semibold text-ink leading-none">{e.day}</span>
                  </div>
                  <div>
                    <p className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${toneClass[e.tone]}`}>Event</p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">{e.label}</p>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-ink-soft">No events this month.</p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-4 text-xs text-ink-soft">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-coral" /> Trips</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-forest" /> Activities</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sun" /> Getaways</span>
      </div>
    </div>
  );
}
