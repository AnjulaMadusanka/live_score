import { Game, GameEvent, Team } from "./data";

const SPORTS_KEY = process.env.API_SPORTS_KEY!;

const footballHeaders = { "x-apisports-key": SPORTS_KEY };
const basketballHeaders = { "x-apisports-key": SPORTS_KEY };
const baseballHeaders = { "x-apisports-key": SPORTS_KEY };

function today() {
  return new Date().toISOString().split("T")[0];
}

// ── FOOTBALL ────────────────────────────────────────────────────────────────

function mapFootballStatus(short: string, elapsed: number | null): Game["status"] {
  if (["1H", "2H", "ET", "P", "BT"].includes(short)) return "live";
  if (["FT", "AET", "PEN"].includes(short)) return "finished";
  return "upcoming";
}

function mapFootballEvents(raw: RawFootballEvent[], homeTeamId: number): GameEvent[] {
  return (raw ?? []).map((e) => {
    const isHome = e.team.id === homeTeamId;
    let type: GameEvent["type"] = "substitution";
    if (e.type === "Goal") type = "goal";
    else if (e.type === "Card" && e.detail === "Yellow Card") type = "yellow_card";
    else if (e.type === "Card" && e.detail === "Red Card") type = "red_card";
    else if (e.type === "subst") type = "substitution";

    return {
      minute: e.time.elapsed,
      type,
      team: isHome ? "home" : "away",
      description: e.player?.name
        ? `${e.player.name}${e.assist?.name ? ` (assist: ${e.assist.name})` : ""}`
        : e.detail,
    };
  });
}

export async function fetchLiveFootball(): Promise<Game[]> {
  const res = await fetch("https://v3.football.api-sports.io/fixtures?live=all", {
    headers: footballHeaders,
    next: { revalidate: 30 },
  });
  const json: FootballResponse = await res.json();
  return (json.response ?? []).map((f) => mapFootballFixture(f));
}

export async function fetchTodayFootball(): Promise<Game[]> {
  const res = await fetch(`https://v3.football.api-sports.io/fixtures?date=${today()}`, {
    headers: footballHeaders,
    next: { revalidate: 60 },
  });
  const json: FootballResponse = await res.json();
  return (json.response ?? []).map((f) => mapFootballFixture(f));
}

function mapFootballFixture(f: RawFootballFixture): Game {
  const homeTeam: Team = {
    id: String(f.teams.home.id),
    name: f.teams.home.name,
    shortName: f.teams.home.name.slice(0, 3).toUpperCase(),
    logo: f.teams.home.logo,
    color: "#4f8ef7",
  };
  const awayTeam: Team = {
    id: String(f.teams.away.id),
    name: f.teams.away.name,
    shortName: f.teams.away.name.slice(0, 3).toUpperCase(),
    logo: f.teams.away.logo,
    color: "#ef4444",
  };

  const status = mapFootballStatus(f.fixture.status.short, f.fixture.status.elapsed);
  const minute = f.fixture.status.elapsed ? `${f.fixture.status.elapsed}'` : undefined;

  return {
    id: `football-${f.fixture.id}`,
    sport: "football",
    homeTeam,
    awayTeam,
    homeScore: f.goals.home ?? 0,
    awayScore: f.goals.away ?? 0,
    status,
    minute,
    startTime: f.fixture.date,
    venue: [f.fixture.venue.name, f.fixture.venue.city].filter(Boolean).join(", "),
    events: mapFootballEvents(f.events ?? [], f.teams.home.id),
    homeStats: {},
    awayStats: {},
  };
}

// ── BASKETBALL ───────────────────────────────────────────────────────────────

function mapBasketballStatus(short: string): Game["status"] {
  if (["Q1", "Q2", "Q3", "Q4", "OT", "BT"].includes(short)) return "live";
  if (["FT", "AOT"].includes(short)) return "finished";
  return "upcoming";
}

export async function fetchTodayBasketball(): Promise<Game[]> {
  const res = await fetch(`https://v1.basketball.api-sports.io/games?date=${today()}`, {
    headers: basketballHeaders,
    next: { revalidate: 30 },
  });
  const json: BasketballResponse = await res.json();
  return (json.response ?? []).map((g) => {
    const homeTeam: Team = {
      id: String(g.teams.home.id),
      name: g.teams.home.name,
      shortName: g.teams.home.name.slice(0, 3).toUpperCase(),
      logo: g.teams.home.logo,
      color: "#4f8ef7",
    };
    const awayTeam: Team = {
      id: String(g.teams.away.id),
      name: g.teams.away.name,
      shortName: g.teams.away.name.slice(0, 3).toUpperCase(),
      logo: g.teams.away.logo,
      color: "#ef4444",
    };

    const status = mapBasketballStatus(g.status.short);
    const minute = g.status.timer ? `${g.status.short} ${g.status.timer}` : g.status.short;

    return {
      id: `basketball-${g.id}`,
      sport: "basketball" as const,
      homeTeam,
      awayTeam,
      homeScore: g.scores.home.total ?? 0,
      awayScore: g.scores.away.total ?? 0,
      status,
      minute: status === "live" ? minute : undefined,
      startTime: g.date,
      venue: g.venue ?? "TBD",
      events: [],
      homeStats: {
        "Q1": g.scores.home.quarter_1 ?? 0,
        "Q2": g.scores.home.quarter_2 ?? 0,
        "Q3": g.scores.home.quarter_3 ?? 0,
        "Q4": g.scores.home.quarter_4 ?? 0,
      },
      awayStats: {
        "Q1": g.scores.away.quarter_1 ?? 0,
        "Q2": g.scores.away.quarter_2 ?? 0,
        "Q3": g.scores.away.quarter_3 ?? 0,
        "Q4": g.scores.away.quarter_4 ?? 0,
      },
    };
  });
}

