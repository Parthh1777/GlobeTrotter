import { useState } from "react";
import { Button } from "../components/ui";
import { itinerary, budgetBreakdown } from "../data";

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
            <span className="text-sm text-white/80">{count} {count === 1 ? "person" : "people"} · {label || "Expense"}</span>
            <span className="text-xs text-white/60">₹{amount.toLocaleString()} total</span>
          </div>
          <p className="mt-1 font-display text-3xl font-semibold">
            ₹{share.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            <span className="ml-1 text-base font-normal text-white/70">/ person</span>
          </p>
          <div className="mt-3 space-y-1.5 border-t border-white/15 pt-3">
            {selected.length === 0 ? (
              <p className="text-sm text-white/70">Pick at least one traveler.</p>
            ) : (
              selected.map((name) => (
                <div key={name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20 text-[10px] font-bold">{name[0]}</span>
                    {name}
                  </span>
                  <span className="font-semibold text-sun">₹{share.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <Button className="mt-5 w-full" onClick={onClose}>Send split request</Button>
      </div>
    </div>
  );
}

export function Itinerary() {
  const [sections, setSections] = useState(itinerary);
  const [splitOpen, setSplitOpen] = useState(false);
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

  const total = budgetBreakdown.reduce((s, b) => s + b.amount, 0);
  const maxCat = Math.max(...budgetBreakdown.map((b) => b.amount));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
      {/* Timeline */}
      <div className="animate-in">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Itinerary</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Europe in 10 Days</h1>
        <p className="mt-2 text-sm text-ink-soft">Sep 4 – Sep 14, 2025 · 3 stops · 3 countries</p>

        <div className="relative mt-8 pl-8">
          {/* dotted route spine */}
          <div className="route-dots absolute bottom-6 left-[7px] top-4 w-[2px]" aria-hidden />

          {sections.map((s, i) => (
            <div key={s.id} className="animate-in relative mb-6" style={{ animationDelay: `${i * 90}ms` }}>
              {/* pin */}
              <span className="absolute -left-8 top-3 grid h-4 w-4 place-items-center rounded-full border-2 border-cream bg-coral text-[9px] font-bold text-white ring-1 ring-coral/40">
                {i + 1}
              </span>

              <article className="overflow-hidden rounded-3xl border border-line bg-paper shadow-sm transition-shadow hover:shadow-md">
                <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep sm:aspect-auto">
                    <img src={s.image} alt={`${s.city}, ${s.country}`} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      {editingStop === s.id ? (
                        <div className="w-full space-y-2 pb-2">
                          <input value={editCity} onChange={e => setEditCity(e.target.value)} className="w-full px-2 py-1 rounded-lg bg-cream border border-line text-lg font-semibold outline-none focus:border-coral/50" placeholder="City" />
                          <div className="flex gap-2">
                            <input value={editCountry} onChange={e => setEditCountry(e.target.value)} className="w-1/2 px-2 py-1 rounded-lg bg-cream border border-line text-xs outline-none focus:border-coral/50" placeholder="Country" />
                            <input value={editDateRange} onChange={e => setEditDateRange(e.target.value)} className="w-1/2 px-2 py-1 rounded-lg bg-cream border border-line text-xs outline-none focus:border-coral/50" placeholder="Dates" />
                          </div>
                          <textarea value={editBlurb} onChange={e => setEditBlurb(e.target.value)} className="w-full px-2 py-1 rounded-lg bg-cream border border-line text-sm resize-none outline-none focus:border-coral/50" rows={2} placeholder="Description..." />
                          <div className="flex gap-2 justify-end mt-1">
                            <button onClick={() => setEditingStop(null)} className="px-3 py-1 text-xs font-semibold text-ink-soft hover:bg-cream rounded-full">Cancel</button>
                            <button onClick={() => {
                              setSections(sections.map(sec => sec.id === s.id ? { ...sec, city: editCity, country: editCountry, dateRange: editDateRange, blurb: editBlurb } : sec));
                              setEditingStop(null);
                            }} className="px-3 py-1 text-xs font-semibold text-white bg-coral hover:bg-coral-dark rounded-full">Save</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div>
                            <h3 className="font-display text-xl font-semibold text-ink">{s.city}</h3>
                            <p className="text-xs text-ink-soft">{s.country}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => {
                                setEditingStop(s.id);
                                setEditCity(s.city);
                                setEditCountry(s.country);
                                setEditDateRange(s.dateRange);
                                setEditBlurb(s.blurb);
                              }} 
                              className="text-ink-soft hover:text-coral transition-colors p-1" 
                              title="Edit details"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                            </button>
                            <span className="rounded-full bg-cream-deep px-3 py-1 text-xs font-semibold text-ink-soft">
                              {s.dateRange}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink-soft w-full">{s.blurb}</p>
                        </>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.activities.map((a) => (
                        <span key={a.name} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1 text-xs text-ink">
                          {a.name}
                          <span className="font-semibold text-ink-soft">₹{(a.cost * 84).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                        </span>
                      ))}
                      {addingTo === s.id ? (
                        <form
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-2 py-1 text-xs"
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (newActivityName.trim()) {
                              setSections(sections.map(sec => 
                                sec.id === s.id 
                                  ? { ...sec, activities: [...sec.activities, { name: newActivityName, cost: Number(newActivityCost) / 84 || 0 }] } 
                                  : sec
                              ));
                            }
                            setAddingTo(null);
                            setNewActivityName("");
                            setNewActivityCost("");
                          }}
                        >
                          <input 
                            autoFocus
                            placeholder="Activity" 
                            className="bg-transparent outline-none w-24 text-ink placeholder:text-ink-soft/50" 
                            value={newActivityName}
                            onChange={e => setNewActivityName(e.target.value)}
                          />
                          <input 
                            placeholder="₹ cost" 
                            type="number"
                            className="bg-transparent outline-none w-16 text-ink placeholder:text-ink-soft/50" 
                            value={newActivityCost}
                            onChange={e => setNewActivityCost(e.target.value)}
                          />
                          <button type="submit" className="text-coral hover:text-coral-dark font-semibold px-1">Add</button>
                          <button type="button" onClick={() => setAddingTo(null)} className="text-ink-soft hover:text-ink px-1">×</button>
                        </form>
                      ) : (
                        <button 
                          onClick={() => {
                            setAddingTo(s.id);
                            setNewActivityName("");
                            setNewActivityCost("");
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-dashed border-coral/50 px-3 py-1 text-xs font-semibold text-coral hover:bg-coral-soft"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                          Activity
                        </button>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-end border-t border-line pt-3">
                      <span className="text-sm font-semibold text-ink">
                        Budget <span className="text-coral">₹{(s.budget * 84).toLocaleString()}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}

          {/* Add section */}
          <span className="absolute -left-8 top-3 grid h-4 w-4 place-items-center rounded-full border-2 border-cream bg-line" aria-hidden />
          {addingStop ? (
            <div className="rounded-2xl border-2 border-dashed border-line bg-paper/50 p-5">
              <form onSubmit={e => {
                e.preventDefault();
                if (newStopCity.trim()) {
                  setSections([...sections, {
                    id: `s${sections.length + 1}`,
                    city: newStopCity,
                    country: newStopCountry || "TBD",
                    blurb: "Add details for your next stop...",
                    dateRange: newStopDate || "TBD",
                    budget: 0,
                    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&h=700&fit=crop&auto=format",
                    activities: []
                  }]);
                }
                setAddingStop(false);
                setNewStopCity("");
                setNewStopCountry("");
                setNewStopDate("");
              }} className="flex flex-col gap-3">
                <input autoFocus required value={newStopCity} onChange={e => setNewStopCity(e.target.value)} placeholder="City (e.g. Kyoto)" className="w-full px-3 py-2 rounded-lg bg-cream border border-line text-sm outline-none focus:border-coral/50" />
                <div className="flex gap-3">
                  <input value={newStopCountry} onChange={e => setNewStopCountry(e.target.value)} placeholder="Country" className="w-1/2 px-3 py-2 rounded-lg bg-cream border border-line text-sm outline-none focus:border-coral/50" />
                  <input value={newStopDate} onChange={e => setNewStopDate(e.target.value)} placeholder="Dates (e.g. Sep 14 → Sep 18)" className="w-1/2 px-3 py-2 rounded-lg bg-cream border border-line text-sm outline-none focus:border-coral/50" />
                </div>
                <div className="flex justify-end gap-2 mt-2">
                  <button type="button" onClick={() => setAddingStop(false)} className="px-4 py-2 text-xs font-semibold text-ink-soft hover:bg-cream rounded-full">Cancel</button>
                  <button type="submit" className="px-4 py-2 text-xs font-semibold text-white bg-coral hover:bg-coral-dark rounded-full">Add Stop</button>
                </div>
              </form>
            </div>
          ) : (
            <button 
              onClick={() => {
                setAddingStop(true);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-paper/50 py-5 text-sm font-semibold text-ink-soft transition-colors hover:border-coral hover:text-coral"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 5v14M5 12h14"/></svg>
              Add another stop
            </button>
          )}
        </div>
      </div>

      {/* Budget rail */}
      <aside className="animate-in lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm">
          <h3 className="font-display text-lg font-semibold text-ink">Trip budget</h3>
          <p className="mt-1 text-3xl font-semibold text-coral">₹{(total * 84).toLocaleString()}</p>
          <p className="text-xs text-ink-soft">estimated total · 2 travelers</p>

          <div className="mt-5 space-y-3">
            {budgetBreakdown.map((b) => (
              <div key={b.category}>
                <div className="flex justify-between text-xs font-semibold text-ink">
                  <span>{b.category}</span>
                  <span>₹{(b.amount * 84).toLocaleString()}</span>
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

      {splitOpen && <SplitExpense total={total} onClose={() => setSplitOpen(false)} />}
    </div>
  );
}
