import { useState } from "react";
import { Landing } from "./screens/Landing";
import { Login, Register } from "./screens/Auth";
import { Shell, type Route } from "./components/Shell";
import { Dashboard } from "./screens/Dashboard";
import { CreateTrip } from "./screens/CreateTrip";
import { Itinerary } from "./screens/Itinerary";
import { Calendar } from "./screens/Calendar";
import { Admin } from "./screens/Admin";
import { logout } from "./api";

type Screen = "landing" | "login" | "register" | "app";

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [route, setRoute] = useState<Route>("dashboard");

  const go = (r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (screen === "landing") {
    return <Landing onEnter={() => { window.scrollTo({ top: 0 }); setScreen("login"); }} />;
  }
  if (screen === "login") {
    return <Login onLogin={() => setScreen("app")} onRegister={() => setScreen("register")} />;
  }
  if (screen === "register") {
    return <Register onDone={() => setScreen("app")} onLogin={() => setScreen("login")} />;
  }

  return (
    <Shell route={route} onNavigate={go} onLogout={() => { logout(); setScreen("login"); }} onGoToLanding={() => setScreen("landing")}>
      {route === "dashboard" && <Dashboard onCreate={() => go("create")} onOpenTrip={() => go("itinerary")} />}
      {route === "create" && <CreateTrip onContinue={() => go("itinerary")} />}
      {route === "itinerary" && <Itinerary />}
      {route === "calendar" && <Calendar />}
      {route === "admin" && <Admin />}
    </Shell>
  );
}
