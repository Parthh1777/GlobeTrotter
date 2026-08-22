import { useState, useMemo } from "react";
import { Button } from "../components/ui";
import { getStoredUser } from "../api";
import {
  addActivityToTrip,
  persistentAddedActivityIds,
  saveAddedActivityId,
  removeAddedActivityId,
  type Trip,
} from "../data";

export type SearchActivity = {
  id: string;
  name: string;
  category: "Sightseeing" | "Food & Dining" | "Adventure" | "Culture" | "Nature & Wildlife" | "Water Sports";
  city: string;
  country: string;
  region: "Europe" | "Asia" | "Americas" | "Oceania" | "India" | "Middle East";
  cost: number;
  duration: string;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  tags: string[];
};

const activityCatalog: SearchActivity[] = [
  {
    id: "act-1",
    name: "Milford Sound Fjord Scenic Cruise",
    category: "Nature & Wildlife",
    city: "Queenstown",
    country: "New Zealand",
    region: "Oceania",
    cost: 9240,
    duration: "4 Hours",
    rating: 4.9,
    reviewsCount: 1420,
    image: "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=800&h=600&fit=crop&auto=format",
    description: "Cruise beneath towering vertical fjord cliffs, cascading waterfalls, and spot seals & dolphins in Fiordland National Park.",
    tags: ["alpine", "fjords", "cruise", "nature", "photography"],
  },
  {
    id: "act-2",
    name: "Louvre Museum & Mona Lisa Guided Tour",
    category: "Culture",
    city: "Paris",
    country: "France",
    region: "Europe",
    cost: 1848,
    duration: "3 Hours",
    rating: 4.8,
    reviewsCount: 3890,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop&auto=format",
    description: "Skip-the-line guided entrance through the world's largest art museum, seeing the Mona Lisa, Venus de Milo, and Winged Victory.",
    tags: ["art", "museum", "history", "paris", "architecture"],
  },
  {
    id: "act-3",
    name: "Taj Mahal Sunrise Guided Excursion",
    category: "Sightseeing",
    city: "Agra",
    country: "India",
    region: "India",
    cost: 1260,
    duration: "3 Hours",
    rating: 4.9,
    reviewsCount: 5120,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=600&fit=crop&auto=format",
    description: "Watch the morning sun illuminate the ivory-white marble dome of the Taj Mahal with expert historian narration.",
    tags: ["heritage", "wonder", "tajmahal", "sunrise", "photography"],
  },
  {
    id: "act-4",
    name: "Shibuya Sky 360° Open-Air Rooftop Deck",
    category: "Sightseeing",
    city: "Tokyo",
    country: "Japan",
    region: "Asia",
    cost: 1848,
    duration: "1.5 Hours",
    rating: 4.9,
    reviewsCount: 2780,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&h=600&fit=crop&auto=format",
    description: "Panoramic 229-meter rooftop observation deck offering unobstructed views over Shibuya Scramble Crossing and Mt. Fuji.",
    tags: ["skyline", "tokyo", "viewpoint", "photography", "sunset"],
  },
  {
    id: "act-5",
    name: "Dotonbori Street Food & Takoyaki Crawl",
    category: "Food & Dining",
    city: "Osaka",
    country: "Japan",
    region: "Asia",
    cost: 2352,
    duration: "2.5 Hours",
    rating: 4.8,
    reviewsCount: 1940,
    image: "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=800&h=600&fit=crop&auto=format",
    description: "Sample Osaka's famous street delicacies including sizzling octopus balls, okonomiyaki savory pancakes, and craft sake.",
    tags: ["food", "streetfood", "osaka", "japan", "culinary"],
  },
  {
    id: "act-6",
    name: "Dudhsagar Waterfalls Jungle Jeep Safari",
    category: "Adventure",
    city: "Goa",
    country: "India",
    region: "India",
    cost: 2940,
    duration: "6 Hours",
    rating: 4.7,
    reviewsCount: 1650,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop&auto=format",
    description: "Off-road 4x4 jungle trek through Bhagwan Mahaveer Sanctuary to the four-tiered white water cascades of Dudhsagar.",
    tags: ["waterfall", "safari", "goa", "adventure", "jungle"],
  },
  {
    id: "act-7",
    name: "Jungfraujoch Top of Europe Alpine Railway",
    category: "Adventure",
    city: "Interlaken",
    country: "Switzerland",
    region: "Europe",
    cost: 18480,
    duration: "7 Hours",
    rating: 4.9,
    reviewsCount: 3100,
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&h=600&fit=crop&auto=format",
    description: "Ascend Europe's highest railway station at 3,454m to witness the Sphinx Observatory and Aletsch Glacier ice palace.",
    tags: ["swiss", "alpine", "snow", "glacier", "train"],
  },
  {
    id: "act-8",
    name: "Blue Lagoon Geothermal Mineral Spa",
    category: "Nature & Wildlife",
    city: "Reykjavik",
    country: "Iceland",
    region: "Europe",
    cost: 8400,
    duration: "3 Hours",
    rating: 4.8,
    reviewsCount: 4230,
    image: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=800&h=600&fit=crop&auto=format",
    description: "Soak in volcanic milky-blue geothermal waters silica mud mask bar surrounded by mossy lava fields.",
    tags: ["spa", "geothermal", "iceland", "relax", "volcanic"],
  },
  {
    id: "act-9",
    name: "Baga & Calangute Ocean Watersports Package",
    category: "Water Sports",
    city: "Goa",
    country: "India",
    region: "India",
    cost: 2520,
    duration: "3 Hours",
    rating: 4.6,
    reviewsCount: 2190,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop&auto=format",
    description: "High-octane coastal adventure including parasailing over the Arabian Sea, jet-skiing, and banana boat rides.",
    tags: ["beach", "watersports", "parasailing", "goa", "ocean"],
  },
  {
    id: "act-10",
    name: "4x4 Desert Dune Bashing & Bedouin Sunset",
    category: "Adventure",
    city: "Dubai",
    country: "UAE",
    region: "Middle East",
    cost: 4620,
    duration: "6 Hours",
    rating: 4.9,
    reviewsCount: 3410,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop&auto=format",
    description: "Thrilling dune bashing across red sand desert dunes, camel ride, falconry, sandboarding, and barbecue buffet.",
    tags: ["desert", "dune", "dubai", "camel", "bbq"],
  },
];

