import { useState, useEffect } from "react";
import { trips, type Trip } from "../data";
import { Button, Field } from "../components/ui";
import { getStoredUser, fetchMe, updateProfile, type UserData } from "../api";

export function UserProfile({
  onOpenTrip,
  onLogout,
  onBack,
}: {
  onOpenTrip: (trip: Trip) => void;
  onLogout?: () => void;
  onBack?: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // User Profile State initialized from stored user session if present
  const stored = getStoredUser();
  const initialFirstName = stored?.first_name || (stored?.username ? stored.username.split("@")[0] : "Traveler");
  const initialLastName = stored?.last_name || "";
  const initialName = [initialFirstName, initialLastName].filter(Boolean).join(" ");

  const [name, setName] = useState(initialName || "GlobeTrotter User");
  const [email, setEmail] = useState(stored?.email || stored?.username || "user@globetrotter.io");
  const [phone, setPhone] = useState(stored?.profile?.phone || "+1 555-0192-834");
  const [city, setCity] = useState(stored?.profile?.city || "New York");
  const [country, setCountry] = useState(stored?.profile?.country || "United States");
  const [bio, setBio] = useState(
    stored?.profile?.bio || "Passionate slow-travel enthusiast, photographer, and weekend alpine explorer."
  );

  // Fetch fresh profile data on mount
  useEffect(() => {
    fetchMe()
      .then((data: UserData) => {
        if (data) {
          const fn = data.first_name || (data.username ? data.username.split("@")[0] : "");
          const ln = data.last_name || "";
          const fullName = [fn, ln].filter(Boolean).join(" ");
          if (fullName) setName(fullName);
          if (data.email) setEmail(data.email);
          if (data.profile?.phone) setPhone(data.profile.phone);
          if (data.profile?.city) setCity(data.profile.city);
          if (data.profile?.country) setCountry(data.profile.country);
          if (data.profile?.bio) setBio(data.profile.bio);
        }
      })
      .catch(() => {
        // Keeps stored or initial user data cleanly
      });
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const parts = name.trim().split(" ");
      const first_name = parts[0] || name;
      const last_name = parts.slice(1).join(" ") || "";
      await updateProfile({
        first_name,
        last_name,
        phone,
        city,
        country,
        bio,
      });
      setEditing(false);
    } catch {
      setEditing(false);
    } finally {
      setLoading(false);
    }
  };

  // Get user initials for default avatar fallback
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2) || "GT";

  // Categorize Trips into Preplanned (Upcoming) and Previous (Past)
  const preplannedTrips = trips.filter(
    (t) => t.status === "upcoming" || t.status === "planning" || t.status === "ongoing"
  );
  const previousTrips = trips.filter((t) => t.status === "past");

  return (
    <div className="space-y-10 animate-in pb-12">
      {/* Back Button & Screen Badge */}
      <div className="flex items-center justify-between">
        {onBack ? (
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream-deep hover:text-ink transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back
          </button>
        ) : <div />}
        <span className="rounded-full bg-cream-deep px-3 py-1 text-xs font-semibold text-ink-soft border border-line">
          User Profile Pages (Screen 7)
        </span>
      </div>

      {/* TOP USER DETAILS SECTION (Matching Wireframe Screen 7) */}
      <div className="rounded-3xl border border-line bg-paper p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Avatar Circle with User Initials / Image */}
          <div className="relative shrink-0">
            <div className="h-32 w-32 rounded-full bg-coral-soft border-4 border-paper shadow-md overflow-hidden flex items-center justify-center text-4xl font-extrabold text-coral">
              {initials}
            </div>
            <button className="absolute bottom-1 right-1 grid h-8 w-8 place-items-center rounded-full bg-coral text-white shadow-md hover:bg-coral-dark transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            </button>
          </div>

          {/* Details & Edit Container */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <h1 className="font-display text-3xl font-semibold text-ink">{name}</h1>
                <p className="text-sm font-medium text-coral">{email}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={editing ? "outline" : "default"}
                  onClick={() => setEditing(!editing)}
                  className="shrink-0 text-xs py-2 px-4"
                >
                  {editing ? "Cancel Editing" : "Edit Information"}
                </Button>

                {onLogout && (
                  <Button
                    variant="outline"
                    onClick={onLogout}
                    className="shrink-0 text-xs py-2 px-4 border-coral text-coral hover:bg-coral hover:text-white transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="mr-1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                    Log out
                  </Button>
                )}
              </div>
            </div>

            {editing ? (
              /* Edit Profile Form */
              <form
                onSubmit={handleSaveProfile}
                className="space-y-4 pt-2"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
                  <Field label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <Field label="City" value={city} onChange={(e) => setCity(e.target.value)} />
                  <Field label="Country" value={country} onChange={(e) => setCountry(e.target.value)} />
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">Bio</span>
                  <textarea
                    rows={2}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full resize-none rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
                  />
                </label>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            ) : (
              /* User Information Display */
              <div className="space-y-4 pt-1">
                <p className="text-sm text-ink-soft leading-relaxed">{bio}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  <div className="rounded-xl bg-cream p-3 border border-line/60">
                    <span className="text-[10px] uppercase font-semibold text-ink-soft block">Phone</span>
                    <span className="text-xs font-semibold text-ink">{phone}</span>
                  </div>
                  <div className="rounded-xl bg-cream p-3 border border-line/60">
                    <span className="text-[10px] uppercase font-semibold text-ink-soft block">Location</span>
                    <span className="text-xs font-semibold text-ink">{city}, {country}</span>
                  </div>
                  <div className="rounded-xl bg-cream p-3 border border-line/60">
                    <span className="text-[10px] uppercase font-semibold text-ink-soft block">Member Since</span>
                    <span className="text-xs font-semibold text-ink">August 2025</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 1: PREPLANNED TRIPS (Matching Wireframe Screen 7) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-semibold text-ink">Preplanned Trips</h2>
            <span className="rounded-full bg-coral-soft px-3 py-1 text-xs font-semibold text-coral border border-coral/20">
              {preplannedTrips.length} Active & Scheduled
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {preplannedTrips.map((trip) => (
            <ProfileTripCard key={trip.id} trip={trip} onOpenTrip={onOpenTrip} />
          ))}
        </div>
      </section>

      {/* SECTION 2: PREVIOUS TRIPS (Matching Wireframe Screen 7) */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-semibold text-ink">Previous Trips</h2>
            <span className="rounded-full bg-slate-500/10 px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-500/20">
              {previousTrips.length} Completed
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previousTrips.map((trip) => (
            <ProfileTripCard key={trip.id} trip={trip} onOpenTrip={onOpenTrip} />
          ))}
        </div>
      </section>
    </div>
  );
}

{/* VERTICAL TRIP CARD COMPONENT WITH VIEW BUTTON (Matching Screen 7 Wireframe) */}
function ProfileTripCard({ trip, onOpenTrip }: { trip: Trip; onOpenTrip: (trip: Trip) => void }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-sm transition-all hover:border-coral/40 hover:shadow-lg">
      {/* Cover Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-deep">
        <img
          src={trip.cover}
          alt={trip.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur uppercase tracking-wider">
          {trip.status}
        </span>
        <div className="absolute bottom-3 left-3 right-3 text-white text-xs font-medium truncate">
          {trip.route.join(" → ")}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink group-hover:text-coral transition-colors">
            {trip.title}
          </h3>
          <p className="mt-1 text-xs text-ink-soft">{trip.dateRange}</p>
          {trip.budget && (
            <p className="mt-2 text-sm font-semibold text-coral">
              Est. Budget: ₹{trip.budget.toLocaleString("en-IN")}
            </p>
          )}
        </div>

        {/* View Button (Matching Wireframe 'View' Button) */}
        <Button
          onClick={() => onOpenTrip(trip)}
          variant="outline"
          className="w-full text-xs font-semibold py-2 border-line hover:border-coral hover:bg-coral hover:text-white transition-colors"
        >
          View
        </Button>
      </div>
    </div>
  );
}
