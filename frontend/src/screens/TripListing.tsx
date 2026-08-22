import { useState, useEffect } from "react";
import { trips as initialTrips, type Trip } from "../data";
import { fetchTrips } from "../api";
import { Button } from "../components/ui";

type GroupByOption = "status" | "year" | "country";
type FilterOption = "all" | "ongoing" | "upcoming" | "past";
type SortOption = "date-asc" | "date-desc" | "title" | "budget-desc";

export function TripListing({
  onOpenTrip,
  onCreateTrip,
  onBack,
}: {
  onOpenTrip: (trip: Trip) => void;
  onCreateTrip: () => void;
  onBack?: () => void;
}) {
  const [tripList, setTripList] = useState<Trip[]>(initialTrips);
  const [searchQuery, setSearchQuery] = useState("");
  const [groupBy, setGroupBy] = useState<GroupByOption>("status");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");
  const [sortBy, setSortBy] = useState<SortOption>("date-asc");

  useEffect(() => {
    const getStoredTrips = (): Trip[] => {
      try {
        const saved = localStorage.getItem("gt_user_trips");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        /* ignore */
      }
      return initialTrips;
    };

    const localTrips = getStoredTrips();
    setTripList([...localTrips]);

    fetchTrips()
      .then((data) => {
        if (data && data.length > 0) {
          const merged = [...localTrips];
          data.forEach((srv) => {
            if (!merged.some((m) => m.id === srv.id)) merged.push(srv);
          });
          setTripList(merged);
        }
      })
      .catch(() => {
        setTripList([...localTrips]);
      });
  }, []);

  // Filter & Search Logic
  const filteredTrips = tripList.filter((t) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      t.title.toLowerCase().includes(query) ||
      t.route.some((city) => city.toLowerCase().includes(query)) ||
      t.dateRange.toLowerCase().includes(query);

    const matchesFilter =
      filterBy === "all" ||
      (filterBy === "ongoing" && t.status === "ongoing") ||
      (filterBy === "upcoming" && (t.status === "upcoming" || t.status === "planning")) ||
      (filterBy === "past" && t.status === "past");

    return matchesSearch && matchesFilter;
  });

  // Sort Logic
  const sortedTrips = [...filteredTrips].sort((a, b) => {
    if (sortBy === "title") return a.title.localeCompare(b.title);
    if (sortBy === "budget-desc") return (b.budget || 0) - (a.budget || 0);
    if (sortBy === "date-desc") return b.dateRange.localeCompare(a.dateRange);
    return a.dateRange.localeCompare(b.dateRange);
  });

  // Category Buckets
  const ongoingTrips = sortedTrips.filter((t) => t.status === "ongoing");
  const upcomingTrips = sortedTrips.filter((t) => t.status === "upcoming" || t.status === "planning");
  const completedTrips = sortedTrips.filter((t) => t.status === "past");

  return (
    <div className="space-y-8 animate-in pb-12">
      {onBack && (
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back
        </button>
      )}

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">User Trip Listing</span>
            <span className="rounded-full bg-cream-deep px-2.5 py-0.5 text-xs font-medium text-ink-soft border border-line">Screen 6</span>
          </div>
          <h1 className="mt-1 font-display text-3xl md:text-4xl font-semibold text-ink">My Travel Journeys</h1>
          <p className="mt-1 text-sm text-ink-soft">View and manage your ongoing, upcoming, and completed trips in one place.</p>
        </div>
        <Button onClick={onCreateTrip} className="shrink-0 flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
          Plan New Trip
        </Button>
      </div>

      {/* Control Bar: Search, Group By, Filter, Sort By (Matching Wireframe) */}
      <div className="rounded-2xl border border-line bg-paper p-4 shadow-sm space-y-3 md:space-y-0 md:flex md:items-center md:gap-3">
        {/* Search Bar */}
        <div className="relative flex-1">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bar ......"
            className="w-full rounded-xl border border-line bg-cream pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-soft/70 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
          />
        </div>

        {/* Group By Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-ink-soft whitespace-nowrap hidden sm:inline">Group by</label>
          <select
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value as GroupByOption)}
            className="rounded-xl border border-line bg-cream px-3 py-2 text-xs font-semibold text-ink focus:border-coral focus:outline-none"
          >
            <option value="status">Group by Status</option>
            <option value="year">Group by Year</option>
            <option value="country">Group by Country</option>
          </select>
        </div>

        {/* Filter Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-ink-soft whitespace-nowrap hidden sm:inline">Filter</label>
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value as FilterOption)}
            className="rounded-xl border border-line bg-cream px-3 py-2 text-xs font-semibold text-ink focus:border-coral focus:outline-none"
          >
            <option value="all">Filter (All)</option>
            <option value="ongoing">Ongoing Only</option>
            <option value="upcoming">Upcoming Only</option>
            <option value="past">Completed Only</option>
          </select>
        </div>

        {/* Sort By Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-ink-soft whitespace-nowrap hidden sm:inline">Sort by</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-xl border border-line bg-cream px-3 py-2 text-xs font-semibold text-ink focus:border-coral focus:outline-none"
          >
            <option value="date-asc">Sort by Date (Earliest)</option>
            <option value="date-desc">Sort by Date (Latest)</option>
            <option value="title">Sort by Title (A-Z)</option>
            <option value="budget-desc">Sort by Budget (High-Low)</option>
          </select>
        </div>
      </div>

      {/* TRIP CATEGORY SECTIONS (Ongoing, Up-coming, Completed) */}
      <div className="space-y-10">
        {/* SECTION 1: ONGOING TRIPS */}
        {(filterBy === "all" || filterBy === "ongoing") && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">Ongoing</h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Active Now
              </span>
            </div>

            {ongoingTrips.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-paper/50 p-8 text-center">
                <p className="text-sm text-ink-soft">No ongoing trips right now.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {ongoingTrips.map((trip) => (
                  <TripOverviewCard key={trip.id} trip={trip} onOpenTrip={() => onOpenTrip(trip)} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: UP-COMING TRIPS */}
        {(filterBy === "all" || filterBy === "upcoming") && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">Up-coming</h2>
              <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-500/20">
                {upcomingTrips.length} Scheduled
              </span>
            </div>

            {upcomingTrips.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-paper/50 p-8 text-center">
                <p className="text-sm text-ink-soft">No upcoming trips planned yet.</p>
                <button onClick={onCreateTrip} className="mt-2 text-xs font-semibold text-coral hover:underline">
                  + Create an upcoming trip
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingTrips.map((trip) => (
                  <TripOverviewCard key={trip.id} trip={trip} onOpenTrip={() => onOpenTrip(trip)} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECTION 3: COMPLETED TRIPS */}
        {(filterBy === "all" || filterBy === "past") && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">Completed</h2>
              <span className="rounded-full bg-slate-500/10 px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-500/20">
                {completedTrips.length} Saved Journeys
              </span>
            </div>

            {completedTrips.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-paper/50 p-8 text-center">
                <p className="text-sm text-ink-soft">No completed trips in history.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {completedTrips.map((trip) => (
                  <TripOverviewCard key={trip.id} trip={trip} onOpenTrip={() => onOpenTrip(trip)} />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

{/* SHORT OVERVIEW OF THE TRIP CARD COMPONENT */}
function TripOverviewCard({ trip, onOpenTrip }: { trip: Trip; onOpenTrip: () => void }) {
  const getBadgeStyle = (status: Trip["status"]) => {
    switch (status) {
      case "ongoing":
        return "bg-emerald-600 text-white shadow-sm";
      case "upcoming":
      case "planning":
        return "bg-coral text-white shadow-sm";
      case "past":
      default:
        return "bg-ink-soft/20 text-ink-soft border border-line";
    }
  };

  const getBadgeLabel = (status: Trip["status"]) => {
    switch (status) {
      case "ongoing":
        return "ONGOING";
      case "upcoming":
        return "UPCOMING";
      case "planning":
        return "PLANNING";
      case "past":
        return "COMPLETED";
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-paper p-5 shadow-sm transition-all hover:border-coral/40 hover:shadow-md">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Cover Photo */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-cream-deep lg:h-36 lg:w-56">
          <img
            src={trip.cover}
            alt={trip.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider ${getBadgeStyle(trip.status)}`}>
            {getBadgeLabel(trip.status)}
          </span>
          <div className="absolute bottom-2 left-3 right-3 text-white text-xs font-medium truncate">
            {trip.route.join(" → ")}
          </div>
        </div>

        {/* Trip Short Overview Info */}
        <div className="flex-1 space-y-2.5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink group-hover:text-coral transition-colors">
                {trip.title}
              </h3>
              <p className="text-xs font-semibold text-coral mt-0.5">
                {trip.dateRange}
              </p>
            </div>
            {trip.budget && (
              <div className="text-right">
                <span className="text-[10px] uppercase font-semibold text-ink-soft block">Est. Budget</span>
                <span className="text-base font-bold text-ink">₹{trip.budget.toLocaleString("en-IN")}</span>
              </div>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-soft pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-cream px-2.5 py-1 font-semibold text-ink border border-line/60">
              {trip.stops} Stops ({trip.countries} {trip.countries === 1 ? "Country" : "Countries"})
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-cream px-2.5 py-1 font-semibold text-ink border border-line/60">
              {trip.route.length} Cities
            </span>
          </div>

          {/* City Route Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {trip.route.map((city, idx) => (
              <span key={idx} className="rounded-full bg-cream-deep/80 px-2.5 py-0.5 text-[11px] font-medium text-ink-soft border border-line/40">
                {city}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex lg:flex-col items-center justify-end gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-line/60">
          <Button onClick={onOpenTrip} className="w-full lg:w-auto text-xs py-2 px-4 shadow-sm">
            View Itinerary →
          </Button>
        </div>
      </div>
    </div>
  );
}
