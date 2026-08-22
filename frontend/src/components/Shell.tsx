import type { ReactNode } from "react";
import { Logo } from "./ui";

export type Route = "dashboard" | "create" | "itinerary" | "calendar" | "admin";

const NAV: { key: Route; label: string }[] = [
  { key: "dashboard", label: "Explore" },
  { key: "create", label: "Plan a trip" },
  { key: "itinerary", label: "Itinerary" },
  { key: "calendar", label: "Calendar" },
  { key: "admin", label: "Insights" },
];

export function Shell({
  route,
  onNavigate,
  onLogout,
  children,
}: {
  route: Route;
  onNavigate: (r: Route) => void;
  onLogout: () => void;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 border-b border-line bg-cream/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <button onClick={() => onNavigate("dashboard")}>
            <Logo />
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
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
              onClick={onLogout}
              className="hidden text-sm font-semibold text-ink-soft hover:text-coral sm:block"
            >
              Log out
            </button>
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&auto=format"
              alt="Ava Rivera"
              className="h-9 w-9 rounded-full border-2 border-paper object-cover shadow-sm"
            />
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
    </div>
  );
}
