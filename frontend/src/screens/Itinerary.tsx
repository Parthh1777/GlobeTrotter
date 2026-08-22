import { useState, useEffect, useMemo } from "react";
import { Button } from "../components/ui";
import { itinerary, budgetBreakdown, getItineraryForTrip, type Trip, type Section } from "../data";

function SplitExpense({ total, onClose }: { total: number; onClose: () => void }) {
  const [amount, setAmount] = useState(total);
  const [people, setPeople] = useState<string[]>(["Me"]);
  const [selected, setSelected] = useState<string[]>(["Me"]);
  const [label, setLabel] = useState("Whole trip");
  const [newPerson, setNewPerson] = useState("");

  const count = Math.max(selected.length, 1);
  const share = amount / count;

  const toggle = (name: string) =>
    setSelected((cur) => (cur.includes(name) ? cur.filter((n) => n !== name) : [...cur, name]));

  const addPerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPerson.trim() && !people.includes(newPerson.trim())) {
      setPeople([...people, newPerson.trim()]);
      setSelected([...selected, newPerson.trim()]);
    }
    setNewPerson("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        className="animate-in w-full max-w-md rounded-3xl border border-line bg-paper p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Split the bill</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-ink">Split an expense</h3>
          </div>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full text-ink-soft hover:bg-cream-deep hover:text-ink">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <label className="mt-5 block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">What for?</span>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
          />
        </label>

        <label className="mt-4 block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">Amount</span>
          <div className="flex items-center rounded-xl border border-line bg-cream px-4 focus-within:border-coral focus-within:ring-2 focus-within:ring-coral/20">
            <span className="text-lg font-semibold text-ink-soft">₹</span>
            <input
              type="number"
              min={0}
              value={amount}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
              className="w-full bg-transparent px-2 py-2.5 text-lg font-semibold text-ink focus:outline-none"
            />
          </div>
        </label>

        <div className="mt-4">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-soft">Split between</span>
          <div className="flex flex-wrap gap-2 mb-3">
            {people.map((name) => {
              const on = selected.includes(name);
              return (
                <button
                  key={name}
                  onClick={() => toggle(name)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    on ? "border-coral bg-coral text-white" : "border-line bg-paper text-ink-soft hover:border-coral hover:text-coral"
                  }`}
                >
                  <span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold ${on ? "bg-white/25 text-white" : "bg-cream-deep text-ink"}`}>
                    {name[0]}
                  </span>
                  {name}
                </button>
              );
            })}
          </div>
          <form onSubmit={addPerson} className="flex gap-2">
            <input
              type="text"
              value={newPerson}
              onChange={(e) => setNewPerson(e.target.value)}
              placeholder="Add person..."
              className="w-full rounded-xl border border-line bg-cream px-4 py-2 text-sm text-ink focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
            />
            <Button type="submit" variant="outline" className="py-2 shrink-0">Add</Button>
          </form>
        </div>

        <div className="mt-5 rounded-2xl bg-forest p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-cream/80">Each person pays ({count})</span>
            <span className="font-display text-2xl font-bold">₹{Math.round(share).toLocaleString("en-IN")}</span>
          </div>
        </div>

        <Button className="mt-5 w-full" onClick={onClose}>Send split request</Button>
      </div>
    </div>
  );
}

