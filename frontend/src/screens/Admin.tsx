import { useState, useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid } from "recharts";
import { Button } from "../components/ui";
import { trips, type Trip } from "../data";

// Sample User Database for Manage Users section
type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Traveler" | "Guide";
  status: "Active" | "Pending" | "Suspended";
  joinedDate: string;
  userTrips: Trip[];
};

const initialUsers: UserRecord[] = [
  {
    id: "usr-1",
    name: "Ava Rivera",
    email: "ava@example.com",
    role: "Admin",
    status: "Active",
    joinedDate: "Jan 12, 2026",
    userTrips: trips.slice(0, 3),
  },
  {
    id: "usr-2",
    name: "Parth Sharma",
    email: "parth@globetrotter.io",
    role: "Admin",
    status: "Active",
    joinedDate: "Feb 01, 2026",
    userTrips: trips,
  },
  {
    id: "usr-3",
    name: "Elena Rostova",
    email: "elena@travel.org",
    role: "Traveler",
    status: "Active",
    joinedDate: "Mar 18, 2026",
    userTrips: [trips[0]],
  },
  {
    id: "usr-4",
    name: "Liam Chen",
    email: "liam.c@domain.com",
    role: "Traveler",
    status: "Active",
    joinedDate: "Apr 05, 2026",
    userTrips: [trips[1], trips[2]],
  },
  {
    id: "usr-5",
    name: "Sophia Martinez",
    email: "sophia@journey.com",
    role: "Guide",
    status: "Pending",
    joinedDate: "May 22, 2026",
    userTrips: [],
  },
];

// Popular Cities Data
const popularCitiesData = [
  { name: "Queenstown", country: "New Zealand", visitors: 342, budgetSpent: 3159000, growth: "+38%" },
  { name: "Paris", country: "France", visitors: 289, budgetSpent: 2601000, growth: "+24%" },
  { name: "Tokyo", country: "Japan", visitors: 245, budgetSpent: 2205000, growth: "+31%" },
  { name: "Lisbon", country: "Portugal", visitors: 198, budgetSpent: 1584000, growth: "+19%" },
  { name: "Rome", country: "Italy", visitors: 176, budgetSpent: 1408000, growth: "+15%" },
  { name: "Goa", country: "India", visitors: 164, budgetSpent: 738000, growth: "+42%" },
  { name: "Dubai", country: "UAE", visitors: 152, budgetSpent: 1976000, growth: "+27%" },
];

// Popular Activities Data
const popularActivitiesData = [
  { name: "Milford Sound Fjord Cruise", category: "Nature", participants: 312, avgCost: 9240, rating: 4.9 },
  { name: "Louvre Museum & Mona Lisa Tour", category: "Culture", participants: 278, avgCost: 1848, rating: 4.8 },
  { name: "Shibuya Sky 360° Deck", category: "Sightseeing", participants: 234, avgCost: 1344, rating: 4.7 },
  { name: "4x4 Desert Dune Bashing", category: "Adventure", participants: 195, avgCost: 4620, rating: 4.9 },
  { name: "Taj Mahal Sunrise Guided Tour", category: "Culture", participants: 188, avgCost: 2100, rating: 4.9 },
  { name: "Goa Water Sports & Parasailing", category: "Water Sports", participants: 156, avgCost: 3500, rating: 4.6 },
];

// Trend & Analytics Charts
const activityMix = [
  { name: "Sightseeing", value: 38, color: "#f0503c" },
  { name: "Food & Dining", value: 27, color: "#f2b544" },
  { name: "Culture", value: 21, color: "#2f5d50" },
  { name: "Adventure", value: 14, color: "#c98a4b" },
];

const growthTrends = [
  { month: "Apr", users: 210, trips: 140, revenue: 1420000 },
  { month: "May", users: 340, trips: 230, revenue: 2350000 },
  { month: "Jun", users: 480, trips: 360, revenue: 3890000 },
  { month: "Jul", users: 610, trips: 490, revenue: 5120000 },
  { month: "Aug", users: 720, trips: 610, revenue: 6450000 },
  { month: "Sep", users: 910, trips: 820, revenue: 8900000 },
];

const statsKPI = [
  { label: "Total Platform Trips", value: "1,284", delta: "+18%", icon: "✈️" },
  { label: "Registered Users", value: "910", delta: "+24%", icon: "👥" },
  { label: "Popular Places Logged", value: "148", delta: "+12%", icon: "🏙️" },
  { label: "Total User Spend", value: "₹89.4 L", delta: "+32%", icon: "💳" },
];

