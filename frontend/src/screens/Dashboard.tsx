import { useEffect, useState } from "react";
import { Button, Chip, CostDots, RoutePins } from "../components/ui";
import { regions, trips as sampleTrips, type Trip } from "../data";
import { fetchTrips } from "../api";

const bannerImg =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=900&fit=crop&auto=format";

export function Dashboard({ onCreate, onOpenTrip }: { onCreate: () => void; onOpenTrip: (trip?: Trip) => void }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const filters = ["All", "Europe", "Asia", "Africa", "Americas"];
  const shown = regions
    .filter((r) => filter === "All" || r.region === filter)
    .filter((r) => search === "" || r.name.toLowerCase().includes(search.toLowerCase()) || r.country.toLowerCase().includes(search.toLowerCase()));

  const [tripGroup, setTripGroup] = useState("None");
  const [tripFilter, setTripFilter] = useState("All");
  const [tripSort, setTripSort] = useState("Date");

  // Load the traveller's real trips; fall back to the sample data if the
  // backend is unavailable or returns nothing, so the UI always has content.
  const [trips, setTrips] = useState<Trip[]>(sampleTrips);
  useEffect(() => {
    let active = true;
    fetchTrips()
      .then((data) => {
        if (active && data.length) setTrips(data);
      })
      .catch(() => {
        /* keep sample trips */
      });
    return () => {
      active = false;
    };
  }, []);

  let displayedTrips = [...trips];
  if (tripFilter !== "All") {
    displayedTrips = displayedTrips.filter(t => t.status === tripFilter.toLowerCase());
  }
  if (tripSort === "Name") {
    displayedTrips.sort((a, b) => a.title.localeCompare(b.title));
  }
  if (tripGroup === "Status") {
    displayedTrips.sort((a, b) => a.status.localeCompare(b.status));
  }

  return (
    <div className="space-y-12">
      {/* Hero banner */}
      <section className="animate-in relative overflow-hidden rounded-3xl bg-forest">
        <img src={bannerImg} alt="Aerial view of a turquoise coastline" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/40 to-transparent" />
        <div className="relative px-8 py-14 sm:px-12 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sun">Welcome back, Ava</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Where to next?
          </h1>
          <p className="mt-3 max-w-md text-sm text-white/85">
            Design your route, add stops, and watch your trip come together — one pin at a time.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button onClick={onCreate}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 5v14M5 12h14"/></svg>
              Plan a trip
            </Button>
            <div className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-sm text-ink-soft shadow-sm">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search a city or country…"
                className="w-40 bg-transparent placeholder:text-ink-soft/70 focus:outline-none sm:w-56"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Top regional selections */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Top regional picks</h2>
            <p className="text-sm text-ink-soft">Curated destinations loved by GlobeTrotters.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Chip>
            ))}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {shown.map((c, i) => (
            <button
              key={c.name}
              onClick={onCreate}
              className="group animate-in overflow-hidden rounded-2xl border border-line bg-paper text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
                <img src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                  {c.region}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-display text-base font-semibold text-ink">{c.name}</h3>
                <p className="text-xs text-ink-soft">{c.country}</p>
                <div className="mt-2 flex items-center justify-between">
                  <CostDots count={c.costIndex} />
                  <span className="text-[10px] font-medium text-coral group-hover:underline">Plan →</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Previous trips */}
      <section>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Your trips</h2>
            <p className="text-sm text-ink-soft">Journeys planned, past and upcoming.</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Chip onClick={() => setTripGroup(g => g === "None" ? "Status" : "None")} active={tripGroup !== "None"}>
              Group: {tripGroup}
            </Chip>
            <Chip onClick={() => setTripFilter(f => f === "All" ? "Upcoming" : f === "Upcoming" ? "Past" : "All")} active={tripFilter !== "All"}>
              Filter: {tripFilter}
            </Chip>
            <Chip onClick={() => setTripSort(s => s === "Date" ? "Name" : "Date")} active={tripSort !== "Date"}>
              Sort: {tripSort}
            </Chip>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {displayedTrips.map((t, i) => (
            <button
              key={t.id}
              onClick={() => onOpenTrip(t)}
              className="group animate-in overflow-hidden rounded-3xl border border-line bg-paper text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-cream-deep">
                <img src={t.cover} alt={t.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                  t.status === "upcoming" ? "bg-coral text-white" : "bg-white/90 text-ink"
                }`}>
                  {t.status}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-ink">{t.title}</h3>
                <p className="mt-0.5 text-xs text-ink-soft">{t.dateRange}</p>
                <div className="mt-3"><RoutePins stops={t.route} /></div>
                <div className="mt-3 flex items-center gap-4 border-t border-line pt-3 text-xs text-ink-soft">
                  <span>{t.stops} stops</span>
                  <span>{t.countries} {t.countries > 1 ? "countries" : "country"}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
