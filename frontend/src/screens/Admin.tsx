import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, LineChart, Line, CartesianGrid } from "recharts";

const popularCities = [
  { name: "Paris", trips: 128 },
  { name: "Tokyo", trips: 116 },
  { name: "Lisbon", trips: 94 },
  { name: "Rome", trips: 82 },
  { name: "Bali", trips: 71 },
];

const activityMix = [
  { name: "Sightseeing", value: 38, color: "#f0503c" },
  { name: "Food", value: 27, color: "#f2b544" },
  { name: "Culture", value: 21, color: "#2f5d50" },
  { name: "Adventure", value: 14, color: "#c98a4b" },
];

const growth = [
  { m: "Apr", users: 210 },
  { m: "May", users: 340 },
  { m: "Jun", users: 480 },
  { m: "Jul", users: 610 },
  { m: "Aug", users: 720 },
  { m: "Sep", users: 910 },
];

const stats = [
  { label: "Total trips", value: "1,284", delta: "+12%" },
  { label: "Active users", value: "910", delta: "+18%" },
  { label: "Public shares", value: "436", delta: "+7%" },
  { label: "Avg. stops / trip", value: "3.4", delta: "+0.3" },
];

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm">
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function Admin() {
  return (
    <div className="animate-in space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Insights</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Platform overview</h1>
        <p className="mt-2 text-sm text-ink-soft">How GlobeTrotters are planning and traveling.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-paper p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{s.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink">{s.value}</p>
            <p className="mt-1 text-xs font-semibold text-forest">{s.delta} this month</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="User growth">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={growth} margin={{ left: -18, right: 8, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c4" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "#6b6157", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5d9c4", fontSize: 12 }} />
                <Line type="monotone" dataKey="users" stroke="#f0503c" strokeWidth={3} dot={{ r: 4, fill: "#f0503c" }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
        <Card title="Activity mix">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={activityMix} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {activityMix.map((a) => (
                  <Cell key={a.name} fill={a.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5d9c4", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            {activityMix.map((a) => (
              <span key={a.name} className="flex items-center gap-1.5 text-ink-soft">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: a.color }} />
                {a.name} · {a.value}%
              </span>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Most popular destinations">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={popularCities} margin={{ left: -18, right: 8, top: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c4" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#6b6157", fontSize: 12 }} />
            <Tooltip cursor={{ fill: "#f0e6d2" }} contentStyle={{ borderRadius: 12, border: "1px solid #e5d9c4", fontSize: 12 }} />
            <Bar dataKey="trips" radius={[8, 8, 0, 0]} fill="#2f5d50" barSize={44} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
