import { useState } from "react";
import { Button, Field, CostDots } from "../components/ui";
import { suggestions } from "../data";

export function CreateTrip({ onContinue }: { onContinue: () => void }) {
  const [picked, setPicked] = useState<string[]>(["Santorini"]);
  const toggle = (name: string) =>
    setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_1fr]">
      {/* Form */}
      <div className="animate-in">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">New adventure</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Plan a new trip</h1>
        <p className="mt-2 text-sm text-ink-soft">Give it a name and rough dates — you can refine everything later.</p>

        <form className="mt-7 space-y-4 rounded-3xl border border-line bg-paper p-6 shadow-sm" onSubmit={(e) => { e.preventDefault(); onContinue(); }}>
          <Field label="Trip title" placeholder="Europe in 10 Days" defaultValue="Europe in 10 Days" />
          <Field label="Starting place" placeholder="Paris, France" defaultValue="Paris, France" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Start date" type="date" defaultValue="2025-09-04" />
            <Field label="End date" type="date" defaultValue="2025-09-14" />
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">Description</span>
            <textarea
              rows={3}
              defaultValue="A slow loop through three European capitals — art, food, and long walks."
              className="w-full resize-none rounded-xl border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
            />
          </label>

          <div className="rounded-xl border border-dashed border-line bg-cream p-3 text-xs text-ink-soft">
            <span className="font-semibold text-ink">{picked.length}</span> place{picked.length !== 1 && "s"} added to this trip
          </div>

          <Button type="submit" className="w-full">
            Continue to itinerary
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </Button>
        </form>
      </div>

      {/* Suggestions */}
      <div className="animate-in">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Places to visit</h2>
            <p className="text-sm text-ink-soft">Tap to add a stop. We suggest these for your dates.</p>
          </div>
          <span className="hidden rounded-full bg-coral-soft px-3 py-1 text-xs font-semibold text-coral sm:inline">
            ✦ Suggested for September
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {suggestions.map((c, i) => {
            const on = picked.includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => toggle(c.name)}
                className={`group animate-in relative overflow-hidden rounded-2xl border text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${
                  on ? "border-coral ring-2 ring-coral/30" : "border-line"
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
                  <img src={c.image} alt={`${c.name}, ${c.country}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className={`absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-sm font-bold transition-colors ${
                    on ? "bg-coral text-white" : "bg-white/90 text-ink"
                  }`}>
                    {on ? "✓" : "+"}
                  </span>
                </div>
                <div className="bg-paper p-3">
                  <p className="font-display font-semibold text-ink">{c.name}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs text-ink-soft">{c.country}</span>
                    <CostDots level={c.costIndex} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
