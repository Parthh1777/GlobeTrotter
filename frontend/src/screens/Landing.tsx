import { useEffect, useRef, useState } from "react";
import { Logo, Button } from "../components/ui";

const img = (id: string, w = 900, h = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

const HERO = img("1608853980390-442acdd99529", 2000, 1400);
const ROAD = img("1674708202031-7b0c69ed5671", 700, 900);
const PEAK = img("1585308057198-67070eb477d2", 900, 700);
const FINAL = img("1604511482975-49278f591bf4", 2000, 1200);
const GALLERY = [
  img("1703233491746-ebfaa40c76ec", 500, 500),
  img("1774724773637-294acc617d53", 500, 500),
  img("1763184176470-2115508594d3", 500, 500),
  img("1544486383-5a7dd6a60932", 500, 500),
];

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

const STAGES = [
  {
    tab: "Plan",
    kicker: "Itinerary builder",
    title: "Plan your\nnext adventure",
    body: "Stitch cities into one route, count the nights, and watch your whole journey take shape on the map.",
    dark: false,
  },
  {
    tab: "Track",
    kicker: "Trip tracker",
    title: "Capture your\nroute automatically",
    body: "As you move, GlobeTrotter draws the dotted line behind you — every stop pinned, every mile remembered.",
    dark: true,
  },
  {
    tab: "Relive",
    kicker: "Travel book",
    title: "Relive the\nwhole story",
    body: "Photos, notes, and places fall into a beautiful timeline you can flip through long after you're home.",
    dark: false,
  },
];

/* ---------- Phone mockup screens ---------- */

function StatusBar({ light = false }: { light?: boolean }) {
  const c = light ? "text-white" : "text-ink";
  return (
    <div className={`flex items-center justify-between px-6 pt-3 text-[11px] font-semibold ${c}`}>
      <span>10:14</span>
      <span className="flex items-center gap-1">
        <span className="inline-block h-2.5 w-2.5 rounded-[3px] border border-current" />
        <span className="inline-block h-2 w-3 rounded-[2px] border border-current" />
      </span>
    </div>
  );
}

function MapCanvas({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(120% 90% at 30% 10%, #34584b 0%, #22403a 45%, #14262374 100%), #16302a",
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle at 60% 40%, transparent 0 16px, rgba(255,255,255,.06) 16px 17px)",
        }}
      />
      {children}
    </div>
  );
}

function Pin({ x, y, n, active = false }: { x: number; y: number; n: number; active?: boolean }) {
  return (
    <div
      className={`absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[10px] font-bold shadow-md ring-2 ring-white/80 ${
        active ? "bg-coral text-white" : "bg-white text-ink"
      }`}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {n}
    </div>
  );
}

function RouteSvg() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <path
        d="M18 30 Q 35 20 46 40 T 70 52 Q 82 60 78 78"
        fill="none"
        stroke="white"
        strokeWidth="0.9"
        strokeDasharray="0.2 3"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