export function ActivitySearch({ trip, onBack, onOpenItinerary }: { trip?: Trip | null; onBack?: () => void; onOpenItinerary?: (trip?: Trip) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [groupBy, setGroupBy] = useState<"none" | "category" | "region">("none");
  const [sortBy, setSortBy] = useState<"popularity" | "cost_asc" | "cost_desc" | "rating">("popularity");
  const [maxBudget, setMaxBudget] = useState<number>(20000);
  const [addedIds, setAddedIds] = useState<string[]>(() => [...persistentAddedActivityIds]);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [latestTrip, setLatestTrip] = useState<Trip | null>(null);

  // Filter & Sort Logic
  const filteredActivities = useMemo(() => {
    return activityCatalog
      .filter((act) => {
        const matchesQuery =
          searchQuery === "" ||
          act.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          act.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          act.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
          act.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          act.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesCategory = selectedCategory === "All" || act.category === selectedCategory;
        const matchesRegion = selectedRegion === "All" || act.region === selectedRegion;
        const matchesCost = act.cost <= maxBudget;

        return matchesQuery && matchesCategory && matchesRegion && matchesCost;
      })
      .sort((a, b) => {
        if (sortBy === "cost_asc") return a.cost - b.cost;
        if (sortBy === "cost_desc") return b.cost - a.cost;
        if (sortBy === "rating") return b.rating - a.rating;
        return b.reviewsCount - a.reviewsCount; // Default: Popularity
      });
  }, [searchQuery, selectedCategory, selectedRegion, maxBudget, sortBy]);

  // Grouping Logic
  const groupedSections = useMemo(() => {
    if (groupBy === "none") return { "All Results": filteredActivities };

    const groups: Record<string, SearchActivity[]> = {};
    filteredActivities.forEach((act) => {
      const key = groupBy === "category" ? act.category : act.region;
      if (!groups[key]) groups[key] = [];
      groups[key].push(act);
    });
    return groups;
  }, [filteredActivities, groupBy]);

  const toggleAdd = (act: SearchActivity) => {
    const isCurrentlyAdded = addedIds.includes(act.id);
    if (isCurrentlyAdded) {
      removeAddedActivityId(act.id);
      setAddedIds([...persistentAddedActivityIds]);
      setToastMessage(null);
    } else {
      saveAddedActivityId(act.id);
      setAddedIds([...persistentAddedActivityIds]);

      const createdTrip = addActivityToTrip(trip || null, {
        name: act.name,
        cost: act.cost,
        city: act.city,
        country: act.country,
        image: act.image,
      });

      setLatestTrip(createdTrip);
      setToastMessage(`✓ Added "${act.name}" (₹${act.cost.toLocaleString("en-IN")}) to Upcoming Trips in "My Trips"!`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Back Button */}
      <div className="animate-in flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-line pb-4">
        <div>
          {onBack && (
            <button
              onClick={onBack}
              className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              Back
            </button>
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Activity & City Search</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink">Explore Experiences & Destinations</h1>
          <p className="mt-1 text-sm text-ink-soft">Search top global activities, filter by budget, or group by region.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-ink-soft border border-line">
            Showing <strong className="text-ink">{filteredActivities.length}</strong> options
          </span>
        </div>
      </div>

      {/* Screen 8 Controls Bar: Search Input, Group by, Filter, Sort by */}
      <div className="animate-in rounded-3xl border border-line bg-paper p-4 shadow-sm space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search activities, cities, experiences e.g. Taj Mahal, Paris, Kayaking..."
              className="w-full rounded-2xl border border-line bg-cream py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-soft/60 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-soft hover:text-ink"
              >
                ✕
              </button>
            )}
          </div>

          {/* Action Buttons matching Screen 8 wireframe */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Group by Button */}
            <div className="relative">
              <select
                value={groupBy}
                onChange={(e) => setGroupBy(e.target.value as any)}
                className="appearance-none rounded-xl border border-line bg-cream px-3.5 py-2 pr-8 text-xs font-semibold text-ink cursor-pointer hover:bg-cream-deep focus:border-coral focus:outline-none"
              >
                <option value="none">Group by: None</option>
                <option value="category">Group by: Category</option>
                <option value="region">Group by: Region</option>
              </select>
              <svg className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-soft" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
            </div>

            {/* Filter Trigger Button */}
            <button
              onClick={() => setShowFilterModal(!showFilterModal)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                showFilterModal || selectedCategory !== "All" || selectedRegion !== "All" || maxBudget < 20000
                  ? "border-coral bg-coral-soft text-coral"
                  : "border-line bg-cream text-ink hover:bg-cream-deep"
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              Filter
            </button>

            {/* Sort by Button */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none rounded-xl border border-line bg-cream px-3.5 py-2 pr-8 text-xs font-semibold text-ink cursor-pointer hover:bg-cream-deep focus:border-coral focus:outline-none"
              >
                <option value="popularity">Sort by: Popularity</option>
                <option value="cost_asc">Sort by: Cost (Low to High)</option>
                <option value="cost_desc">Sort by: Cost (High to Low)</option>
                <option value="rating">Sort by: Top Rated</option>
              </select>
              <svg className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-soft" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        {/* Filter Drawer / Expandable Panel */}
        {showFilterModal && (
          <div className="animate-in pt-3 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-soft mb-1.5">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-3 py-1.5 text-xs text-ink focus:border-coral focus:outline-none"
              >
                <option value="All">All Categories</option>
                <option value="Sightseeing">Sightseeing</option>
                <option value="Food & Dining">Food & Dining</option>
                <option value="Adventure">Adventure</option>
                <option value="Culture">Culture</option>
                <option value="Nature & Wildlife">Nature & Wildlife</option>
                <option value="Water Sports">Water Sports</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-soft mb-1.5">Region</label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-3 py-1.5 text-xs text-ink focus:border-coral focus:outline-none"
              >
                <option value="All">All Regions</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="India">India</option>
                <option value="Oceania">Oceania</option>
                <option value="Americas">Americas</option>
                <option value="Middle East">Middle East</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-soft mb-1.5">
                Max Budget: <strong className="text-ink">₹{maxBudget.toLocaleString("en-IN")}</strong>
              </label>
              <input
                type="range"
                min={1000}
                max={20000}
                step={1000}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-coral cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* Results Header matching Screen 8 wireframe */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <h2 className="font-display text-2xl font-semibold text-ink">Results</h2>
          <span className="text-xs text-ink-soft">
            {filteredActivities.length === 0 ? "No matching experiences" : `Showing ${filteredActivities.length} available experiences`}
          </span>
        </div>

        {filteredActivities.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line bg-paper p-12 text-center">
            <p className="font-display text-lg font-semibold text-ink">No experiences match your search</p>
            <p className="mt-1 text-sm text-ink-soft">Try adjusting your search query or reset your budget filters.</p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedRegion("All");
                setMaxBudget(20000);
              }}
              variant="outline"
              className="mt-4"
            >
              Reset All Filters
            </Button>
          </div>
        ) : (
          Object.entries(groupedSections).map(([groupTitle, activities]) => (
            <div key={groupTitle} className="space-y-4">
              {groupBy !== "none" && (
                <div className="flex items-center gap-2 pt-2">
                  <span className="h-2 w-2 rounded-full bg-coral"></span>
                  <h3 className="font-display text-xl font-semibold text-ink">{groupTitle}</h3>
                  <span className="text-xs font-semibold text-ink-soft">({activities.length})</span>
                </div>
              )}

              {/* Options & Details Cards Stack matching Screen 8 wireframe */}
              <div className="space-y-4">
                {activities.map((act) => {
                  const isAdded = addedIds.includes(act.id);
                  return (
                    <article
                      key={act.id}
                      className="group animate-in overflow-hidden rounded-3xl border border-line bg-paper p-4 shadow-sm transition-all hover:border-coral/50 hover:shadow-md sm:p-5"
                    >
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-[180px_1fr]">
                        {/* Image */}
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream-deep sm:aspect-auto">
                          <img
                            src={act.image}
                            alt={act.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop&auto=format";
                            }}
                          />
                          <span className="absolute left-2.5 top-2.5 rounded-full bg-paper/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold text-ink shadow-sm border border-line">
                            {act.category}
                          </span>
                        </div>

                        {/* Option & Details Content matching Screen 8 wireframe */}
                        <div className="flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <h3 className="font-display text-xl font-semibold text-ink group-hover:text-coral transition-colors">
                                  {act.name}
                                </h3>
                                <p className="mt-0.5 text-xs text-ink-soft">
                                  📍 {act.city}, {act.country} ({act.region})
                                </p>
                              </div>
                              <div className="text-right">
                                <span className="text-lg font-bold text-ink">₹{act.cost.toLocaleString("en-IN")}</span>
                                <span className="block text-[10px] text-ink-soft">per person</span>
                              </div>
                            </div>

                            <p className="mt-2.5 text-xs leading-relaxed text-ink-soft line-clamp-2">
                              {act.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-3">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-soft">
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                                ★ {act.rating} <span className="text-[10px] text-ink-soft">({act.reviewsCount})</span>
                              </span>
                              <span className="rounded-md bg-cream px-2 py-0.5 font-medium border border-line">
                                ⏱ {act.duration}
                              </span>
                              {act.tags.slice(0, 3).map((t) => (
                                <span key={t} className="rounded-md bg-coral-soft px-2 py-0.5 text-[10px] font-semibold text-coral capitalize">
                                  #{t}
                                </span>
                              ))}
                            </div>

                            <Button
                              onClick={() => toggleAdd(act)}
                              variant={isAdded ? "secondary" : "primary"}
                              className="py-1.5 px-4 text-xs shrink-0"
                            >
                              {isAdded ? "✓ Added to Itinerary" : "+ Add to Itinerary"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Confirmation Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in flex items-center justify-between gap-4 rounded-2xl bg-forest px-5 py-3.5 text-white shadow-2xl border border-white/10 max-w-md">
          <p className="text-xs font-medium">{toastMessage}</p>
          <div className="flex items-center gap-2 shrink-0">
            {onOpenItinerary && (
              <button
                onClick={() => onOpenItinerary(latestTrip || undefined)}
                className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold text-white hover:bg-white hover:text-forest transition-colors"
              >
                View Itinerary →
              </button>
            )}
            <button onClick={() => setToastMessage(null)} className="text-white/60 hover:text-white text-sm font-bold">
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
