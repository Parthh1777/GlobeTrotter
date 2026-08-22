export type City = {
  name: string;
  country: string;
  region: string;
  costIndex: number;
  image: string;
};

export type Trip = {
  id: string;
  title: string;
  dateRange: string;
  stops: number;
  countries: number;
  cover: string;
  status: "upcoming" | "past" | "planning";
  route: string[];
};

const img = (id: string, w = 800, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

export const regions: City[] = [
  { name: "Kyoto", country: "Japan", region: "Asia", costIndex: 3, image: img("1493976040374-85c8e12f0c0e") },
  { name: "Lisbon", country: "Portugal", region: "Europe", costIndex: 2, image: img("1585208798174-6cedd86e019a") },
  { name: "Marrakech", country: "Morocco", region: "Africa", costIndex: 2, image: img("1597212618440-806262de4f6b") },
  { name: "Reykjavík", country: "Iceland", region: "Europe", costIndex: 4, image: img("1504284769763-79b32d1d3a5b") },
  { name: "Oaxaca", country: "Mexico", region: "Americas", costIndex: 1, image: img("1518105779142-d975f22f1b0a") },
];

export const suggestions: City[] = [
  { name: "Santorini", country: "Greece", region: "Europe", costIndex: 4, image: img("1570077188670-e3a8d69ac5ff") },
  { name: "Bali", country: "Indonesia", region: "Asia", costIndex: 2, image: img("1537996194471-e657df975ab4") },
  { name: "Cape Town", country: "South Africa", region: "Africa", costIndex: 2, image: img("1580060839134-75a5edca2e99") },
  { name: "Queenstown", country: "New Zealand", region: "Oceania", costIndex: 4, image: img("1589802829985-817e51171b92") },
  { name: "Hanoi", country: "Vietnam", region: "Asia", costIndex: 1, image: img("1509923468220-c9c5e2f6c1f9") },
  { name: "Cusco", country: "Peru", region: "Americas", costIndex: 2, image: img("1526392060635-9d6019884377") },
];

export const trips: Trip[] = [
  {
    id: "t1",
    title: "Europe in 10 Days",
    dateRange: "Sep 4 – Sep 14, 2025",
    stops: 3,
    countries: 3,
    cover: img("1499856871958-5b9627545d1a", 1200, 800),
    status: "upcoming",
    route: ["Paris", "Rome", "Amsterdam"],
  },
  {
    id: "t2",
    title: "Japan Slow Travel",
    dateRange: "Mar 12 – Mar 26, 2025",
    stops: 4,
    countries: 1,
    cover: img("1528360983277-13d401cdc186", 1200, 800),
    status: "past",
    route: ["Tokyo", "Hakone", "Kyoto", "Osaka"],
  },
  {
    id: "t3",
    title: "Coastal Portugal",
    dateRange: "Jun 1 – Jun 9, 2025",
    stops: 3,
    countries: 1,
    cover: img("1555881400-74d7acaacd8b", 1200, 800),
    status: "past",
    route: ["Lisbon", "Sintra", "Porto"],
  },
];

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

export const itinerary: Section[] = [
  {
    id: "s1",
    city: "Paris",
    country: "France",
    blurb: "Kick-off in the City of Light — museums, riverside walks, and pastries at dawn.",
    dateRange: "Sep 4 → Sep 7",
    budget: 640,
    image: img("1502602898657-3e91760cbb34", 900, 700),
    activities: [
      { name: "Louvre Museum", cost: 17 },
      { name: "Seine river cruise", cost: 15 },
      { name: "Montmartre food walk", cost: 45 },
    ],
  },
  {
    id: "s2",
    city: "Rome",
    country: "Italy",
    blurb: "Ancient ruins by day, trattorias by night. Three days of history and carbs.",
    dateRange: "Sep 7 → Sep 11",
    budget: 520,
    image: img("1552832230-c0197dd311b5", 900, 700),
    activities: [
      { name: "Colosseum + Forum", cost: 24 },
      { name: "Vatican Museums", cost: 20 },
      { name: "Trastevere dinner", cost: 40 },
    ],
  },
  {
    id: "s3",
    city: "Amsterdam",
    country: "Netherlands",
    blurb: "Wind down along the canals — bikes, galleries, and golden-hour bridges.",
    dateRange: "Sep 11 → Sep 14",
    budget: 480,
    image: img("1534351590666-13e3e96b5017", 900, 700),
    activities: [
      { name: "Van Gogh Museum", cost: 22 },
      { name: "Canal bike tour", cost: 18 },
      { name: "Jordaan cafés", cost: 30 },
    ],
  },
];

export const budgetBreakdown = [
  { category: "Stay", amount: 820, color: "#f0503c" },
  { category: "Transport", amount: 540, color: "#2f5d50" },
  { category: "Food", amount: 460, color: "#f2b544" },
  { category: "Activities", amount: 320, color: "#c98a4b" },
];