// PLAN — map header + itinerary list
function PlanScreen() {
  const stops = [
    { name: "Mexico City", meta: "Fri 29 Jan – Sat 30 Jan", nights: 1, img: GALLERY[0] },
    { name: "Oaxaca", meta: "Sat 30 Jan – Mon 1 Feb", nights: 2, img: GALLERY[1] },
    { name: "San Cristóbal", meta: "1 night", nights: 1, img: GALLERY[2], pending: true },
  ];
  return (
    <div className="flex h-full flex-col bg-paper">
      <MapCanvas className="relative h-[46%] shrink-0">
        <StatusBar light />
        <div className="mt-2 text-center text-white">
          <p className="text-[10px] opacity-80">Ava Rivera</p>
          <p className="text-sm font-bold">Mexico &amp; Guatemala</p>
        </div>
        <RouteSvg />
        <Pin x={18} y={30} n={1} />
        <Pin x={46} y={40} n={2} />
        <Pin x={70} y={52} n={4} active />
        <Pin x={78} y={78} n={7} />
      </MapCanvas>
      <div className="flex-1 space-y-3 overflow-hidden rounded-t-3xl bg-paper px-4 pt-4">
        <div className="flex items-center gap-2 text-ink">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-white">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 10.5 12 4l9 6.5M5 9.5V20h14V9.5" /></svg>
          </span>
          <div>
            <p className="text-[11px] font-bold leading-tight">Trip starts</p>
            <p className="text-[9px] uppercase tracking-wide text-ink-soft">Fri 29 Jan 2027</p>
          </div>
        </div>
        {stops.map((s, i) => (
          <div key={s.name} className="flex items-center gap-3">
            <div className="relative">
              <img src={s.img} alt="" className="h-11 w-11 rounded-xl object-cover" />
              <span className="absolute -bottom-1 -left-1 grid h-4 w-4 place-items-center rounded-full bg-forest text-[9px] font-bold text-white ring-2 ring-paper">{i + 1}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className={`truncate text-[13px] font-bold ${s.pending ? "text-coral" : "text-ink"}`}>{s.name} ›</p>
              <p className="truncate text-[10px] text-ink-soft">{s.meta}</p>
            </div>
            {s.pending ? (
              <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold text-ink-soft">Add</span>
            ) : (
              <div className="flex items-center gap-1.5 text-ink">
                <span className="grid h-5 w-5 place-items-center rounded-full border border-line text-xs">–</span>
                <span className="text-center text-[10px] font-bold leading-none">{s.nights}<br /><span className="text-[8px] font-normal text-ink-soft">nights</span></span>
                <span className="grid h-5 w-5 place-items-center rounded-full border border-line text-xs">+</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// TRACK — full map + live route + photo card
function TrackScreen() {
  return (
    <MapCanvas className="flex h-full flex-col">
      <StatusBar light />
      <div className="mt-2 text-center text-white">
        <p className="text-[10px] opacity-80">Ava Rivera</p>
        <p className="text-sm font-bold">Road trip, coast to coast</p>
      </div>
      <div className="relative flex-1">
        <RouteSvg />
        <Pin x={22} y={34} n={1} />
        <Pin x={44} y={30} n={2} />
        <Pin x={64} y={44} n={3} />
        <div className="absolute grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-coral shadow-lg ring-4 ring-coral/30" style={{ left: "78%", top: "60%" }}>
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        </div>
      </div>
      <div className="px-4 pb-2">
        <div className="mb-3 flex items-center gap-2 rounded-full bg-white/15 px-2 py-1 backdrop-blur">
          <span className="h-1.5 flex-1 rounded-full bg-white/30">
            <span className="block h-1.5 w-2/3 rounded-full bg-coral" />
          </span>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-ink">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M13 5.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM9 9l-2 5 3 1 1 5h2l-1-6 3 1 1-4-4-1-1-1H9Z" /></svg>
          </span>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <img src={ROAD} alt="A traveler on an open desert highway" className="h-24 w-full object-cover" />
          <div className="bg-black/70 px-3 py-2 text-white">
            <p className="text-[12px] font-bold">On the road again</p>
            <p className="mt-0.5 flex gap-3 text-[10px] text-white/70"><span>♥ 48</span><span>💬 6</span><span>📍 24</span></p>
          </div>
        </div>
      </div>
    </MapCanvas>
  );
}

// RELIVE — travel book gallery
function ReliveScreen() {
  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="relative h-32 shrink-0">
        <img src={PEAK} alt="A hiker on a rock formation at golden hour" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        <StatusBar light />
        <div className="absolute bottom-3 left-4 text-white">
          <p className="text-[10px] uppercase tracking-widest opacity-80">Travel book</p>
          <p className="font-display text-lg font-semibold leading-tight">Backpacking Asia</p>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-1.5 p-2.5">
        {GALLERY.map((g, i) => (
          <div key={g} className={`overflow-hidden rounded-xl ${i === 0 ? "row-span-2" : ""}`}>
            <img src={g} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line px-4 py-3">
        <div>
          <p className="text-[12px] font-bold text-ink">42 days · 6 countries</p>
          <p className="text-[10px] text-ink-soft">318 photos · 2,140 km</p>
        </div>
        <span className="rounded-full bg-coral px-3 py-1.5 text-[11px] font-bold text-white">Order book</span>
      </div>
    </div>
  );
}

const SCREENS = [PlanScreen, TrackScreen, ReliveScreen];

function Phone({ screenRefs }: { screenRefs: React.MutableRefObject<(HTMLDivElement | null)[]> }) {
  return (
    <div className="relative h-[500px] w-[248px] rounded-[2.8rem] border-[3px] border-ink/80 bg-ink p-2 shadow-2xl">
      <div className="absolute left-1/2 top-[14px] z-20 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
      <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-forest">
        {SCREENS.map((S, i) => (
          <div
            key={i}
            ref={(el) => { screenRefs.current[i] = el; }}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0, willChange: "opacity, transform" }}
          >
            <S />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Landing page ---------- */

export function Landing({ onEnter }: { onEnter: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const screenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40);
        const sec = sectionRef.current;
        if (!sec) return;
        const total = sec.offsetHeight - window.innerHeight;
        const p = clamp(-sec.getBoundingClientRect().top / total);
        const sf = Math.min(2.999, p * 3);

        if (phoneRef.current) {
          const rotY = reduce ? 0 : (sf - 1) * -17;
          const rotZ = reduce ? 0 : (sf - 1) * 1.4;
          const lift = reduce ? 0 : Math.sin(sf * Math.PI) * -10;
          phoneRef.current.style.transform = `perspective(1500px) rotateX(6deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) translateY(${lift}px)`;
        }
        screenRefs.current.forEach((el, i) => {
          if (!el) return;
          const d = Math.abs(sf - i);
          el.style.opacity = String(clamp(1 - d));
          el.style.transform = `translateY(${clamp(d) * 26}px) scale(${1 - clamp(d) * 0.04})`;
        });
        setActive(Math.min(2, Math.max(0, Math.round(sf))));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goToStage = (i: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const total = sec.offsetHeight - window.innerHeight;
    window.scrollTo({ top: sec.offsetTop + total * (i / 3), behavior: "smooth" });
  };

  const stage = STAGES[active];

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Nav */}
      <header
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
        style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 1rem)" }}
      >
        <div
          className={`mx-auto flex max-w-4xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "border border-line/60 bg-paper/40 shadow-lg shadow-ink/5 backdrop-blur-sm backdrop-saturate-150"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Logo light={!scrolled} />
          <nav
            className={`hidden items-center gap-1 text-sm font-semibold md:flex ${
              scrolled ? "text-ink-soft" : "text-white/80"
            }`}
          >
            <a href="#features" className={`rounded-full px-3 py-1.5 ${scrolled ? "hover:text-ink" : "hover:text-white"}`}>Features</a>
            <a href="#press" className={`rounded-full px-3 py-1.5 ${scrolled ? "hover:text-ink" : "hover:text-white"}`}>Press</a>
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onEnter}
              className={`hidden rounded-full px-3 py-1.5 text-sm font-semibold transition-colors sm:block ${
                scrolled ? "text-ink hover:text-coral" : "text-white hover:text-coral-soft"
              }`}
            >
              Log in
            </button>
            <Button onClick={onEnter} className="px-4 py-2 text-sm sm:px-5 sm:py-2.5">Get started</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <img src={HERO} alt="Aerial view of a turquoise river winding through dense jungle" className="absolute inset-0 h-full w-full bg-forest object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink/50" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" /> 22M+ travelers plan with us
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
            One journey.<br />Every step, mapped.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Plan multi-city trips, track your route as you go, and relive the whole adventure — all in one warm little travel companion.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button onClick={onEnter} className="px-7 py-3 text-base">Start your trip</Button>
            <button onClick={onEnter} className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
              Log in
            </button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-white/80">
            <span className="text-sun">★★★★★</span> 4.7 · 370K ratings
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-white/70">
          <p className="text-xs font-semibold uppercase tracking-[0.25em]">Explore the app</p>
          <p className="mt-1 animate-bounce text-lg">↓</p>
        </div>
      </section>

      {/* Scroll-driven 3D phone */}
      <section ref={sectionRef} className="relative h-[340vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-20 pb-6 lg:pt-16">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-6 lg:grid-cols-2 lg:gap-8">
            {/* Copy */}
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <p key={`k${active}`} className="animate-in text-sm font-bold uppercase tracking-[0.2em] text-coral">
                {stage.kicker}
              </p>
              <h2 key={`t${active}`} className="animate-in mt-3 whitespace-pre-line font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl">
                {stage.title}
              </h2>
              <p key={`b${active}`} className="animate-in mx-auto mt-4 max-w-md text-lg text-ink-soft lg:mx-0">
                {stage.body}
              </p>
              <div className="mt-8 flex justify-center gap-2 lg:justify-start">
                {STAGES.map((s, i) => (
                  <button
                    key={s.tab}
                    onClick={() => goToStage(i)}
                    className={`rounded-full px-4 py-1.5 text-sm font-bold transition-all ${
                      active === i ? "bg-coral text-white shadow-sm" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {s.tab}
                  </button>
                ))}
              </div>
            </div>
            {/* Phone */}
            <div className="order-1 flex justify-center lg:order-2">
              <div className="scale-[0.78] sm:scale-90 lg:scale-100">
                <div ref={phoneRef} style={{ transformStyle: "preserve-3d" }}>
                  <Phone screenRefs={screenRefs} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="cursor-pointer rounded-3xl bg-ink px-8 py-10 text-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink/20 active:translate-y-0 active:scale-[0.99] sm:px-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-3xl font-semibold sm:text-4xl">Full privacy control</h3>
              <p className="mt-2 text-white/70">You decide who sees your trip — down to each single step.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold">
              🔒 Only you
            </span>
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="group cursor-pointer rounded-3xl bg-paper p-8 shadow-sm ring-1 ring-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/10 hover:ring-coral/40 active:translate-y-0 active:scale-[0.99]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Featured in</p>
            <div className="mt-6 space-y-4 font-display text-2xl font-semibold text-ink">
              <p>Forbes</p>
              <p className="text-xl">Condé Nast Traveler</p>
              <p className="tracking-[0.3em]">WIRED</p>
            </div>
          </div>
          <div className="group cursor-pointer overflow-hidden rounded-3xl bg-forest shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/15 active:translate-y-0 active:scale-[0.99]">
            <img src={PEAK} alt="A climber on a rugged peak" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
          <div className="group flex cursor-pointer flex-col justify-between rounded-3xl bg-forest p-8 text-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-forest/30 active:translate-y-0 active:scale-[0.99]">
            <h4 className="font-display text-3xl font-semibold leading-tight">Battery-efficient</h4>
            <p className="mt-2 text-white/70">Typically less than 4% battery per day while tracking your route.</p>
            <div className="mt-8">
              <div className="relative h-28 w-16 rounded-xl border-2 border-white/60 p-1">
                <div className="absolute -top-2 left-1/2 h-1.5 w-6 -translate-x-1/2 rounded-t bg-white/60" />
                <div className="flex h-full items-end justify-center rounded-md bg-gradient-to-t from-sun to-[#7bd88f] pb-2 text-sm font-bold text-ink">96%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="press" className="relative overflow-hidden">
        <img src={FINAL} alt="Mountain ridges fading into the distance at dusk" className="absolute inset-0 h-full w-full bg-ink object-cover" />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-32 text-center text-white">
          <h3 className="font-display text-4xl font-semibold leading-tight sm:text-6xl">
            Start your next journey today
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-lg text-white/85">
            Join millions of travelers mapping their memories with GlobeTrotter.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button onClick={onEnter} className="px-8 py-3 text-base">Get started — it's free</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink px-6 py-14 text-white/70">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-4">
          {[
            ["Get started", ["Create account", "Log in", "GlobeTrotter Plus"]],
            ["About", ["Our story", "Careers", "Press"]],
            ["Features", ["Trip planner", "Route tracker", "Travel books"]],
            ["Support", ["Help center", "Contact us", "Privacy"]],
          ].map(([title, items]) => (
            <div key={title as string}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">{title}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {(items as string[]).map((it) => (
                  <li key={it}>
                    <button onClick={onEnter} className="hover:text-white">{it}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 flex max-w-6xl items-center justify-between border-t border-white/10 pt-6 text-xs">
          <Logo light />
          <span>© 2026 GlobeTrotter</span>
        </div>
      </footer>
    </div>
  );
}
