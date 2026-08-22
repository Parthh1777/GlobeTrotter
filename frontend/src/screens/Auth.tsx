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

export function Login({ onLogin, onRegister }: { onLogin: () => void; onRegister: () => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const username = String(form.get("username") ?? "").trim();
    const password = String(form.get("password") ?? "");
    setBusy(true);
    try {
      await api.login(username, password);
      onLogin();
    } catch (err) {
      // Backend not running → continue in demo mode so the UI still works.
      if (isNetworkError(err)) {
        onLogin();
      } else {
        setError(err instanceof Error ? err.message : "Could not log in.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <ImagePanel />
      <MobileHero />
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm animate-in">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">Welcome back</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Log in to GlobeTrotter</h1>
          <p className="mt-2 text-sm text-ink-soft">Pick up right where you left off.</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Field label="Username" name="username" placeholder="wanderer@globetrotter.io" defaultValue="ava.travels" />
            <Field label="Password" name="password" type="password" placeholder="••••••••" defaultValue="password" />
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-ink-soft">
                <input type="checkbox" defaultChecked className="accent-coral" /> Remember me
              </label>
              <a href="#" className="font-semibold text-coral hover:underline">Forgot password?</a>
            </div>
            {error && <p className="text-sm text-coral">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-soft">
            <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
          </div>
          <Button variant="outline" className="w-full" onClick={onLogin}>
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.2-4.8 3.2-7.9Z"/><path fill="#34A853" d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.7c-1 .7-2.3 1-3.6 1-2.8 0-5.1-1.9-6-4.4H2.3v2.8A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M6 14.3a6.6 6.6 0 0 1 0-4.2V7.3H2.3a11 11 0 0 0 0 9.8L6 14.3Z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .5 4.1 1.6l3.1-3.1A11 11 0 0 0 2.3 7.3L6 10.1c.9-2.6 3.2-4.7 6-4.7Z"/></svg>
            Continue with Google
          </Button>
          <p className="mt-8 text-center text-sm text-ink-soft">
            New here?{" "}
            <button onClick={onRegister} className="font-semibold text-coral hover:underline">Create an account</button>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Register({ onDone, onLogin }: { onDone: () => void; onLogin: () => void }) {
  const [step] = useState(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const payload = {
      // Django needs a username; derive a stable one from the email.
      username: email ? email.split("@")[0] : "",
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
      if (isNetworkError(err)) {
        onDone();
      } else {
        setError(err instanceof Error ? err.message : "Could not create account.");
      }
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
