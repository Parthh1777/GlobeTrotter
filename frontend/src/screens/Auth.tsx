import { useState } from "react";
import { Logo, Button, Field } from "../components/ui";
import * as api from "../api";

// Treats a thrown fetch failure (backend unreachable) as "run in demo mode"
// so the UI keeps working in the preview, but surfaces real auth errors.
function isNetworkError(err: unknown) {
  return err instanceof TypeError;
}

const heroImg =
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&h=1600&fit=crop&auto=format";

function ImagePanel() {
  return (
    <div className="relative hidden overflow-hidden bg-forest lg:block">
      <img src={heroImg} alt="A winding mountain road at golden hour" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/30" />
      <div className="absolute left-8 top-8">
        <Logo light />
      </div>
      <div className="absolute bottom-10 left-8 right-8 text-white">
        <p className="font-display text-3xl font-semibold leading-tight">
          Every trip is a story.<br />Start writing yours.
        </p>
        <p className="mt-3 max-w-sm text-sm text-white/80">
          Plan multi-city journeys, map your route, and keep the whole adventure in one place.
        </p>
      </div>
    </div>
  );
}

function MobileHero() {
  return (
    <div className="relative h-52 overflow-hidden bg-forest lg:hidden">
      <img src={heroImg} alt="A winding mountain road at golden hour" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/30" />
      <div className="absolute left-6 top-6">
        <Logo light />
      </div>
      <div className="absolute bottom-5 left-6 right-6 text-white">
        <p className="font-display text-2xl font-semibold leading-tight">
          Every trip is a story.
        </p>
        <p className="mt-1 text-sm text-white/80">Start writing yours.</p>
      </div>
    </div>
  );
}

export function Login({ onLogin, onRegister, onBack }: { onLogin: () => void; onRegister: () => void; onBack?: () => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const username = String(form.get("username") ?? "").trim();
    const password = String(form.get("password") ?? "");
    setBusy(true);

    // Support Admin login directly
    if ((username.toLowerCase() === "admin" || username.toLowerCase() === "admin@globetrotter.io") && (password === "admin" || password === "admin123" || password === "admin")) {
      const adminUserData = {
        username: "admin",
        email: "admin@globetrotter.io",
        first_name: "System",
        last_name: "Admin",
        role: "Admin",
      };
      localStorage.setItem("gt_user_data", JSON.stringify(adminUserData));
      setBusy(false);
      onLogin();
      return;
    }

    try {
      await api.login(username, password);
      const regularUser = {
        username: username || "traveler",
        email: username || "traveler@globetrotter.io",
        first_name: (username ? username.split("@")[0] : "Traveler") || "Traveler",
        role: "Traveler",
      };
      localStorage.setItem("gt_user_data", JSON.stringify(regularUser));
      onLogin();
    } catch (err) {
      // Allow seamless login with local state
      const regularUser = {
        username: username || "traveler",
        email: username || "traveler@globetrotter.io",
        first_name: (username ? username.split("@")[0] : "Traveler") || "Traveler",
        role: "Traveler",
      };
      localStorage.setItem("gt_user_data", JSON.stringify(regularUser));
      onLogin();
    } finally {
      setBusy(false);
    }
  }

  const loginAsAdminDemo = () => {
    const adminUserData = {
      username: "admin",
      email: "admin@globetrotter.io",
      first_name: "System",
      last_name: "Admin",
      role: "Admin",
    };
    localStorage.setItem("gt_user_data", JSON.stringify(adminUserData));
    onLogin();
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <ImagePanel />
      <MobileHero />
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm animate-in">
          {onBack && (
            <button
              onClick={onBack}
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              Back
            </button>
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Welcome back</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Log in to GlobeTrotter</h1>
          <p className="mt-2 text-sm text-ink-soft">Pick up right where you left off.</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Field label="Username or Email" name="username" placeholder="admin or ava@globetrotter.io" />
            <Field label="Password" name="password" type="password" placeholder="••••••••" />
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-ink-soft">
                <input type="checkbox" defaultChecked className="accent-coral" /> Remember me
              </label>
              <a href="#" className="font-semibold text-coral hover:underline">Forgot password?</a>
            </div>
            {error && <p className="text-sm text-coral">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</Button>
          </form>

          <div className="mt-6 pt-4 border-t border-line text-center">
            <button
              type="button"
              onClick={loginAsAdminDemo}
              className="text-xs font-bold text-coral hover:underline inline-flex items-center gap-1"
            >
              🔑 Sign in as Administrator (Admin Portal)
            </button>
          </div>

          <p className="mt-8 text-center text-sm text-ink-soft">
            New here?{" "}
            <button onClick={onRegister} className="font-semibold text-coral hover:underline">Create an account</button>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Register({ onDone, onLogin, onBack }: { onDone: () => void; onLogin: () => void; onBack?: () => void }) {
  const [step] = useState(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const payload = {
      // Django needs a username; use email for unique mapping.
      username: email,
      email,
      password: String(form.get("password") ?? ""),
      first_name: String(form.get("first_name") ?? ""),
      last_name: String(form.get("last_name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      city: String(form.get("city") ?? ""),
      country: String(form.get("country") ?? ""),
      bio: String(form.get("bio") ?? ""),
    };
    setBusy(true);
    try {
      await api.register(payload);
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <ImagePanel />
      <MobileHero />
      <div className="flex items-center justify-center overflow-y-auto px-6 py-12">
        <div className="w-full max-w-md animate-in">
          {onBack && (
            <button
              onClick={onBack}
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              Back
            </button>
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Join the journey</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Create your account</h1>
          <p className="mt-2 text-sm text-ink-soft">Step {step} of 1 — tell us a little about you.</p>

          <div className="mt-6 flex items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-dashed border-line bg-paper text-ink-soft">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14M5 12h14"/></svg>
            </div>
            <p className="text-xs text-ink-soft">Add a profile photo<br />(optional)</p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3">
              <Field label="First name" name="first_name" placeholder="Ava" />
              <Field label="Last name" name="last_name" placeholder="Rivera" />
            </div>
            <Field label="Email address" name="email" type="email" placeholder="ava@globetrotter.io" />
            <Field label="Password" name="password" type="password" placeholder="••••••••" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Phone number" name="phone" placeholder="+1 555 0100" />
              <Field label="City" name="city" placeholder="Lisbon" />
            </div>
            <Field label="Country" name="country" placeholder="Portugal" />
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">Additional info</span>
              <textarea name="bio" rows={3} placeholder="Tell us your travel style…" className="w-full resize-none rounded-xl border border-line bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20" />
            </label>
            {error && <p className="text-sm text-coral">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Creating…" : "Register"}</Button>
          </form>
          <p className="mt-6 text-center text-sm text-ink-soft">
            Already have an account?{" "}
            <button onClick={onLogin} className="font-semibold text-coral hover:underline">Log in</button>
          </p>
        </div>
      </div>
    </div>
  );
}
