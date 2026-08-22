export type City = {
  name: string;
  country: string;
  region: string;
  costIndex: number;
  image: string;
  tags: string[];
};

export type Trip = {
  id: string;
  title: string;
  dateRange: string;
  stops: number;
  countries: number;
  cover: string;
  status: "ongoing" | "upcoming" | "past" | "planning";
  route: string[];
  budget?: number;
};

const img = (id: string, w = 800, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

export const regions: City[] = [
  { name: "Kyoto", country: "Japan", region: "Asia", costIndex: 3, image: img("1493976040374-85c8e12f0c0e"), tags: ["culture", "temple", "food", "history", "photography", "slow-travel"] },
  { name: "Lisbon", country: "Portugal", region: "Europe", costIndex: 2, image: img("1585208798174-6cedd86e019a"), tags: ["culture", "coastal", "food", "trams", "historic", "architecture"] },
  { name: "Marrakech", country: "Morocco", region: "Africa", costIndex: 2, image: img("1597212618440-806262de4f6b"), tags: ["culture", "spice", "history", "market", "photography"] },
  { name: "Reykjavík", country: "Iceland", region: "Europe", costIndex: 4, image: img("1517411032315-54ef2cb783bb"), tags: ["nature", "aurora", "volcano", "photography", "adventure", "alpine"] },
  { name: "Oaxaca", country: "Mexico", region: "Americas", costIndex: 1, image: img("1518105779142-d975f22f1b0a"), tags: ["food", "culture", "art", "cuisine", "budget"] },
];

export const suggestions: City[] = [
  { name: "Swiss Alps", country: "Switzerland", region: "Europe", costIndex: 4, image: img("1530122037265-a5f1f91d3b99"), tags: ["alpine", "mountain", "nature", "hiking", "photography", "slow-travel", "explorer"] },
  { name: "Kyoto", country: "Japan", region: "Asia", costIndex: 3, image: img("1493976040374-85c8e12f0c0e"), tags: ["culture", "temple", "food", "history", "photography", "slow-travel"] },
  { name: "Santorini", country: "Greece", region: "Europe", costIndex: 4, image: img("1570077188670-e3a8d69ac5ff"), tags: ["beach", "island", "sunset", "romance", "photography", "coastal"] },
  { name: "Bali", country: "Indonesia", region: "Asia", costIndex: 2, image: img("1537996194471-e657df975ab4"), tags: ["beach", "island", "wellness", "nature", "tropical", "relax"] },
  { name: "Queenstown", country: "New Zealand", region: "Oceania", costIndex: 4, image: img("1589802829985-817e51171b92"), tags: ["alpine", "mountain", "adventure", "nature", "hiking", "sports"] },
  { name: "Cape Town", country: "South Africa", region: "Africa", costIndex: 2, image: img("1580060839134-75a5edca2e99"), tags: ["nature", "mountain", "coastal", "wine", "adventure", "safari"] },
  { name: "Hanoi", country: "Vietnam", region: "Asia", costIndex: 1, image: img("1555939594-58d7cb561ad1"), tags: ["food", "culture", "street-food", "history", "budget"] },
  { name: "Cusco", country: "Peru", region: "Americas", costIndex: 2, image: img("1526392060635-9d6019884377"), tags: ["history", "mountain", "culture", "hiking", "ancient", "trekking"] },
];

export const defaultTrips: Trip[] = [
  {
    id: "t-ongoing-1",
    title: "Alpine Explorer & Swiss Alps",
    dateRange: "Aug 18 – Aug 28, 2026",
    stops: 3,
    countries: 2,
    cover: img("1530122037265-a5f1f91d3b99", 1200, 800),
    status: "ongoing",
    route: ["Zurich", "Interlaken", "Zermatt"],
    budget: 205800,
  },
  {
    id: "t1",
    title: "Europe in 10 Days",
    dateRange: "Sep 4 – Sep 14, 2026",
    stops: 3,
    countries: 3,
    cover: img("1499856871958-5b9627545d1a", 1200, 800),
    status: "upcoming",
    route: ["Paris", "Rome", "Amsterdam"],
    budget: 137760,
  },
  {
    id: "t-upcoming-2",
    title: "Island Hopping in Greece",
    dateRange: "Oct 10 – Oct 20, 2026",
    stops: 3,
    countries: 1,
    cover: img("1570077188670-e3a8d69ac5ff", 1200, 800),
    status: "upcoming",
    route: ["Athens", "Mykonos", "Santorini"],
    budget: 112000,
  },
  {
    id: "t2",
    title: "Japan Culinary & Temple Tour",
    dateRange: "May 12 – May 24, 2026",
    stops: 3,
    countries: 1,
    cover: img("1493976040374-85c8e12f0c0e", 1200, 800),
    status: "ongoing",
    route: ["Tokyo", "Kyoto", "Osaka"],
    budget: 184800,
  },
  {
    id: "t3",
    title: "Portugal Coastal Circuit",
    dateRange: "Jun 1 – Jun 9, 2026",
    stops: 3,
    countries: 1,
    cover: img("1555881400-74d7acaacd8b", 1200, 800),
    status: "past",
    route: ["Lisbon", "Sintra", "Porto"],
    budget: 99120,
  },
];

export const trips: Trip[] = (() => {
  try {
    const saved = localStorage.getItem("gt_user_trips");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* fallback */
  }
  return defaultTrips;
})();

export type Section = {
  id: string;
  city: string;
  country: string;
  blurb: string;
  dateRange: string;
  budget: number;
  image: string;
  activities: { name: string; cost: number }[];
};

export const defaultItinerary: Section[] = [
  {
    id: "s1",
    city: "Paris",
    country: "France",
    blurb: "Kick-off in the City of Light — museums, riverside walks, and pastries at dawn.",
    dateRange: "Sep 4 → Sep 7",
    budget: 53760,
    image: img("1502602898657-3e91760cbb34", 900, 700),
    activities: [
      { name: "Louvre Museum", cost: 1428 },
      { name: "Seine river cruise", cost: 1260 },
      { name: "Montmartre food walk", cost: 3780 },
    ],
  },
  {
    id: "s2",
    city: "Rome",
    country: "Italy",
    blurb: "Ancient ruins by day, trattorias by night. Three days of history and carbs.",
    dateRange: "Sep 7 → Sep 11",
    budget: 43680,
    image: img("1552832230-c0197dd311b5", 900, 700),
    activities: [
      { name: "Colosseum + Forum", cost: 2016 },
      { name: "Vatican Museums", cost: 1680 },
      { name: "Trastevere dinner", cost: 3360 },
    ],
  },
  {
    id: "s3",
    city: "Amsterdam",
    country: "Netherlands",
    blurb: "Wind down along the canals — bikes, galleries, and golden-hour bridges.",
    dateRange: "Sep 11 → Sep 14",
    budget: 40320,
    image: img("1534351590666-13e3e96b5017", 900, 700),
    activities: [
      { name: "Van Gogh Museum", cost: 1848 },
      { name: "Canal bike tour", cost: 1512 },
      { name: "Jordaan cafés", cost: 2520 },
    ],
  },
];

export const itinerary = defaultItinerary;

export const tripItineraries: Record<string, Section[]> = {
  "t-ongoing-1": [
    {
      id: "ch-s1",
      city: "Zurich",
      country: "Switzerland",
      blurb: "Explore medieval Old Town alleys, Grossmünster twin towers, and Lake Zurich shores.",
      dateRange: "Aug 18 → Aug 21",
      budget: 62160,
      image: img("1515488042361-ee00e0ddd4e4", 900, 700),
      activities: [
        { name: "Old Town Grossmünster walk", cost: 1512 },
        { name: "Lake Zurich boat cruise", cost: 2184 },
        { name: "Lindt Home of Chocolate", cost: 2856 },
      ],
    },
    {
      id: "ch-s2",
      city: "Interlaken",
      country: "Switzerland",
      blurb: "High alpine adventures between Lake Thun and Lake Brienz with Jungfrau views.",
      dateRange: "Aug 21 → Aug 25",
      budget: 94080,
      image: img("1530122037265-a5f1f91d3b99", 900, 700),
      activities: [
        { name: "Jungfraujoch Top of Europe rail", cost: 18480 },
        { name: "Grindelwald First cliff walk", cost: 4200 },
        { name: "Harder Kulm view lunch", cost: 3780 },
      ],
    },
    {
      id: "ch-s3",
      city: "Zermatt",
      country: "Switzerland",
      blurb: "Car-free mountain village under the iconic silhouette of the Matterhorn peak.",
      dateRange: "Aug 25 → Aug 28",
      budget: 88200,
      image: img("1502784444187-359ac186c5bb", 900, 700),
      activities: [
        { name: "Gornergrat cogwheel train", cost: 9240 },
        { name: "Glacier Paradise cable car", cost: 8400 },
        { name: "Alpine fondue tasting", cost: 4620 },
      ],
    },
  ],
  "t1": defaultItinerary,
  "t-upcoming-2": [
    {
      id: "gr-s1",
      city: "Athens",
      country: "Greece",
      blurb: "Birthplace of democracy — ancient temples, Plaka rooftops, and vibrant flea markets.",
      dateRange: "Oct 10 → Oct 13",
      budget: 37800,
      image: img("1555993539-1732b0258235", 900, 700),
      activities: [
        { name: "Acropolis & Parthenon", cost: 1848 },
        { name: "Plaka neighborhood walk", cost: 0 },
        { name: "Monastiraki rooftop dinner", cost: 3192 },
      ],
    },
    {
      id: "gr-s2",
      city: "Mykonos",
      country: "Greece",
      blurb: "Whitewashed windmills, turquoise Aegean waters, and lively beach club sunsets.",
      dateRange: "Oct 13 → Oct 16",
      budget: 65520,
      image: img("1601581875309-fafbf2d3ed3a", 900, 700),
      activities: [
        { name: "Kato Mili Windmills stroll", cost: 0 },
        { name: "Little Venice sunset drinks", cost: 2940 },
        { name: "Psarou beach lounge", cost: 5460 },
      ],
    },
    {
      id: "gr-s3",
      city: "Santorini",
      country: "Greece",
      blurb: "Breathtaking caldera cliff views, volcanic beaches, and famous Oia sunsets.",
      dateRange: "Oct 16 → Oct 20",
      budget: 72240,
      image: img("1570077188670-e3a8d69ac5ff", 900, 700),
      activities: [
        { name: "Oia caldera rim trail", cost: 0 },
        { name: "Volcanic catamaran cruise", cost: 11760 },
        { name: "Akrotiri prehistoric site", cost: 1344 },
      ],
    },
  ],
  "t2": [
    {
      id: "jp-s1",
      city: "Tokyo",
      country: "Japan",
      blurb: "Neon skyscrapers, historic shrines, bustling Shibuya crossing, and world-class sushi.",
      dateRange: "Mar 12 → Mar 16",
      budget: 68880,
      image: img("1503899036084-c55cdd92da26", 900, 700),
      activities: [
        { name: "Senso-ji Temple Asakusa", cost: 0 },
        { name: "Shibuya Sky observatory", cost: 1848 },
        { name: "Tsukiji outer market sushi", cost: 3528 },
      ],
    },
    {
      id: "jp-s2",
      city: "Hakone",
      country: "Japan",
      blurb: "Relaxing hot spring ryokan retreats with views of Mount Fuji across Lake Ashi.",
      dateRange: "Mar 16 → Mar 18",
      budget: 48720,
      image: img("1578637387939-43c525550085", 900, 700),
      activities: [
        { name: "Onsen ryokan stay", cost: 13860 },
        { name: "Lake Ashi pirate boat", cost: 1260 },
        { name: "Owakudani volcanic valley", cost: 840 },
      ],
    },
    {
      id: "jp-s3",
      city: "Kyoto",
      country: "Japan",
      blurb: "Cultural heart of Japan — thousands of vermilion torii gates and bamboo groves.",
      dateRange: "Mar 18 → Mar 22",
      budget: 62160,
      image: img("1493976040374-85c8e12f0c0e", 900, 700),
      activities: [
        { name: "Fushimi Inari torii gates", cost: 0 },
        { name: "Arashiyama Bamboo Grove", cost: 1512 },
        { name: "Kinkaku-ji Golden Pavilion", cost: 840 },
      ],
    },
    {
      id: "jp-s4",
      city: "Osaka",
      country: "Japan",
      blurb: "Japan's food capital — sizzling takoyaki, lit Dotonbori signs, and castle gardens.",
      dateRange: "Mar 22 → Mar 26",
      budget: 52080,
      image: img("1590559899731-a382839e5549", 900, 700),
      activities: [
        { name: "Dotonbori street food crawl", cost: 2352 },
        { name: "Universal Studios Japan", cost: 6888 },
        { name: "Osaka Castle gardens", cost: 672 },
      ],
    },
  ],
  "t3": [
    {
      id: "pt-s1",
      city: "Lisbon",
      country: "Portugal",
      blurb: "Seven hills overlooking the Tagus — vintage yellow trams, pastel de nata, and fado.",
      dateRange: "Jun 1 → Jun 4",
      budget: 36120,
      image: img("1585208798174-6cedd86e019a", 900, 700),
      activities: [
        { name: "Historic Tram 28 tour", cost: 336 },
        { name: "Pastéis de Belém tasting", cost: 672 },
        { name: "Miradouro de Santa Luzia view", cost: 0 },
      ],
    },
    {
      id: "pt-s2",
      city: "Sintra",
      country: "Portugal",
      blurb: "Fairytale palaces, mystical initiation wells, and rugged Atlantic cliffs.",
      dateRange: "Jun 4 → Jun 6",
      budget: 28560,
      image: img("1548707309-dcebeab9ea9b", 900, 700),
      activities: [
        { name: "Pena Palace fairytale castle", cost: 1428 },
        { name: "Quinta da Regaleira well", cost: 1092 },
        { name: "Cabo da Roca Atlantic cliffs", cost: 0 },
      ],
    },
    {
      id: "pt-s3",
      city: "Porto",
      country: "Portugal",
      blurb: "Cobblestone streets along Douro river, port wine cellars, and iconic iron bridges.",
      dateRange: "Jun 6 → Jun 9",
      budget: 34440,
      image: img("1555881400-74d7acaacd8b", 900, 700),
      activities: [
        { name: "Ribeira riverside promenade", cost: 0 },
        { name: "Port wine cellar tasting", cost: 2520 },
        { name: "Dom Luís I Bridge walk", cost: 0 },
      ],
    },
  ],
};

export const persistentAddedActivityIds: string[] = (() => {
  try {
    return JSON.parse(localStorage.getItem("gt_added_activities") || "[]");
  } catch {
    return [];
  }
})();

export function saveAddedActivityId(id: string) {
  if (!persistentAddedActivityIds.includes(id)) {
    persistentAddedActivityIds.push(id);
    localStorage.setItem("gt_added_activities", JSON.stringify(persistentAddedActivityIds));
  }
}

export function removeAddedActivityId(id: string) {
  const idx = persistentAddedActivityIds.indexOf(id);
  if (idx !== -1) {
    persistentAddedActivityIds.splice(idx, 1);
    localStorage.setItem("gt_added_activities", JSON.stringify(persistentAddedActivityIds));
  }
}

export function registerNewTrip(newTrip: Trip) {
  newTrip.status = "upcoming";
  if (!trips.some((t) => t.id === newTrip.id)) {
    trips.unshift(newTrip);
  }
  try {
    localStorage.setItem("gt_user_trips", JSON.stringify(trips));
  } catch {
    /* ignore */
  }
}

export function addActivityToTrip(
  trip: Trip | null,
  activity: { name: string; cost: number; city?: string; country?: string; image?: string }
): Trip {
  let targetTrip = trip;

  if (!targetTrip) {
    const existingTrip = trips.find(
      (t) =>
        t.title.toLowerCase().includes(activity.name.toLowerCase()) ||
        t.route.some((r) => r.toLowerCase() === (activity.city || "").toLowerCase())
    );

    if (existingTrip) {
      targetTrip = existingTrip;
    } else {
      const cityName = activity.city || "Destination";
      const countryName = activity.country || "Explore";

      targetTrip = {
        id: `trip-act-${Date.now()}`,
        title: `${activity.name} Trip`,
        dateRange: "Oct 15 → Oct 22, 2026",
        stops: 3,
        countries: 1,
        cover: activity.image || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=800&fit=crop&auto=format",
        status: "upcoming",
        route: [cityName, countryName],
        budget: activity.cost + 45000,
      };

      trips.unshift(targetTrip);
    }
  }

  registerNewTrip(targetTrip);

  if (!tripItineraries[targetTrip.id]) {
    tripItineraries[targetTrip.id] = getItineraryForTrip(targetTrip);
  }

  const sections = tripItineraries[targetTrip.id];
  if (sections && sections.length > 0) {
    if (!sections[0].activities.some((a) => a.name === activity.name)) {
      sections[0].activities.unshift({
        name: activity.name,
        cost: activity.cost,
      });
    }
  }

  try {
    localStorage.setItem("gt_user_trips", JSON.stringify(trips));
  } catch {
    /* ignore */
  }

  return targetTrip;
}

// Comprehensive City & Landmark Knowledge Base
const cityInfoMap: Record<string, { country: string; blurb: string; image: string; activities: { name: string; cost: number }[] }> = {
  "queenstown": {
    country: "New Zealand",
    blurb: "High alpine adventure capital on Lake Wakatipu — Milford Sound fjords, Remarkables peaks, and historic steamships.",
    image: img("1589802829985-817e51171b92", 900, 700),
    activities: [
      { name: "Milford Sound fjord scenic cruise", cost: 9240 },
      { name: "Skyline Gondola & Luge rides", cost: 3360 },
      { name: "Lake Wakatipu TSS Earnslaw steamship", cost: 4200 },
    ],
  },
  "auckland": {
    country: "New Zealand",
    blurb: "Harbor of Sails — Sky Tower panoramic view, Waitemata harbor cruises, and Waiheke Island wine tasting.",
    image: img("1507699622108-4be3aac6900f", 900, 700),
    activities: [
      { name: "Sky Tower observation deck", cost: 2100 },
      { name: "Waiheke Island vineyard wine tasting", cost: 6720 },
      { name: "Viaduct Harbour waterfront dining", cost: 4620 },
    ],
  },
  "rotorua": {
    country: "New Zealand",
    blurb: "Geothermal wonderland — bubbling mud pools, Pohutu geysers, and traditional Maori cultural hangi feast.",
    image: img("1589802829985-817e51171b92", 900, 700),
    activities: [
      { name: "Te Puia Geothermal Reserve & Geysers", cost: 3780 },
      { name: "Polynesian Spa geothermal mineral pools", cost: 2520 },
      { name: "Maori Village Cultural Performance & Hangi", cost: 5880 },
    ],
  },
  "paris": {
    country: "France",
    blurb: "City of Light — Louvre Museum, Seine river dinner cruise, and Montmartre artist alleys.",
    image: img("1502602898657-3e91760cbb34", 900, 700),
    activities: [
      { name: "Louvre Museum & Mona Lisa tour", cost: 1848 },
      { name: "Seine River sunset cruise", cost: 1428 },
      { name: "Eiffel Tower summit ascension", cost: 2520 },
    ],
  },
  "lyon": {
    country: "France",
    blurb: "Gastronomic capital of France — UNESCO Old Lyon, Fourvière Basilica, and traditional Bouchon bistros.",
    image: img("1528728329032-2972f65dfb3f", 900, 700),
    activities: [
      { name: "Vieux Lyon UNESCO secret passageways walk", cost: 0 },
      { name: "Fourvière Hill Basilica panoramic view", cost: 0 },
      { name: "Les Halles de Lyon Paul Bocuse food tasting", cost: 3360 },
    ],
  },
  "nice": {
    country: "France",
    blurb: "Azure coast capital — Promenade des Anglais, Mediterranean sea views, and Monaco day trip.",
    image: img("1533105079780-92b9be482077", 900, 700),
    activities: [
      { name: "Promenade des Anglais Mediterranean walk", cost: 0 },
      { name: "Castle Hill (Colline du Château) viewpoint", cost: 0 },
      { name: "Monaco & Monte Carlo casino day excursion", cost: 4200 },
    ],
  },
  "delhi": {
    country: "India",
    blurb: "Mughal capital — Red Fort, Qutub Minar, and Chandni Chowk street food rickshaw trail.",
    image: img("1587474260584-136574528ed5", 900, 700),
    activities: [
      { name: "Red Fort & Jama Masjid heritage tour", cost: 840 },
      { name: "Chandni Chowk food walk & rickshaw ride", cost: 1260 },
      { name: "Humayun's Tomb Mughal architecture walk", cost: 1008 },
    ],
  },
  "agra": {
    country: "India",
    blurb: "City of the Taj Mahal — world wonder at sunrise, Agra Fort, and Mehtab Bagh moonlit garden.",
    image: img("1564507592333-c60657eea523", 900, 700),
    activities: [
      { name: "Taj Mahal sunrise guided tour", cost: 1260 },
      { name: "Agra Fort Mughal palace walk", cost: 840 },
      { name: "Mehtab Bagh sunset view across Yamuna", cost: 420 },
    ],
  },
  "jaipur": {
    country: "India",
    blurb: "The Royal Pink City — Amber Fort, Hawa Mahal palace of winds, and Rajasthani thali feasts.",
    image: img("1477587458883-47145ed94245", 900, 700),
    activities: [
      { name: "Amber Fort & Jal Mahal palace view", cost: 1008 },
      { name: "Hawa Mahal & City Palace museum", cost: 1260 },
      { name: "Chokhi Dhani traditional cultural dinner", cost: 2100 },
    ],
  },
  "mumbai": {
    country: "India",
    blurb: "City of Dreams — Gateway of India, Marine Drive Queen's Necklace, and Colaba art district.",
    image: img("1570168007204-dfb528c6958f", 900, 700),
    activities: [
      { name: "Gateway of India & Taj Mahal Palace heritage walk", cost: 0 },
      { name: "Marine Drive sunset promenade walk", cost: 0 },
      { name: "Elephanta Caves island ferry tour", cost: 1260 },
    ],
  },
  "lonavala": {
    country: "India",
    blurb: "Mist-covered mountain pass — Tiger's Leap cliff view, Karla Caves, and waterfall valleys.",
    image: img("1544551763-46a013bb70d5", 900, 700),
    activities: [
      { name: "Tiger's Leap & Rajmachi Point trek", cost: 0 },
      { name: "Karla & Bhaja 2nd-century Buddhist caves", cost: 420 },
      { name: "Bushi Dam monsoon waterfall trail", cost: 0 },
    ],
  },
  "goa": {
    country: "India",
    blurb: "Sunny coastal paradise — Panaji Fontainhas Latin Quarter, Baga watersports, and Palolem bay.",
    image: img("1512343879784-a960bf40e7f2", 900, 700),
    activities: [
      { name: "Panaji Fontainhas Latin Quarter heritage walk", cost: 840 },
      { name: "Baga & Calangute beach water sports", cost: 2520 },
      { name: "Dudhsagar Waterfalls jungle jeep safari", cost: 2940 },
    ],
  },
  "tokyo": {
    country: "Japan",
    blurb: "Neon metropolis — Senso-ji Temple Asakusa, Shibuya Sky observatory, and Tsukiji sushi market.",
    image: img("1503899036084-c55cdd92da26", 900, 700),
    activities: [
      { name: "Senso-ji Temple & Nakamise street", cost: 0 },
      { name: "Shibuya Sky 360-degree rooftop deck", cost: 1848 },
      { name: "Tsukiji outer market fresh sushi tasting", cost: 3528 },
    ],
  },
  "hakone": {
    country: "Japan",
    blurb: "Hot spring mountain retreat — Lake Ashi pirate boat cruise and views of snow-capped Mt. Fuji.",
    image: img("1578637387939-43c525550085", 900, 700),
    activities: [
      { name: "Onsen hot spring ryokan stay", cost: 13860 },
      { name: "Lake Ashi pirate ship cruise", cost: 1260 },
      { name: "Owakudani volcanic black egg valley", cost: 840 },
    ],
  },
  "kyoto": {
    country: "Japan",
    blurb: "Cultural heart of Japan — Fushimi Inari torii gate trails, Arashiyama Bamboo Grove, and Golden Pavilion.",
    image: img("1493976040374-85c8e12f0c0e", 900, 700),
    activities: [
      { name: "Fushimi Inari 10,000 torii gates trail", cost: 0 },
      { name: "Arashiyama Bamboo Grove walk", cost: 1512 },
      { name: "Kinkaku-ji Golden Pavilion garden", cost: 840 },
    ],
  },
  "osaka": {
    country: "Japan",
    blurb: "Japan's street food capital — Dotonbori neon signs, takoyaki stalls, and Osaka Castle park.",
    image: img("1590559899731-a382839e5549", 900, 700),
    activities: [
      { name: "Dotonbori street food & octopus ball crawl", cost: 2352 },
      { name: "Universal Studios Japan theme park", cost: 6888 },
      { name: "Osaka Castle & cherry blossom gardens", cost: 672 },
    ],
  },
  "reykjavik": {
    country: "Iceland",
    blurb: "Capital of fire and ice — geothermal Harpa concert hall, Old Harbor seafood, and Hallgrímskirkja views.",
    image: img("1517411032315-54ef2cb783bb", 900, 700),
    activities: [
      { name: "Hallgrímskirkja tower view", cost: 1260 },
      { name: "Blue Lagoon geothermal spa bath", cost: 8400 },
      { name: "Old Harbor lobster soup tasting", cost: 2100 },
    ],
  },
  "golden circle": {
    country: "Iceland",
    blurb: "Geothermal wonders — Thingvellir tectonic rift valley, roaring Gullfoss waterfall, and Strokkur geysir eruptions.",
    image: img("1504893524553-b855bce32c67", 900, 700),
    activities: [
      { name: "Thingvellir National Park tectonic walk", cost: 0 },
      { name: "Gullfoss double-cascade waterfall", cost: 0 },
      { name: "Strokkur geysir eruption viewing", cost: 0 },
    ],
  },
  "vik": {
    country: "Iceland",
    blurb: "Dramatic black sand beaches, roaring Skógafoss waterfalls, and basalt sea stacks.",
    image: img("1529963183134-61a90db47eaf", 900, 700),
    activities: [
      { name: "Reynisfjara Black Sand Beach basalt columns", cost: 0 },
      { name: "Skógafoss waterfall rainbow trail", cost: 0 },
      { name: "Seljalandsfoss behind-the-falls walk", cost: 0 },
    ],
  },
  "zurich": {
    country: "Switzerland",
    blurb: "Old Town charm — Grossmünster twin towers, Bahnhofstrasse shopping, and Lake Zurich boat tours.",
    image: img("1515488042361-ee00e0ddd4e4", 900, 700),
    activities: [
      { name: "Old Town Grossmünster walk", cost: 1512 },
      { name: "Lake Zurich boat cruise", cost: 2184 },
      { name: "Lindt Home of Chocolate tour", cost: 2856 },
    ],
  },
  "interlaken": {
    country: "Switzerland",
    blurb: "High alpine hub between Lake Thun and Lake Brienz — Jungfraujoch Top of Europe rail.",
    image: img("1530122037265-a5f1f91d3b99", 900, 700),
    activities: [
      { name: "Jungfraujoch Top of Europe rail excursion", cost: 18480 },
      { name: "Grindelwald First cliff walk", cost: 4200 },
      { name: "Harder Kulm panoramic lunch", cost: 3780 },
    ],
  },
  "zermatt": {
    country: "Switzerland",
    blurb: "Car-free mountain resort village underneath the iconic silhouette of the Matterhorn peak.",
    image: img("1502784444187-359ac186c5bb", 900, 700),
    activities: [
      { name: "Gornergrat cogwheel train Matterhorn view", cost: 9240 },
      { name: "Matterhorn Glacier Paradise cable car", cost: 8400 },
      { name: "Swiss fondue dinner in alpine chalet", cost: 4620 },
    ],
  },
};

// Intermediate city suggestions by route pair
function getIntermediateStop(start: string, end: string): { city: string; country: string; blurb: string; image: string; activities: { name: string; cost: number }[] } {
  const corpus = `${start} ${end}`.toLowerCase();

  if (corpus.includes("paris") && (corpus.includes("nice") || corpus.includes("rome"))) {
    return cityInfoMap["lyon"];
  }
  if (corpus.includes("delhi") && corpus.includes("jaipur")) {
    return cityInfoMap["agra"];
  }
  if (corpus.includes("mumbai") && corpus.includes("goa")) {
    return cityInfoMap["lonavala"];
  }
  if (corpus.includes("tokyo") && (corpus.includes("osaka") || corpus.includes("kyoto"))) {
    return cityInfoMap["hakone"];
  }
  if ((corpus.includes("queenstown") || corpus.includes("auckland")) && (corpus.includes("queenstown") || corpus.includes("auckland"))) {
    return cityInfoMap["rotorua"];
  }
  if (corpus.includes("zurich") && corpus.includes("zermatt")) {
    return cityInfoMap["interlaken"];
  }
  if (corpus.includes("reykjavik") && corpus.includes("vik")) {
    return cityInfoMap["golden circle"];
  }

  // Universal dynamic intermediate waypoint
  const countryName = start.includes(",") ? start.split(",")[1].trim() : (end.includes(",") ? end.split(",")[1].trim() : "Region");
  const startName = start.split(",")[0].trim();
  const endName = end.split(",")[0].trim();

  return {
    city: `${startName} & ${endName} Heritage Waypoint`,
    country: countryName,
    blurb: `Scenic transit stop between ${startName} and ${endName}: Discover hidden countryside valleys, regional markets, and historic viewpoints.`,
    image: img("1499856871958-5b9627545d1a", 900, 700),
    activities: [
      { name: `${startName} Countryside Scenic Trail`, cost: 1680 },
      { name: `Regional Craft & Farmers Market Walk`, cost: 1260 },
      { name: `Historic Mountain Pass & Viewpoint`, cost: 2100 },
    ],
  };
}

// Helper to look up or generate a single city stop
function resolveCityStop(rawName: string, fallbackCountry: string): { city: string; country: string; blurb: string; image: string; activities: { name: string; cost: number }[] } {
  const cleanName = rawName.split(",")[0].trim();
  const key = cleanName.toLowerCase();
  const explicitCountry = rawName.includes(",") ? rawName.split(",")[1].trim() : fallbackCountry;

  // Fuzzy match key in cityInfoMap
  for (const mapKey of Object.keys(cityInfoMap)) {
    if (key.includes(mapKey) || mapKey.includes(key)) {
      const match = cityInfoMap[mapKey];
      return {
        ...match,
        city: cleanName,
        country: explicitCountry && explicitCountry !== "Destination" && explicitCountry !== "Region" ? explicitCountry : match.country,
      };
    }
  }

  // Reliable high-resolution travel fallback photo
  return {
    city: cleanName,
    country: explicitCountry,
    blurb: `Explore the vibrant landmarks, authentic local culinary highlights, and cultural heritage of ${cleanName}.`,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&h=700&fit=crop&auto=format",
    activities: [
      { name: `${cleanName} Iconic Landmarks & Guided Walk`, cost: 2520 },
      { name: `Authentic ${cleanName} Culinary & Market Tasting`, cost: 3780 },
      { name: `${cleanName} Cultural Museums & Scenic Viewpoint`, cost: 2100 },
    ],
  };
}

export function getItineraryForTrip(trip: Trip): Section[] {
  // Check if predefined sample trip
  if (tripItineraries[trip.id]) {
    return tripItineraries[trip.id];
  }

  const extractedPlaces = trip.route.filter((p) => p && p.trim().length > 0);
  const startRaw = extractedPlaces[0] || trip.title.replace(/in \d+ days/i, "").trim() || "Starting Place";
  const endRaw = extractedPlaces.length > 1 ? extractedPlaces[extractedPlaces.length - 1] : "";
  const inferredCountry = trip.title.includes(",") ? trip.title.split(",")[1].trim() : "Destination";

  const stopsList: { city: string; country: string; blurb: string; image: string; activities: { name: string; cost: number }[] }[] = [];

  // STOP 1: STRICTLY ALWAYS THE USER'S EXACT STARTING PLACE
  stopsList.push(resolveCityStop(startRaw, inferredCountry));

  // MIDDLE STOPS: REAL INTERMEDIATE STOPS OR USER'S PICKED PLACES
  if (extractedPlaces.length > 2) {
    // If user explicitly picked intermediate places, add them
    for (let i = 1; i < extractedPlaces.length - 1; i++) {
      stopsList.push(resolveCityStop(extractedPlaces[i], inferredCountry));
    }
  } else if (endRaw && endRaw.toLowerCase().trim() !== startRaw.toLowerCase().trim()) {
    // Dynamically interpose a REAL intermediate city between start and end
    stopsList.push(getIntermediateStop(startRaw, endRaw));
  } else {
    // If only 1 place entered, generate 2 additional distinct real district stops for that city
    const startName = startRaw.split(",")[0].trim();
    stopsList.push({
      city: `${startName} Historic Old Town`,
      country: inferredCountry,
      blurb: `Explore the historic core of ${startName} — architectural landmarks, art museums, and traditional artisan shops.`,
      image: img("1499856871958-5b9627545d1a", 900, 700),
      activities: [
        { name: `${startName} Old Town Heritage Walk`, cost: 1680 },
        { name: `Artisan Markets & Craft Tasting`, cost: 2100 },
        { name: `${startName} Cathedral & Historic Tower`, cost: 1260 },
      ],
    });
    stopsList.push({
      city: `${startName} Scenic Bay & Parks`,
      country: inferredCountry,
      blurb: `Unwind along ${startName}'s scenic waterfront, botanical gardens, and panoramic hilltop vistas.`,
      image: img("1502784444187-359ac186c5bb", 900, 700),
      activities: [
        { name: `${startName} Waterfront Promenade Sunset Walk`, cost: 0 },
        { name: `Botanical Gardens & Hilltop Overlook`, cost: 840 },
        { name: `Harbor Boat Excursion & Dinner`, cost: 3360 },
      ],
    });
  }

  // FINAL STOP: STRICTLY ALWAYS THE USER'S EXACT ENDING PLACE (if distinct)
  if (endRaw && endRaw.toLowerCase().trim() !== startRaw.toLowerCase().trim()) {
    stopsList.push(resolveCityStop(endRaw, inferredCountry));
  }

  // Dynamic Location-Weighted Budget Distribution for Itinerary Stops
  const totalTripBudget = trip.budget || 165000;
  const count = stopsList.length;

  // Location weight distribution factors (e.g. 42%, 26%, 32% for 3-stop trips)
  const weightRatiosMap: Record<number, number[]> = {
    1: [1.0],
    2: [0.58, 0.42],
    3: [0.42, 0.26, 0.32],
    4: [0.35, 0.22, 0.25, 0.18],
  };

  const weights = weightRatiosMap[count] || Array.from({ length: count }, (_, idx) => (idx === 0 ? 0.4 : 0.6 / (count - 1)));

  return stopsList.map((stop, i) => {
    const stopBudget = Math.round(totalTripBudget * (weights[i] || 1 / count));

    return {
      id: `dyn-${trip.id}-${i}`,
      city: stop.city,
      country: stop.country,
      blurb: stop.blurb,
      dateRange: `Day ${i * 3 + 1} → Day ${(i + 1) * 3}`,
      budget: stopBudget,
      image: stop.image,
      activities: stop.activities.map((act) => ({
        name: act.name,
        // Scale activity costs proportionally to stop budget
        cost: Math.round(act.cost * (stopBudget / (totalTripBudget / count))),
      })),
    };
  });
}

export const budgetBreakdown = [
  { category: "Stay", amount: 68880, color: "#f0503c" },
  { category: "Transport", amount: 45360, color: "#2f5d50" },
  { category: "Food", amount: 38640, color: "#f2b544" },
  { category: "Activities", amount: 26880, color: "#c98a4b" },
];
