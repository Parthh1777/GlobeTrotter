import { useState, useEffect } from "react";
import { Landing } from "./screens/Landing";
import { Login, Register } from "./screens/Auth";
import { Shell, type Route } from "./components/Shell";
import { Dashboard } from "./screens/Dashboard";
import { TripListing } from "./screens/TripListing";
import { CreateTrip } from "./screens/CreateTrip";
import { Itinerary } from "./screens/Itinerary";
import { Calendar } from "./screens/Calendar";
import { Admin } from "./screens/Admin";
import { UserProfile } from "./screens/UserProfile";
import { ActivitySearch } from "./screens/ActivitySearch";
import { logout } from "./api";
import type { Trip } from "./data";

type Screen = "landing" | "login" | "register" | "app";

export default function App() {
  // Initialize screen state from saved session so logged in users stay logged in on refresh!
  const [screen, setScreen] = useState<Screen>(() => {
    try {
      const u = localStorage.getItem("gt_user_data");
      const token = localStorage.getItem("gt_access");
      if (u || token) return "app";
    } catch {
      /* fallback */
    }
    return "landing";
  });

  const [route, setRoute] = useState<Route>("dashboard");
  const [history, setHistory] = useState<Route[]>(["dashboard"]);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  const go = (r: Route) => {
    setHistory((prev) => [...prev, r]);
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    if (history.length > 1) {
      const nextStack = [...history];
      nextStack.pop();
      setHistory(nextStack);
      setRoute(nextStack[nextStack.length - 1]);
    } else {
      setRoute("dashboard");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openItinerary = (trip?: Trip) => {
    if (trip) {
      setSelectedTrip(trip);
    }
    go("itinerary");
  };

  if (screen === "landing") {
    return <Landing onEnter={() => { window.scrollTo({ top: 0 }); setScreen("login"); }} />;
  }
  if (screen === "login") {
    return (
      <Login
        onLogin={() => setScreen("app")}
        onRegister={() => setScreen("register")}
        onBack={() => setScreen("landing")}
      />
    );
  }
  if (screen === "register") {
    return (
      <Register
        onDone={() => setScreen("app")}
        onLogin={() => setScreen("login")}
        onBack={() => setScreen("landing")}
      />
    );
  }

  return (
    <Shell route={route} onNavigate={go} onLogout={() => { logout(); setScreen("login"); }} onGoToLanding={() => setScreen("landing")}>
      {route === "dashboard" && <Dashboard onCreate={() => go("create")} onOpenTrip={openItinerary} />}
      {route === "trips" && <TripListing onOpenTrip={openItinerary} onCreateTrip={() => go("create")} onBack={goBack} />}
      {route === "create" && <CreateTrip onContinue={openItinerary} onBack={goBack} />}
      {route === "itinerary" && <Itinerary trip={selectedTrip} onBack={goBack} />}
      {route === "search" && <ActivitySearch trip={selectedTrip} onBack={goBack} onOpenItinerary={(t) => openItinerary(t)} />}
      {route === "calendar" && <Calendar onBack={goBack} />}
      {route === "admin" && <Admin onBack={goBack} />}
      {route === "profile" && <UserProfile onOpenTrip={openItinerary} onLogout={() => { logout(); setScreen("login"); }} onBack={goBack} />}
    </Shell>
  );
}
