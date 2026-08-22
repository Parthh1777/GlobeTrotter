import { useState, useMemo } from "react";
import { Button, Field, CostDots } from "../components/ui";
import { suggestions, registerNewTrip, type Trip } from "../data";
import { getStoredUser } from "../api";

export function CreateTrip({ onContinue, onBack }: { onContinue: (trip: Trip) => void; onBack?: () => void }) {
  const [title, setTitle] = useState("");
  const [startPlace, setStartPlace] = useState("");
  const [endPlace, setEndPlace] = useState("");
  const [startDate, setStartDate] = useState("2026-10-01");
  const [endDate, setEndDate] = useState("2026-10-10");
  const [description, setDescription] = useState("");
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (name: string) =>
    setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  // Retrieve logged-in user profile bio and location
  const user = getStoredUser();
  const userBio = (user?.profile?.bio || "Passionate slow-travel enthusiast, photographer, and weekend alpine explorer.").toLowerCase();
  const userLocation = `${user?.profile?.city || ""} ${user?.profile?.country || ""}`.toLowerCase();
  const combinedBioText = `${userBio} ${userLocation}`;

  // Smart Bio Matcher: Rank & Personalize Trip Suggestions based on User Profile Bio
  const personalizedSuggestions = useMemo(() => {
    return suggestions
      .map((c) => {
        const matches = (c.tags || []).filter((tag) => combinedBioText.includes(tag.toLowerCase()));
        const score = matches.length;
        return { ...c, score, matches };
      })
      .sort((a, b) => b.score - a.score);
  }, [combinedBioText]);

  // Extract top matched interest keywords for banner
  const matchedKeywords = useMemo(() => {
    const allMatches = new Set<string>();
    personalizedSuggestions.forEach((s) => s.matches.forEach((m) => allMatches.add(m)));
    return Array.from(allMatches).slice(0, 3);
  }, [personalizedSuggestions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const rawTitle = title.trim() || "Custom Travel Journey";
    const rawStart = startPlace.trim();
    const rawEnd = endPlace.trim();

    // Dynamically compile route from starting place, ending place, and picked destinations
    const routePlaces: string[] = [];
    if (rawStart) routePlaces.push(rawStart);
    if (rawEnd && rawEnd.toLowerCase() !== rawStart.toLowerCase()) routePlaces.push(rawEnd);

    picked.forEach((p) => {
      if (!routePlaces.some((existing) => existing.toLowerCase().includes(p.toLowerCase()))) {
        routePlaces.push(p);
      }
    });

    // If less than 1 place typed, use main title as destination hint
    if (routePlaces.length === 0) {
      routePlaces.push(rawTitle.replace(/in \d+ days/i, "").trim() || "Destination");
    }

    // Dynamic Country Budget Calculation (INR)
    const corpus = `${rawTitle} ${rawStart} ${rawEnd} ${picked.join(" ")}`.toLowerCase();
    let duration = 7;
    if (startDate && endDate) {
      const s = new Date(startDate).getTime();
      const e = new Date(endDate).getTime();
      if (!isNaN(s) && !isNaN(e) && e > s) {
        duration = Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)));
      }
    }

    let dailyRate = 12000; // default moderate rate
    if (corpus.includes("india") || corpus.includes("goa") || corpus.includes("delhi") || corpus.includes("jaipur") || corpus.includes("kerala") || corpus.includes("mumbai")) {
      dailyRate = 4500;
    } else if (corpus.includes("vietnam") || corpus.includes("hanoi") || corpus.includes("thailand") || corpus.includes("bangkok") || corpus.includes("phuket") || corpus.includes("bali") || corpus.includes("indonesia") || corpus.includes("peru") || corpus.includes("mexico")) {
      dailyRate = 7500;
    } else if (corpus.includes("portugal") || corpus.includes("lisbon") || corpus.includes("greece") || corpus.includes("santorini") || corpus.includes("spain") || corpus.includes("morocco") || corpus.includes("italy") || corpus.includes("rome")) {
      dailyRate = 14000;
    } else if (corpus.includes("switzerland") || corpus.includes("swiss") || corpus.includes("iceland") || corpus.includes("japan") || corpus.includes("tokyo") || corpus.includes("zealand") || corpus.includes("australia") || corpus.includes("sydney") || corpus.includes("dubai") || corpus.includes("norway") || corpus.includes("london") || corpus.includes("uk") || corpus.includes("usa") || corpus.includes("york")) {
      dailyRate = 22000;
    }

    const calculatedBudget = duration * dailyRate;

    const newTrip: Trip = {
      id: `custom-${Date.now()}`,
      title: rawTitle,
      dateRange: `${startDate} → ${endDate}`,
      stops: Math.max(3, routePlaces.length),
      countries: 1,
      cover: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=800&fit=crop&auto=format",
      status: "upcoming",
      route: routePlaces,
      budget: calculatedBudget,
    };

    registerNewTrip(newTrip);
    onContinue(newTrip);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_1fr]">
      {/* Form */}
      <div className="animate-in">
        {onBack && (
          <button
            onClick={onBack}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back
          </button>
        )}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">New adventure</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Plan a new trip</h1>
        <p className="mt-2 text-sm text-ink-soft">Enter your trip title, starting & ending places. We'll generate a custom 3+ stop itinerary!</p>

        <form className="mt-7 space-y-4 rounded-3xl border border-line bg-paper p-6 shadow-sm" onSubmit={handleSubmit}>
          <Field
            label="Trip title"
            placeholder="e.g., Iceland Aurora Trail, Goa Beach Trip, or Japan Food Tour"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field
              label="Starting place"
              placeholder="e.g., Reykjavik, Iceland or Tokyo"
              value={startPlace}
              onChange={(e) => setStartPlace(e.target.value)}
              required
            />
            <Field
              label="Ending / Destination place"
              placeholder="e.g., Vik, Iceland or Kyoto"
              value={endPlace}
              onChange={(e) => setEndPlace(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Start date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            <Field label="End date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">Trip Notes & Preferences</span>
            <textarea
              rows={2}
              placeholder="Describe your travel style, favorite activities, or sightseeing goals..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full resize-none rounded-xl border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
            />
          </label>

          <div className="rounded-xl border border-dashed border-line bg-cream p-3 text-xs text-ink-soft">
            <span className="font-semibold text-ink">{picked.length}</span> additional place{picked.length !== 1 && "s"} selected
            {picked.length > 0 && ` (${picked.join(", ")})`}
          </div>

          <Button type="submit" className="w-full">
            Generate Custom Itinerary (Min. 3 Stops)
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </Button>
        </form>
      </div>

      {/* Suggestions (Personalized from Profile Bio) */}
      <div className="animate-in space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-line pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Recommended Places</h2>
            <p className="text-sm text-ink-soft">Tap to add a stop. Suggestions are dynamically matched to your profile bio.</p>
          </div>
          {matchedKeywords.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-coral-soft px-3 py-1 text-xs font-semibold text-coral border border-coral/20 shrink-0">
              ✦ Personal Bio Match ({matchedKeywords.join(", ")})
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {personalizedSuggestions.map((c, i) => {
            const on = picked.includes(c.name);
            const isTopBioMatch = c.score > 0;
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
                  {isTopBioMatch && (
                    <span className="absolute left-2 top-2 rounded-full bg-coral px-2 py-0.5 text-[9px] font-bold text-white shadow-sm">
                      Bio Match
                    </span>
                  )}
                </div>
                <div className="bg-paper p-3">
                  <p className="font-display font-semibold text-ink">{c.name}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs text-ink-soft">{c.country}</span>
                    <CostDots level={c.costIndex} />
                  </div>
                  {c.matches && c.matches.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {c.matches.slice(0, 2).map((m) => (
                        <span key={m} className="rounded-md bg-coral-soft px-1.5 py-0.5 text-[9px] font-medium text-coral capitalize">
                          #{m}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
