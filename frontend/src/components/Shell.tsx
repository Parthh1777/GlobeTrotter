import { useState, type ReactNode } from "react";
import { Logo } from "./ui";
import { trips } from "../data";

function ProfileModal({ onClose, onLogout }: { onClose: () => void, onLogout: () => void }) {
  const [editing, setEditing] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  
  const [name, setName] = useState("Ava Rivera");
  const [email, setEmail] = useState("ava@example.com");
  const [phone, setPhone] = useState("+1 555-123-4567");
  const [country, setCountry] = useState("United States");
  const [city, setCity] = useState("New York");

  const preplanned = trips.filter(t => t.status === "upcoming");
  const previous = trips.filter(t => t.status === "past");

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end bg-ink/40 p-4 sm:p-6 backdrop-blur-sm" onClick={onClose}>
      <div className="animate-in w-full max-w-sm rounded-3xl border border-line bg-paper p-6 shadow-2xl overflow-y-auto max-h-[90vh]" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl font-semibold text-ink">Profile</h2>
          <button onClick={onClose} className="p-2 text-ink-soft hover:text-ink hover:bg-cream-deep rounded-full">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        
        <div className="flex flex-col items-center mb-6">
          <div className="h-20 w-20 rounded-full bg-cream-deep border-2 border-line flex items-center justify-center text-2xl font-bold text-ink-soft mb-3">
            {name.charAt(0) || "?"}
          </div>
          {editing ? (
            <form className="w-full space-y-3" onSubmit={(e) => { e.preventDefault(); setEditing(false); }}>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-cream" placeholder="Name" />
              <input value={email} onChange={e => setEmail(e.target.value)} className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-cream" placeholder="Email" />
              {showDetails && (
                <>
                  <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-cream" placeholder="Phone number" />
                  <input value={country} onChange={e => setCountry(e.target.value)} className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-cream" placeholder="Country" />
                  <input value={city} onChange={e => setCity(e.target.value)} className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-cream" placeholder="City" />
                </>
              )}
              <button type="submit" className="w-full bg-coral text-white py-2 rounded-full font-semibold text-sm hover:bg-coral-dark transition-colors">Save Details</button>
            </form>
          ) : (
            <>
              <h3 className="text-lg font-semibold text-ink">{name}</h3>
              <p className="text-sm text-ink-soft">{email}</p>
              {showDetails && (
                <div className="mt-3 w-full bg-cream rounded-xl p-3 text-sm text-ink space-y-1.5 border border-line/50">
                  <p className="flex justify-between"><span className="text-ink-soft font-semibold">Phone</span> <span>{phone}</span></p>
                  <p className="flex justify-between"><span className="text-ink-soft font-semibold">Location</span> <span>{city}, {country}</span></p>
                </div>
              )}
              <div className="flex gap-4 mt-3">
                <button onClick={() => setEditing(true)} className="text-xs font-semibold text-coral hover:underline">Edit Profile</button>
                <button onClick={() => setShowDetails(!showDetails)} className="text-xs font-semibold text-ink-soft hover:underline">
                  {showDetails ? "Hide details" : "Show all details"}
                </button>
              </div>
            </>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-ink-soft mb-3">Preplanned Trips</h4>
            <div className="space-y-2">
              {preplanned.map(t => (
                <div key={t.id} className="flex items-center gap-3 p-2 rounded-xl bg-cream border border-line/50">
                  <div className="w-10 h-10 rounded-lg bg-cream-deep overflow-hidden shrink-0">
                    <img src={t.cover} className="w-full h-full object-cover" alt={t.title} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{t.title}</p>
                    <p className="text-xs text-ink-soft truncate">{t.dateRange}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-ink-soft mb-3">Previous Trips</h4>
            <div className="space-y-2">
              {previous.map(t => (
                <div key={t.id} className="flex items-center gap-3 p-2 rounded-xl bg-cream border border-line/50">
                  <div className="w-10 h-10 rounded-lg bg-cream-deep overflow-hidden shrink-0">
                    <img src={t.cover} className="w-full h-full object-cover" alt={t.title} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{t.title}</p>
                    <p className="text-xs text-ink-soft truncate">{t.dateRange}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button onClick={onLogout} className="mt-8 w-full py-2.5 rounded-full border border-line text-sm font-semibold text-ink-soft hover:bg-cream-deep hover:text-coral transition-colors">
          Log out
        </button>
      </div>
    </div>
  )
}

export type Route = "dashboard" | "trips" | "create" | "itinerary" | "calendar" | "admin" | "profile" | "search";

const NAV: { key: Route; label: string }[] = [
  { key: "dashboard", label: "Explore" },
  { key: "trips", label: "My Trips" },
  { key: "create", label: "Plan a trip" },
  { key: "itinerary", label: "Itinerary" },
  { key: "search", label: "Search" },
  { key: "calendar", label: "Calendar" },
  { key: "admin", label: "Insights" },
  { key: "profile", label: "Profile" },
];

export function Shell({
  route,
  onNavigate,
  onLogout,
  onGoToLanding,
  children,
}: {
  route: Route;
  onNavigate: (r: Route) => void;
  onLogout: () => void;
  onGoToLanding?: () => void;
  children: ReactNode;
}) {
  const [profileOpen, setProfileOpen] = useState(false);

  const currentUserIsAdmin = (() => {
    try {
      const u = localStorage.getItem("gt_user_data");
      if (u) {
        const parsed = JSON.parse(u);
        return parsed?.role === "Admin" || parsed?.username === "admin" || parsed?.is_staff === true;
      }
    } catch {
      /* ignore */
    }
    return false;
  })();

  const visibleNav = NAV.filter((n) => {
    if (n.key === "admin") return currentUserIsAdmin;
    return true;
  });

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 border-b border-line bg-cream/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <button onClick={() => {
            if (onGoToLanding) onGoToLanding();
            else onNavigate("dashboard");
          }}>
            <Logo />
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {visibleNav.map((n) => (
              <button
                key={n.key}
                onClick={() => onNavigate(n.key)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  route === n.key ? "bg-coral-soft text-coral" : "text-ink-soft hover:text-ink"
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate("profile")}
              className={`h-9 w-9 rounded-full border flex items-center justify-center font-bold shadow-sm transition-colors ${
                route === "profile" ? "border-coral bg-coral text-white" : "border-line bg-coral-soft text-coral hover:bg-coral hover:text-white"
              }`}
              title="User Profile (Screen 7)"
            >
              {(() => {
                const u = localStorage.getItem("gt_user_data");
                if (u) {
                  try {
                    const parsed = JSON.parse(u);
                    const letter = parsed?.first_name?.[0] || parsed?.email?.[0] || parsed?.username?.[0];
                    if (letter) return letter.toUpperCase();
                  } catch {
                    /* fallback */
                  }
                }
                return "A";
              })()}
            </button>
          </div>
        </div>
        <nav className="flex items-center gap-1 overflow-x-auto border-t border-line px-5 py-2 md:hidden">
          {NAV.map((n) => (
            <button
              key={n.key}
              onClick={() => onNavigate(n.key)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                route === n.key ? "bg-coral-soft text-coral" : "text-ink-soft"
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>
      
      {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)} onLogout={onLogout} />}
    </div>
  );
}
