import type { ReactNode } from "react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-coral text-white">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s-7-5.7-7-11a7 7 0 0 1 14 0c0 5.3-7 11-7 11Z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
      </span>
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Globe<span className="text-coral">Trotter</span>
      </span>
    </div>
  );
}

type BtnProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({ children, onClick, variant = "primary", className = "", type = "button", disabled = false }: BtnProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-50";
  const styles = {
    primary: "bg-coral text-white hover:bg-coral-dark hover:-translate-y-0.5 shadow-sm hover:shadow-md",
    ghost: "text-ink-soft hover:text-ink hover:bg-cream-deep",
    outline: "border border-line bg-paper text-ink hover:border-coral hover:text-coral",
  }[variant];
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

export function Chip({ children, active = false, onClick }: { children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
        active ? "border-coral bg-coral text-white" : "border-line bg-paper text-ink-soft hover:border-coral hover:text-coral"
      }`}
    >
      {children}
    </button>
  );
}

export function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">{label}</span>
      <input
        {...props}
        className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
      />
    </label>
  );
}

export function CostDots({ level }: { level: number }) {
  return (
    <span className="inline-flex gap-0.5" title={`Cost index ${level}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`h-1.5 w-1.5 rounded-full ${i <= level ? "bg-coral" : "bg-line"}`} />
      ))}
    </span>
  );
}

// Horizontal dotted route with pins, Polarsteps-style
export function RoutePins({ stops, className = "" }: { stops: string[]; className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 text-xs font-semibold text-ink-soft ${className}`}>
      {stops.map((s, i) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            {s}
          </span>
          {i < stops.length - 1 && (
            <span className="mx-0.5 flex gap-[3px]" aria-hidden>
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-[3px] w-[3px] rounded-full bg-ink-soft/50" />
              ))}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