// ── BASEBALL ─────────────────────────────────────────────────────────────────

function mapBaseballStatus(short: string): Game["status"] {
  if (["IN_PROGRESS", "LIVE"].includes(short)) return "live";
  if (["FT", "POST", "CANC"].includes(short)) return "finished";
  return "upcoming";
}

export async function fetchTodayBaseball(): Promise<Game[]> {
  const res = await fetch(`https://v1.baseball.api-sports.io/games?date=${today()}`, {
    headers: baseballHeaders,
    next: { revalidate: 30 },
  });
  const json: BaseballResponse = await res.json();
  return (json.response ?? []).map((g) => {
    const homeTeam: Team = {
      id: String(g.teams.home.id),
      name: g.teams.home.name,
      shortName: g.teams.home.name.slice(0, 3).toUpperCase(),
      logo: g.teams.home.logo,
      color: "#4f8ef7",
    };
    const awayTeam: Team = {
      id: String(g.teams.away.id),
      name: g.teams.away.name,
      shortName: g.teams.away.name.slice(0, 3).toUpperCase(),
      logo: g.teams.away.logo,
      color: "#ef4444",
    };

    const status = mapBaseballStatus(g.status.short);

    return {
      id: `baseball-${g.id}`,
      sport: "baseball" as const,
      homeTeam,
      awayTeam,
      homeScore: g.scores.home.total ?? 0,
      awayScore: g.scores.away.total ?? 0,
      status,
      minute: status === "live" ? g.status.long : undefined,
      startTime: g.date,
      venue: g.venue ?? "TBD",
      events: [],
      homeStats: {
        Hits: g.scores.home.hits ?? 0,
        Errors: g.scores.home.errors ?? 0,
      },
      awayStats: {
        Hits: g.scores.away.hits ?? 0,
        Errors: g.scores.away.errors ?? 0,
      },
    };
  });
}

// ── Combines all sports ───────────────────────────────────────────────────────

export async function fetchAllGames(): Promise<Game[]> {
  const [football, basketball, baseball] = await Promise.all([
    fetchTodayFootball(),
    fetchTodayBasketball(),
    fetchTodayBaseball(),
  ]);
  return [...football, ...basketball, ...baseball];
}

// ── Raw API types ─────────────────────────────────────────────────────────────

interface RawFootballEvent {
  time: { elapsed: number; extra: number | null };
  team: { id: number; name: string; logo: string };
  player: { id: number; name: string } | null;
  assist: { id: number | null; name: string | null } | null;
  type: string;
  detail: string;
  comments: string | null;
}

interface RawFootballFixture {
  fixture: {
    id: number;
    date: string;
    venue: { name: string; city: string | null };
    status: { long: string; short: string; elapsed: number | null };
  };
  league: { id: number; name: string; country: string; logo: string };
  teams: {
    home: { id: number; name: string; logo: string; winner: boolean | null };
    away: { id: number; name: string; logo: string; winner: boolean | null };
  };
  goals: { home: number | null; away: number | null };
  score: {
    halftime: { home: number | null; away: number | null };
    fulltime: { home: number | null; away: number | null };
  };
  events?: RawFootballEvent[];
}

interface FootballResponse {
  response: RawFootballFixture[];
}

interface BasketballGame {
  id: number;
  date: string;
  time: string;
  venue: string | null;
  status: { long: string; short: string; timer: string | null };
  league: { id: number; name: string };
  teams: {
    home: { id: number; name: string; logo: string };
    away: { id: number; name: string; logo: string };
  };
  scores: {
    home: { quarter_1: number | null; quarter_2: number | null; quarter_3: number | null; quarter_4: number | null; total: number | null };
    away: { quarter_1: number | null; quarter_2: number | null; quarter_3: number | null; quarter_4: number | null; total: number | null };
  };
}

interface BasketballResponse {
  response: BasketballGame[];
}

interface BaseballGame {
  id: number;
  date: string;
  venue: string | null;
  status: { long: string; short: string };
  league: { id: number; name: string };
  teams: {
    home: { id: number; name: string; logo: string };
    away: { id: number; name: string; logo: string };
  };
  scores: {
    home: { hits: number | null; errors: number | null; total: number | null };
    away: { hits: number | null; errors: number | null; total: number | null };
  };
}

interface BaseballResponse {
  response: BaseballGame[];
}