export function Itinerary({ trip, onBack }: { trip?: Trip | null; onBack?: () => void }) {
  const [sections, setSections] = useState<Section[]>(() => (trip ? getItineraryForTrip(trip) : itinerary));
  const [splitOpen, setSplitOpen] = useState(false);
  
  // Screen 9 Controls State
  const [searchQuery, setSearchQuery] = useState("");
  const [groupBy, setGroupBy] = useState<"day" | "category" | "none">("day");
  const [filterBy, setFilterBy] = useState<"all" | "paid" | "free">("all");
  const [sortBy, setSortBy] = useState<"chronological" | "cost_high" | "cost_low">("chronological");
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // Stop & Activity Editing State
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newActivityName, setNewActivityName] = useState("");
  const [newActivityCost, setNewActivityCost] = useState("");
  
  const [addingStop, setAddingStop] = useState(false);
  const [newStopCity, setNewStopCity] = useState("");
  const [newStopCountry, setNewStopCountry] = useState("");
  const [newStopDate, setNewStopDate] = useState("");

  const [editingStop, setEditingStop] = useState<string | null>(null);
  const [editCity, setEditCity] = useState("");
  const [editCountry, setEditCountry] = useState("");
  const [editDateRange, setEditDateRange] = useState("");
  const [editBlurb, setEditBlurb] = useState("");

  useEffect(() => {
    if (trip) {
      setSections(getItineraryForTrip(trip));
    }
  }, [trip]);

  // Screen 9 Filtering & Sorting
  const filteredSections = useMemo(() => {
    return sections.map((sec) => {
      const filteredActivities = sec.activities.filter((act) => {
        const matchesQuery =
          !searchQuery ||
          act.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sec.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sec.country.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesFilter =
          filterBy === "all" ||
          (filterBy === "paid" && act.cost > 0) ||
          (filterBy === "free" && act.cost === 0);

        return matchesQuery && matchesFilter;
      });

      const sortedActivities = [...filteredActivities].sort((a, b) => {
        if (sortBy === "cost_high") return b.cost - a.cost;
        if (sortBy === "cost_low") return a.cost - b.cost;
        return 0; // Default chronological
      });

      return {
        ...sec,
        activities: sortedActivities,
      };
    });
  }, [sections, searchQuery, filterBy, sortBy]);

  const totalExpense = useMemo(() => {
    return sections.reduce((total, sec) => {
      const stopActsCost = sec.activities.reduce((s, a) => s + a.cost, 0);
      return total + Math.max(sec.budget, stopActsCost);
    }, 0);
  }, [sections]);

  const maxCat = Math.max(...budgetBreakdown.map((b) => b.amount));

  const placeTitle = trip ? trip.title : "Europe in 10 Days";
  const dateSub = trip
    ? `${trip.dateRange} · ${trip.stops} stops · ${trip.countries} ${trip.countries === 1 ? "country" : "countries"}`
    : "Sep 4 – Sep 14, 2026 · 3 stops · 3 countries";

  return (
    <div className="space-y-6 animate-in pb-12">
      {/* Top Header & Navigation */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-line pb-4">
        <div>
          {onBack && (
            <button
              onClick={onBack}
              className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              Back
            </button>
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Screen 9 · Itinerary View with Budget</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink">Itinerary for {placeTitle}</h1>
          <p className="mt-1 text-sm text-ink-soft">{dateSub}</p>
        </div>
      </div>

      {/* Screen 9 Controls Bar: Search bar, Group by, Filter, Sort by... */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper p-4 shadow-sm">
        {/* Search Bar Input */}
        <div className="relative flex-1 min-w-[220px]">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bar ... (activities, places, expenses)"
            className="w-full rounded-xl border border-line bg-cream pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-soft/60 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
          />
        </div>

        {/* Action Controls matching Screen 9 wireframe */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Group by Dropdown */}
          <div className="flex items-center gap-1.5 rounded-xl border border-line bg-cream px-3 py-1.5 text-xs font-semibold text-ink">
            <span className="text-ink-soft">Group by:</span>
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as any)}
              className="bg-transparent font-semibold text-ink focus:outline-none cursor-pointer"
            >
              <option value="day">By Day</option>
              <option value="none">None</option>
            </select>
          </div>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilterDrawer(!showFilterDrawer)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              filterBy !== "all" || showFilterDrawer
                ? "border-coral bg-coral text-white"
                : "border-line bg-cream text-ink hover:bg-cream-deep"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filter {filterBy !== "all" && `(${filterBy})`}
          </button>

          {/* Sort by Dropdown */}
          <div className="flex items-center gap-1.5 rounded-xl border border-line bg-cream px-3 py-1.5 text-xs font-semibold text-ink">
            <span className="text-ink-soft">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent font-semibold text-ink focus:outline-none cursor-pointer"
            >
              <option value="chronological">Chronological</option>
              <option value="cost_high">Expense: High to Low</option>
              <option value="cost_low">Expense: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Drawer Panel */}
      {showFilterDrawer && (
        <div className="animate-in rounded-2xl border border-line bg-paper p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">Expense Filter Options</span>
            <button onClick={() => setShowFilterDrawer(false)} className="text-xs font-semibold text-coral hover:underline">Close</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Activities & Expenses" },
              { id: "paid", label: "Paid Experiences (> ₹0)" },
              { id: "free", label: "Free Sightseeing (₹0)" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setFilterBy(opt.id as any)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold border transition-colors ${
                  filterBy === opt.id ? "bg-coral text-white border-coral" : "bg-cream text-ink border-line hover:border-coral"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Layout Grid matching Screen 9 wireframe: Itinerary View + Budget Section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        
        {/* Left Column: Screen 9 Day-by-Day Two-Column Flow (Physical Activity vs. Expense) */}
        <div className="space-y-8">
          
          {/* Table Column Headings (Screen 9 wireframe) */}
          <div className="hidden sm:grid grid-cols-[1fr_220px] gap-4 px-4 py-2 border-b-2 border-line text-xs font-bold uppercase tracking-wider text-ink-soft">
            <div>Physical Activity (Flow)</div>
            <div className="text-right">Expense (Budget)</div>
          </div>

          {filteredSections.map((sec, secIdx) => {
            const dayNum = secIdx + 1;
            const stopCostSum = sec.activities.reduce((sum, a) => sum + a.cost, 0);

            return (
              <div key={sec.id} className="rounded-3xl border border-line bg-paper p-5 shadow-sm space-y-4">
                
                {/* Day Header Badge matching Screen 9 Sketch */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl border border-coral bg-coral-soft px-3.5 py-1.5 font-display text-sm font-bold text-coral shadow-xs">
                      Day {dayNum}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">{sec.city}</h3>
                      <p className="text-xs text-ink-soft">{sec.country} · {sec.dateRange}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingStop(sec.id);
                        setEditCity(sec.city);
                        setEditCountry(sec.country);
                        setEditDateRange(sec.dateRange);
                        setEditBlurb(sec.blurb);
                      }}
                      className="text-xs font-semibold text-coral hover:underline"
                    >
                      Edit details
                    </button>
                    <span className="rounded-full bg-cream-deep px-3 py-1 text-xs font-bold text-ink">
                      Day Budget: ₹{sec.budget.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Edit Form Modal inline */}
                {editingStop === sec.id && (
                  <div className="rounded-2xl bg-cream p-4 border border-line space-y-3">
                    <input value={editCity} onChange={e => setEditCity(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-paper border border-line text-sm font-semibold outline-none focus:border-coral" placeholder="City" />
                    <div className="flex gap-2">
                      <input value={editCountry} onChange={e => setEditCountry(e.target.value)} className="w-1/2 px-3 py-1.5 rounded-lg bg-paper border border-line text-xs outline-none focus:border-coral" placeholder="Country" />
                      <input value={editDateRange} onChange={e => setEditDateRange(e.target.value)} className="w-1/2 px-3 py-1.5 rounded-lg bg-paper border border-line text-xs outline-none focus:border-coral" placeholder="Dates" />
                    </div>
                    <textarea value={editBlurb} onChange={e => setEditBlurb(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-paper border border-line text-xs resize-none outline-none focus:border-coral" rows={2} placeholder="Description..." />
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => setEditingStop(null)} className="px-3 py-1 text-xs font-semibold text-ink-soft hover:bg-cream-deep rounded-full">Cancel</button>
                      <button onClick={() => {
                        setSections(sections.map(s => s.id === sec.id ? { ...s, city: editCity, country: editCountry, dateRange: editDateRange, blurb: editBlurb } : s));
                        setEditingStop(null);
                      }} className="px-3 py-1 text-xs font-semibold text-white bg-coral hover:bg-coral-dark rounded-full">Save Changes</button>
                    </div>
                  </div>
                )}

                <p className="text-xs text-ink-soft leading-relaxed italic">{sec.blurb}</p>

                {/* Screen 9 Sequential Physical Activity vs. Expense Flow Stack */}
                <div className="space-y-3 pt-2">
                  {sec.activities.map((act, actIdx) => {
                    const isLast = actIdx === sec.activities.length - 1;

                    return (
                      <div key={act.name + actIdx} className="space-y-3">
                        {/* Two-Column Activity Card (Left) vs Expense Card (Right) */}
                        <div className="grid grid-cols-1 sm:grid-cols-[1fr_220px] gap-3 items-stretch">
                          
                          {/* Physical Activity Box (Left Column) */}
                          <div className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-cream px-4 py-3 shadow-2xs hover:border-coral/50 transition-all">
                            <div className="flex items-center gap-3">
                              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-coral-soft font-mono text-xs font-bold text-coral">
                                {actIdx + 1}
                              </span>
                              <div>
                                <h4 className="text-sm font-semibold text-ink group-hover:text-coral transition-colors">
                                  {act.name}
                                </h4>
                                <span className="text-[10px] font-medium text-ink-soft uppercase tracking-wider">
                                  Physical Activity
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Expense Box (Right Column) matching Screen 9 sketch */}
                          <div className="flex items-center justify-between rounded-2xl border border-line bg-cream-deep px-4 py-3 shadow-2xs">
                            <span className="text-xs font-medium text-ink-soft">Expense</span>
                            <span className="text-base font-bold text-ink">
                              {act.cost > 0 ? `₹${act.cost.toLocaleString("en-IN")}` : "Free"}
                            </span>
                          </div>
                        </div>

                        {/* Sequential Down Arrow (⬇) connecting physical activities (Screen 9 wireframe arrow) */}
                        {!isLast && (
                          <div className="flex justify-center py-0.5">
                            <div className="flex items-center justify-center h-6 w-6 rounded-full bg-paper border border-line text-coral shadow-2xs">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Add New Activity Form Button */}
                <div className="border-t border-line/60 pt-3">
                  {addingTo === sec.id ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (newActivityName.trim()) {
                          setSections(sections.map((s) =>
                            s.id === sec.id
                              ? { ...s, activities: [...s.activities, { name: newActivityName.trim(), cost: Number(newActivityCost) || 0 }] }
                              : s
                          ));
                        }
                        setAddingTo(null);
                        setNewActivityName("");
                        setNewActivityCost("");
                      }}
                      className="flex flex-wrap items-center gap-2 rounded-2xl border border-coral bg-cream p-3"
                    >
                      <input
                        autoFocus
                        placeholder="Physical Activity name..."
                        value={newActivityName}
                        onChange={(e) => setNewActivityName(e.target.value)}
                        className="flex-1 min-w-[160px] rounded-xl border border-line bg-paper px-3 py-1.5 text-xs text-ink focus:outline-none"
                      />
                      <input
                        type="number"
                        placeholder="Expense (₹)"
                        value={newActivityCost}
                        onChange={(e) => setNewActivityCost(e.target.value)}
                        className="w-24 rounded-xl border border-line bg-paper px-3 py-1.5 text-xs text-ink focus:outline-none"
                      />
                      <button type="submit" className="rounded-xl bg-coral px-3 py-1.5 text-xs font-semibold text-white hover:bg-coral-dark">
                        Save
                      </button>
                      <button type="button" onClick={() => setAddingTo(null)} className="text-xs font-semibold text-ink-soft hover:text-ink px-2">
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <button
                      onClick={() => {
                        setAddingTo(sec.id);
                        setNewActivityName("");
                        setNewActivityCost("");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-coral/60 bg-coral-soft/50 px-4 py-1.5 text-xs font-semibold text-coral hover:bg-coral hover:text-white transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                      + Add Physical Activity & Expense
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* Add Another Day / Stop */}
          {addingStop ? (
            <div className="rounded-3xl border-2 border-dashed border-line bg-paper p-5">
              <form onSubmit={(e) => {
                e.preventDefault();
                if (newStopCity.trim()) {
                  setSections([
                    ...sections,
                    {
                      id: `s${sections.length + 1}`,
                      city: newStopCity.trim(),
                      country: newStopCountry.trim() || "Destination",
                      blurb: "New planned stop with activities and expenses.",
                      dateRange: newStopDate.trim() || "Upcoming",
                      budget: 25000,
                      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&h=700&fit=crop&auto=format",
                      activities: [],
                    },
                  ]);
                }
                setAddingStop(false);
                setNewStopCity("");
                setNewStopCountry("");
                setNewStopDate("");
              }} className="space-y-3">
                <input required value={newStopCity} onChange={e => setNewStopCity(e.target.value)} placeholder="City / Destination Name" className="w-full rounded-xl border border-line bg-cream px-4 py-2 text-sm text-ink focus:outline-none" />
                <div className="grid grid-cols-2 gap-3">
                  <input value={newStopCountry} onChange={e => setNewStopCountry(e.target.value)} placeholder="Country" className="rounded-xl border border-line bg-cream px-4 py-2 text-xs text-ink focus:outline-none" />
                  <input value={newStopDate} onChange={e => setNewStopDate(e.target.value)} placeholder="Dates (e.g. Day 4)" className="rounded-xl border border-line bg-cream px-4 py-2 text-xs text-ink focus:outline-none" />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <button type="button" onClick={() => setAddingStop(false)} className="px-4 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream rounded-full">Cancel</button>
                  <button type="submit" className="px-4 py-1.5 text-xs font-semibold text-white bg-coral hover:bg-coral-dark rounded-full">Add Day Stop</button>
                </div>
              </form>
            </div>
          ) : (
            <button
              onClick={() => setAddingStop(true)}
              className="flex w-full items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-line bg-paper py-5 text-sm font-semibold text-ink-soft hover:border-coral hover:text-coral transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 5v14M5 12h14"/></svg>
              + Add another Day / Stop
            </button>
          )}
        </div>

        {/* Right Column: Screen 9 Budget Summary Rail */}
        <aside className="animate-in lg:sticky lg:top-24 lg:self-start space-y-6">
          <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm">
            <h3 className="font-display text-lg font-semibold text-ink">Trip Budget Summary</h3>
            <p className="mt-1 text-3xl font-semibold text-coral">₹{totalExpense.toLocaleString("en-IN")}</p>
            <p className="text-xs text-ink-soft">estimated total · location weighted</p>

            <div className="mt-5 space-y-3">
              {budgetBreakdown.map((b) => (
                <div key={b.category}>
                  <div className="flex justify-between text-xs font-semibold text-ink">
                    <span>{b.category}</span>
                    <span>₹{b.amount.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-cream-deep">
                    <div className="h-full rounded-full" style={{ width: `${(b.amount / maxCat) * 100}%`, background: b.color }} />
                  </div>
                </div>
              ))}
            </div>

            <Button className="mt-6 w-full" onClick={() => setSplitOpen(true)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/><path d="M9.2 9.2 14.8 14.8M17 5l2 2-2 2M5 17l-2-2 2-2"/></svg>
              Split expense
            </Button>
          </div>
        </aside>

      </div>

      {splitOpen && <SplitExpense total={totalExpense} onClose={() => setSplitOpen(false)} />}
    </div>
  );
}
