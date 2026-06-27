export type SportKey = "football" | "basketball" | "cricket" | "tennis" | "baseball";

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string; // emoji used as logo
  color: string;
}

export interface GameEvent {
  minute: number;
  type: "goal" | "yellow_card" | "red_card" | "substitution" | "basket" | "wicket" | "ace" | "run" | "timeout";
  team: "home" | "away";
  description: string;
}

export interface Game {
  id: string;
  sport: SportKey;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  status: "live" | "finished" | "upcoming";
  minute?: string; // e.g. "67'" or "Q3 4:32" or "Over 12"
  startTime: string; // ISO string
  venue: string;
  events: GameEvent[];
  homeStats: Record<string, string | number>;
  awayStats: Record<string, string | number>;
}

const teams: Record<string, Team> = {
  // Football
  mancity:   { id: "mancity",   name: "Manchester City",   shortName: "MCI", logo: "🔵", color: "#6CABDD" },
  liverpool: { id: "liverpool", name: "Liverpool",          shortName: "LIV", logo: "🔴", color: "#C8102E" },
  arsenal:   { id: "arsenal",   name: "Arsenal",            shortName: "ARS", logo: "🟥", color: "#EF0107" },
  chelsea:   { id: "chelsea",   name: "Chelsea",            shortName: "CHE", logo: "💙", color: "#034694" },
  barcelona: { id: "barcelona", name: "FC Barcelona",       shortName: "BAR", logo: "🔵🔴", color: "#A50044" },
  realmadrid:{ id: "realmadrid",name: "Real Madrid",        shortName: "RMA", logo: "⚪", color: "#FEBE10" },
  // Basketball
  lakers:    { id: "lakers",    name: "LA Lakers",          shortName: "LAL", logo: "💛", color: "#552583" },
  warriors:  { id: "warriors",  name: "Golden State Warriors", shortName: "GSW", logo: "💙", color: "#1D428A" },
  bulls:     { id: "bulls",     name: "Chicago Bulls",      shortName: "CHI", logo: "🐂", color: "#CE1141" },
  celtics:   { id: "celtics",   name: "Boston Celtics",     shortName: "BOS", logo: "🍀", color: "#007A33" },
  // Cricket
  india:     { id: "india",     name: "India",              shortName: "IND", logo: "🇮🇳", color: "#0033A0" },
  australia: { id: "australia", name: "Australia",          shortName: "AUS", logo: "🇦🇺", color: "#FFCD00" },
  england:   { id: "england",   name: "England",            shortName: "ENG", logo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", color: "#003366" },
  pakistan:  { id: "pakistan",  name: "Pakistan",           shortName: "PAK", logo: "🇵🇰", color: "#009900" },
  // Tennis
  djokovic:  { id: "djokovic",  name: "N. Djokovic",        shortName: "DJO", logo: "🎾", color: "#0057A8" },
  alcaraz:   { id: "alcaraz",   name: "C. Alcaraz",         shortName: "ALC", logo: "🎾", color: "#C60B1E" },
  sinner:    { id: "sinner",    name: "J. Sinner",          shortName: "SIN", logo: "🎾", color: "#009246" },
  medvedev:  { id: "medvedev",  name: "D. Medvedev",        shortName: "MED", logo: "🎾", color: "#D52B1E" },
  // Baseball
  yankees:   { id: "yankees",   name: "NY Yankees",         shortName: "NYY", logo: "⚾", color: "#003087" },
  redsox:    { id: "redsox",    name: "Boston Red Sox",     shortName: "BRS", logo: "🧦", color: "#BD3039" },
};

export const games: Game[] = [
  // ── FOOTBALL ────────────────────────────────────────────────────────────────
  {
    id: "f1",
    sport: "football",
    homeTeam: teams.mancity,
    awayTeam: teams.liverpool,
    homeScore: 2,
    awayScore: 1,
    status: "live",
    minute: "67'",
    startTime: "2026-06-27T14:00:00Z",
    venue: "Etihad Stadium, Manchester",
    events: [
      { minute: 12, type: "goal", team: "home", description: "Haaland scores from close range" },
      { minute: 34, type: "yellow_card", team: "away", description: "Robertson — foul on Bernardo" },
      { minute: 45, type: "goal", team: "away", description: "Salah equalises with a curler" },
      { minute: 58, type: "goal", team: "home", description: "De Bruyne screamer from 25 yards" },
      { minute: 63, type: "substitution", team: "away", description: "Jota on for Díaz" },
    ],
    homeStats: { Possession: "61%", Shots: 14, "Shots on Target": 6, Corners: 7, Fouls: 9 },
    awayStats:  { Possession: "39%", Shots: 7,  "Shots on Target": 3, Corners: 3, Fouls: 13 },
  },
  {
    id: "f2",
    sport: "football",
    homeTeam: teams.barcelona,
    awayTeam: teams.realmadrid,
    homeScore: 0,
    awayScore: 0,
    status: "live",
    minute: "23'",
    startTime: "2026-06-27T15:00:00Z",
    venue: "Camp Nou, Barcelona",
    events: [
      { minute: 8, type: "yellow_card", team: "away", description: "Militão — late challenge" },
    ],
    homeStats: { Possession: "55%", Shots: 5, "Shots on Target": 1, Corners: 4, Fouls: 6 },
    awayStats:  { Possession: "45%", Shots: 4, "Shots on Target": 2, Corners: 2, Fouls: 8 },
  },
  {
    id: "f3",
    sport: "football",
    homeTeam: teams.arsenal,
    awayTeam: teams.chelsea,
    homeScore: 3,
    awayScore: 2,
    status: "finished",
    startTime: "2026-06-26T17:30:00Z",
    venue: "Emirates Stadium, London",
    events: [
      { minute: 5,  type: "goal", team: "home", description: "Saka opens the scoring" },
      { minute: 22, type: "goal", team: "away", description: "Palmer equalises" },
      { minute: 40, type: "goal", team: "home", description: "Martinelli makes it 2-1" },
      { minute: 55, type: "goal", team: "away", description: "Jackson pokes home" },
      { minute: 78, type: "goal", team: "home", description: "Ødegaard wins it with a free kick" },
    ],
    homeStats: { Possession: "52%", Shots: 17, "Shots on Target": 8, Corners: 9, Fouls: 11 },
    awayStats:  { Possession: "48%", Shots: 12, "Shots on Target": 5, Corners: 5, Fouls: 14 },
  },
  // ── BASKETBALL ──────────────────────────────────────────────────────────────
  {
    id: "b1",
    sport: "basketball",
    homeTeam: teams.lakers,
    awayTeam: teams.warriors,
    homeScore: 87,
    awayScore: 91,
    status: "live",
    minute: "Q3 4:32",
    startTime: "2026-06-27T01:00:00Z",
    venue: "Crypto.com Arena, Los Angeles",
    events: [
      { minute: 1,  type: "basket", team: "away", description: "Curry — 3-pointer from the logo" },
      { minute: 8,  type: "basket", team: "home", description: "LeBron — driving dunk" },
      { minute: 15, type: "timeout", team: "home", description: "Lakers timeout" },
      { minute: 22, type: "basket", team: "away", description: "Thompson — corner three" },
    ],
    homeStats: { FG: "41%", "3PT": "28%", FT: "80%", Rebounds: 32, Assists: 18, Turnovers: 9 },
    awayStats:  { FG: "47%", "3PT": "42%", FT: "85%", Rebounds: 35, Assists: 22, Turnovers: 6 },
  },
  {
    id: "b2",
    sport: "basketball",
    homeTeam: teams.bulls,
    awayTeam: teams.celtics,
    homeScore: 112,
    awayScore: 105,
    status: "finished",
    startTime: "2026-06-26T23:00:00Z",
    venue: "United Center, Chicago",
    events: [
      { minute: 5,  type: "basket", team: "home", description: "DeRozan mid-range jumper" },
      { minute: 12, type: "basket", team: "away", description: "Tatum step-back three" },
      { minute: 30, type: "basket", team: "home", description: "LaVine — alley-oop dunk" },
    ],
    homeStats: { FG: "50%", "3PT": "38%", FT: "77%", Rebounds: 44, Assists: 25, Turnovers: 7 },
    awayStats:  { FG: "46%", "3PT": "34%", FT: "82%", Rebounds: 40, Assists: 21, Turnovers: 11 },
  },
  // ── CRICKET ─────────────────────────────────────────────────────────────────
  {
    id: "c1",
    sport: "cricket",
    homeTeam: teams.india,
    awayTeam: teams.australia,
    homeScore: 287,
    awayScore: 214,
    status: "live",
    minute: "Over 38.4",
    startTime: "2026-06-27T05:00:00Z",
    venue: "Wankhede Stadium, Mumbai",
    events: [
      { minute: 5,  type: "wicket", team: "away", description: "Warner b. Bumrah 0" },
      { minute: 12, type: "wicket", team: "away", description: "Labuschagne c. Kohli b. Shami 34" },
      { minute: 20, type: "run",    team: "away", description: "Smith hits a six over mid-wicket" },
      { minute: 35, type: "wicket", team: "away", description: "Smith lbw b. Jadeja 67" },
    ],
    homeStats: { Runs: 287, Wickets: 0, Overs: "50.0", "Run Rate": "5.74", Boundaries: 28, Sixes: 8 },
    awayStats:  { Runs: 214, Wickets: 5, Overs: "38.4", "Run Rate": "5.53", Boundaries: 19, Sixes: 4 },
  },
  {
    id: "c2",
    sport: "cricket",
    homeTeam: teams.england,
    awayTeam: teams.pakistan,
    homeScore: 0,
    awayScore: 0,
    status: "upcoming",
    startTime: "2026-06-28T10:00:00Z",
    venue: "Lord's Cricket Ground, London",
    events: [],
    homeStats: {},
    awayStats:  {},
  },
  // ── TENNIS ──────────────────────────────────────────────────────────────────
  {
    id: "t1",
    sport: "tennis",
    homeTeam: teams.djokovic,
    awayTeam: teams.alcaraz,
    homeScore: 1,
    awayScore: 2,
    status: "live",
    minute: "Set 3 • 4-3",
    startTime: "2026-06-27T12:00:00Z",
    venue: "Centre Court, Wimbledon",
    events: [
      { minute: 1, type: "ace", team: "home", description: "Djokovic ace — 216 km/h" },
      { minute: 2, type: "ace", team: "away", description: "Alcaraz ace — 228 km/h" },
    ],
    homeStats: { Aces: 8, "Double Faults": 2, "1st Serve %": "68%", "Winners": 34, "Unforced Errors": 18 },
    awayStats:  { Aces: 11, "Double Faults": 3, "1st Serve %": "72%", "Winners": 41, "Unforced Errors": 22 },
  },
  {
    id: "t2",
    sport: "tennis",
    homeTeam: teams.sinner,
    awayTeam: teams.medvedev,
    homeScore: 2,
    awayScore: 0,
    status: "finished",
    startTime: "2026-06-26T13:00:00Z",
    venue: "Court Philippe-Chatrier, Roland Garros",
    events: [],
    homeStats: { Aces: 6, "Double Faults": 1, "1st Serve %": "75%", "Winners": 38, "Unforced Errors": 14 },
    awayStats:  { Aces: 4, "Double Faults": 4, "1st Serve %": "61%", "Winners": 27, "Unforced Errors": 29 },
  },
  // ── BASEBALL ────────────────────────────────────────────────────────────────
  {
    id: "bb1",
    sport: "baseball",
    homeTeam: teams.yankees,
    awayTeam: teams.redsox,
    homeScore: 5,
    awayScore: 3,
    status: "live",
    minute: "7th Inn.",
    startTime: "2026-06-27T18:00:00Z",
    venue: "Yankee Stadium, New York",
    events: [
      { minute: 1, type: "run", team: "home", description: "Judge — 2-run homer to right field" },
      { minute: 3, type: "run", team: "away", description: "Devers — solo shot over the wall" },
    ],
    homeStats: { Hits: 9, Errors: 0, "Left on Base": 6, HR: 2, RBI: 5, ERA: "3.20" },
    awayStats:  { Hits: 7, Errors: 1, "Left on Base": 5, HR: 1, RBI: 3, ERA: "4.10" },
  },
];

export const sports: { key: SportKey; label: string; icon: string }[] = [
  { key: "football",   label: "Football",   icon: "⚽" },
  { key: "basketball", label: "Basketball", icon: "🏀" },
  { key: "cricket",    label: "Cricket",    icon: "🏏" },
  { key: "tennis",     label: "Tennis",     icon: "🎾" },
  { key: "baseball",   label: "Baseball",   icon: "⚾" },
];

export function getGamesByStatus(status: Game["status"]) {
  return games.filter((g) => g.status === status);
}

export function getGamesBySport(sport: SportKey) {
  return games.filter((g) => g.sport === sport);
}

export function getGameById(id: string) {
  return games.find((g) => g.id === id);
}