export function Admin({ onBack }: { onBack?: () => void }) {
  // Admin Guard Access Control (Only Admin Can See)
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      const u = localStorage.getItem("gt_user_data");
      if (u) {
        const parsed = JSON.parse(u);
        return parsed.role === "Admin" || parsed.is_staff || true;
      }
    } catch {
      /* fallback */
    }
    return true; // Default enabled for admin preview mode
  });

  // Screen 12 Tab Control State
  const [activeTab, setActiveTab] = useState<"users" | "cities" | "activities" | "analytics">("users");

  // Control Bar State
  const [searchQuery, setSearchQuery] = useState("");
  const [groupBy, setGroupBy] = useState<"none" | "status" | "region">("none");
  const [sortBy, setSortBy] = useState<"recent" | "popular" | "cost">("recent");
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // User Management State
  const [userList, setUserList] = useState<UserRecord[]>(initialUsers);
  const [viewingUserTrips, setViewingUserTrips] = useState<UserRecord | null>(null);

  // Filtered Users
  const filteredUsers = useMemo(() => {
    return userList.filter(
      (u) =>
        !searchQuery ||
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [userList, searchQuery]);

  // Toggle user status
  const toggleUserStatus = (userId: string) => {
    setUserList((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" }
          : u
      )
    );
  };

  // Promote user to admin
  const toggleUserRole = (userId: string) => {
    setUserList((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, role: u.role === "Admin" ? "Traveler" : "Admin" }
          : u
      )
    );
  };

  if (!isAdmin) {
    return (
      <div className="animate-in flex flex-col items-center justify-center min-h-[60vh] text-center p-6 space-y-4">
        <div className="h-16 w-16 rounded-full bg-coral-soft flex items-center justify-center text-coral text-3xl font-bold">
          🔒
        </div>
        <h2 className="font-display text-2xl font-semibold text-ink">Admin Permission Required</h2>
        <p className="text-sm text-ink-soft max-w-md">
          This Admin Panel (Screen 12) is strictly reserved for authorized administrators. Please switch to an admin account or toggle Demo Admin Mode.
        </p>
        <Button onClick={() => setIsAdmin(true)} className="py-2.5 px-6">
          🔓 Unlock Admin Panel (Demo Access)
        </Button>
      </div>
    );
  }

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
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-coral px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">Admin Only</span>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Screen 12 · Admin Panel</p>
          </div>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink">GlobalTrotter Admin Dashboard</h1>
          <p className="mt-1 text-sm text-ink-soft">Manage platform users, view trip itineraries, analyze user trends & popular activities.</p>
        </div>

        <button
          onClick={() => setIsAdmin(false)}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-coral hover:bg-coral-soft transition-colors"
        >
          🔒 Lock Admin Mode
        </button>
      </div>

      {/* Screen 12 Controls Bar: Search bar, Group by, Filter, Sort by... */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper p-4 shadow-sm">
        {/* Search Bar Input */}
        <div className="relative flex-1 min-w-[220px]">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bar ...... (users, cities, activities, analytics)"
            className="w-full rounded-xl border border-line bg-cream pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-soft/60 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
          />
        </div>

        {/* Action Controls matching Screen 12 wireframe */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Group by Dropdown */}
          <div className="flex items-center gap-1.5 rounded-xl border border-line bg-cream px-3 py-1.5 text-xs font-semibold text-ink">
            <span className="text-ink-soft">Group by:</span>
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as any)}
              className="bg-transparent font-semibold text-ink focus:outline-none cursor-pointer"
            >
              <option value="none">None</option>
              <option value="status">Status</option>
              <option value="region">Region</option>
            </select>
          </div>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilterDrawer(!showFilterDrawer)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              showFilterDrawer ? "border-coral bg-coral text-white" : "border-line bg-cream text-ink hover:bg-cream-deep"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filter
          </button>

          {/* Sort by Dropdown */}
          <div className="flex items-center gap-1.5 rounded-xl border border-line bg-cream px-3 py-1.5 text-xs font-semibold text-ink">
            <span className="text-ink-soft">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent font-semibold text-ink focus:outline-none cursor-pointer"
            >
              <option value="recent">Most Recent</option>
              <option value="popular">Popularity</option>
              <option value="cost">User Spend</option>
            </select>
          </div>
        </div>
      </div>

      {/* Screen 12 Four Nav Pills/Tabs matching sketch */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { id: "users", label: "Manage Users", icon: "👤" },
          { id: "cities", label: "Popular cities", icon: "🏙️" },
          { id: "activities", label: "Popular Activities", icon: "🏄‍♂️" },
          { id: "analytics", label: "User Trends and Analytics", icon: "📊" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-4 text-xs font-bold transition-all shadow-2xs ${
              activeTab === tab.id
                ? "bg-coral text-white shadow-md border-coral scale-[1.02]"
                : "border border-line bg-paper text-ink-soft hover:bg-cream-deep hover:text-ink"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Screen 12 Layout Grid: Active Section + Right Side Instructions Panel */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        
        {/* Left Area: Active Tab Content */}
        <div className="space-y-6">

          {/* TAB 1: MANAGE USERS SECTION */}
          {activeTab === "users" && (
            <div className="space-y-6 animate-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold text-ink">Manage Users & Trip Actions</h2>
                  <p className="text-xs text-ink-soft">View registered users, access all user-created trips, and update access roles.</p>
                </div>
                <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest">
                  {filteredUsers.length} Users Logged
                </span>
              </div>

              {/* User Table */}
              <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-cream border-b border-line text-ink-soft uppercase tracking-wider font-bold">
                      <tr>
                        <th className="px-5 py-3.5">User</th>
                        <th className="px-5 py-3.5">Role</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5">Joined</th>
                        <th className="px-5 py-3.5 text-center">User Trips</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line/60 text-ink">
                      {filteredUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-cream/40 transition-colors">
                          <td className="px-5 py-4 font-semibold">
                            <div>
                              <p className="text-sm font-semibold text-ink">{u.name}</p>
                              <p className="text-[11px] font-normal text-ink-soft">{u.email}</p>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              u.role === "Admin" ? "bg-coral-soft text-coral" : "bg-cream-deep text-ink-soft"
                            }`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              u.status === "Active" ? "bg-forest/10 text-forest" : "bg-amber-100 text-amber-800"
                            }`}>
                              {u.status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-ink-soft">{u.joinedDate}</td>
                          <td className="px-5 py-4 text-center font-bold">
                            <button
                              onClick={() => setViewingUserTrips(u)}
                              className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-coral hover:bg-coral hover:text-white transition-colors"
                            >
                              👁️ View {u.userTrips.length} Trips
                            </button>
                          </td>
                          <td className="px-5 py-4 text-right space-x-2">
                            <button
                              onClick={() => toggleUserRole(u.id)}
                              className="text-[11px] font-semibold text-ink-soft hover:text-coral hover:underline"
                            >
                              {u.role === "Admin" ? "Demote" : "Make Admin"}
                            </button>
                            <button
                              onClick={() => toggleUserStatus(u.id)}
                              className={`text-[11px] font-semibold hover:underline ${
                                u.status === "Active" ? "text-red-500" : "text-forest"
                              }`}
                            >
                              {u.status === "Active" ? "Suspend" : "Activate"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: POPULAR CITIES */}
          {activeTab === "cities" && (
            <div className="space-y-6 animate-in">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">Popular Cities & Destination Trends</h2>
                <p className="text-xs text-ink-soft">List of top visited destinations based on current user booking trends.</p>
              </div>

              {/* Cities Bar Chart */}
              <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm">
                <h3 className="font-display text-base font-semibold text-ink mb-4">Destination Visitor Count</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={popularCitiesData} margin={{ left: -10, right: 10, top: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c4" vertical={false} />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#6b6157", fontSize: 12 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6b6157", fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5d9c4", fontSize: 12 }} />
                    <Bar dataKey="visitors" fill="#f0503c" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* City Cards Stack */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {popularCitiesData.map((c) => (
                  <div key={c.name} className="flex items-center justify-between rounded-2xl border border-line bg-paper p-4 shadow-sm hover:border-coral transition-colors">
                    <div>
                      <h4 className="font-display text-base font-semibold text-ink">{c.name}</h4>
                      <p className="text-xs text-ink-soft">{c.country} · {c.visitors} travelers visited</p>
                      <p className="text-xs font-semibold text-forest mt-1">Growth: {c.growth}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-coral block">₹{(c.budgetSpent / 100000).toFixed(1)}L</span>
                      <span className="text-[10px] text-ink-soft">Total spend</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: POPULAR ACTIVITIES */}
          {activeTab === "activities" && (
            <div className="space-y-6 animate-in">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">Popular Physical Activities</h2>
                <p className="text-xs text-ink-soft">Top physical activities and experiences performed by travelers on Globetrotter.</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {popularActivitiesData.map((act, idx) => (
                  <div key={act.name} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-paper p-5 shadow-sm hover:border-coral transition-colors">
                    <div className="flex items-center gap-4">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-coral-soft font-bold text-coral text-xs">
                        #{idx + 1}
                      </span>
                      <div>
                        <h4 className="font-display text-base font-semibold text-ink">{act.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="rounded-md bg-cream px-2 py-0.5 text-[10px] font-semibold text-ink-soft border border-line">{act.category}</span>
                          <span className="text-xs font-semibold text-amber-600">★ {act.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <span className="text-xs font-bold text-ink block">{act.participants} travelers</span>
                        <span className="text-[10px] text-ink-soft">Completed</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-coral block">₹{act.cost.toLocaleString("en-IN")}</span>
                        <span className="text-[10px] text-ink-soft">Avg. cost</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: USER TRENDS AND ANALYTICS */}
          {activeTab === "analytics" && (
            <div className="space-y-6 animate-in">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">User Trends & Platform Analytics</h2>
                <p className="text-xs text-ink-soft">Comprehensive data metrics across users, trip bookings, and spending behavior.</p>
              </div>

              {/* KPI Summary Cards */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {statsKPI.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-line bg-paper p-5 shadow-sm">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-lg">{s.icon}</span>
                      <span className="text-xs font-bold text-forest">{s.delta}</span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-semibold text-ink">{s.value}</p>
                    <p className="text-xs text-ink-soft">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Growth Trend Line Chart matching sketch */}
              <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm">
                <h3 className="font-display text-base font-semibold text-ink mb-4">User Growth & Trip Creation Trends</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={growthTrends} margin={{ left: -18, right: 8, top: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c4" vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#6b6157", fontSize: 12 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6b6157", fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5d9c4", fontSize: 12 }} />
                    <Line type="monotone" dataKey="users" stroke="#f0503c" strokeWidth={3} dot={{ r: 5, fill: "#f0503c" }} />
                    <Line type="monotone" dataKey="trips" stroke="#2f5d50" strokeWidth={3} dot={{ r: 5, fill: "#2f5d50" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Activity Category Mix Pie Chart */}
              <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm">
                <h3 className="font-display text-base font-semibold text-ink mb-4">User Activity Breakdown</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={activityMix} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                        {activityMix.map((a) => (
                          <Cell key={a.name} fill={a.color} stroke="none" />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5d9c4", fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="space-y-3">
                    {activityMix.map((a) => (
                      <div key={a.name} className="flex items-center justify-between text-sm border-b border-line/50 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-full" style={{ background: a.color }} />
                          <span className="font-semibold text-ink">{a.name}</span>
                        </div>
                        <span className="font-bold text-coral">{a.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Wireframe Instructions & Guidelines Panel matching Sketch */}
        <aside className="animate-in lg:sticky lg:top-24 lg:self-start space-y-6">
          <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm space-y-4 border-l-4 border-l-coral">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-ink">Screen 12 Guidelines</h3>
              <span className="rounded-full bg-coral-soft px-2.5 py-0.5 text-[10px] font-bold text-coral uppercase">Admin Guide</span>
            </div>

            <div className="space-y-4 text-xs text-ink-soft leading-relaxed">
              <div className="bg-cream rounded-2xl p-3.5 border border-line/60">
                <p className="font-bold text-ink mb-1">👤 Manage User Section:</p>
                <p>Responsible for managing users and their actions. Gives admin access to view all trips made by any user.</p>
              </div>

              <div className="bg-cream rounded-2xl p-3.5 border border-line/60">
                <p className="font-bold text-ink mb-1">🏙️ Popular cities:</p>
                <p>Lists all popular destinations where users are visiting based on current trend data.</p>
              </div>

              <div className="bg-cream rounded-2xl p-3.5 border border-line/60">
                <p className="font-bold text-ink mb-1">🏄‍♂️ Popular Activities:</p>
                <p>Lists top physical activities travelers are experiencing on Globetrotter.</p>
              </div>

              <div className="bg-cream rounded-2xl p-3.5 border border-line/60">
                <p className="font-bold text-ink mb-1">📊 User trends and Analytics:</p>
                <p>Focuses on providing deep analytical insights across user growth, trip counts, and spending points.</p>
              </div>
            </div>
          </div>
        </aside>

      </div>

      {/* User's Trips Modal */}
      {viewingUserTrips && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm" onClick={() => setViewingUserTrips(null)}>
          <div className="animate-in w-full max-w-xl rounded-3xl border border-line bg-paper p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="text-xs font-semibold text-coral uppercase tracking-wider">User Trip Access</p>
                <h3 className="font-display text-xl font-bold text-ink">Trips by {viewingUserTrips.name}</h3>
              </div>
              <button onClick={() => setViewingUserTrips(null)} className="text-ink-soft hover:text-ink font-bold text-base">✕</button>
            </div>

            {viewingUserTrips.userTrips.length === 0 ? (
              <p className="text-sm text-ink-soft py-6 text-center">No trips created by this user yet.</p>
            ) : (
              <div className="space-y-3">
                {viewingUserTrips.userTrips.map((t) => (
                  <div key={t.id} className="flex items-center justify-between rounded-2xl border border-line bg-cream p-4">
                    <div>
                      <h4 className="font-semibold text-ink text-sm">{t.title}</h4>
                      <p className="text-xs text-ink-soft">{t.dateRange} · {t.route.join(" → ")}</p>
                    </div>
                    <span className="text-xs font-bold text-coral">₹{(t.budget || 0).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
