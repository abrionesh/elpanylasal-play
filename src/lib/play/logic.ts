import { EXTRA_GAMES, MILESTONES, PRIZE_DRAW, prizeSlots, QUIZ, SCORE_BASE, SYMBOLS, SYMBOL_MAP, WHEEL_SLICES, type GameId, type Milestone, type QuizQuestion, type SymbolId } from "./content";

export interface Profile {
  name: string;
  points: number;
  claimed: string[];
  coupons: Coupon[];
  credits: number;
  turns: number;
  code: string;
  bote: number;
  reachedAt: number;
  lastGain: number;
  /** Tarjeta del Club El Pan y la Sal. null = aún no se ha apuntado. */
  club: ClubCard | null;
}

export interface ClubCard {
  /** Sellos de la tarjeta en curso (0-6). */
  stamps: number;
  /** Tarjetas completadas. */
  cycles: number;
  /** Último día con sello (YYYY-MM-DD). */
  lastDay: string;
  /** Total de visitas selladas desde el alta. */
  visits: number;
  joinedAt: number;
}

/** Sellos para el premio intermedio y para el premio final. */
export const CLUB_MID = 3;
export const CLUB_FULL = 6;
export const CLUB_MID_TITLE = "Café o bebida de cortesía";
export const CLUB_FULL_TITLE = "Postre o entrante de cortesía";

export interface Coupon {
  id: string;
  code: string;
  title: string;
  note: string;
  createdAt: number;
  redeemedAt: number | null;
  owner: string;
}

export interface House {
  burger: number;
  copa: number;
  cerveza: number;
  burgerTurns: number;
  copaTurns: number;
  beerTurns: number;
  marginPct: number;
  cogsPct: number;
  capacity: number;
  perPhone: number;
  whatsapp: string;
  email: string;
  /** Si es true, solo se juega en `windows` y, si hay fecha, ese día. */
  hoursOn: boolean;
  /** YYYY-MM-DD. Vacío = cualquier día. */
  playDate: string;
  windows: PlayWindow[];
  wheelPoints: number[];
  /** Juegos distintos de los rodillos que se muestran al final. */
  gamesOn: GameId[];
  soldBurger: number;
  soldCopa: number;
  soldBeer: number;
  costOwn: number;
  costExternal: number;
}

export interface PlayWindow {
  id: string;
  label: string;
  start: string;
  end: string;
}

export const DEFAULT_WINDOWS: PlayWindow[] = [
  { id: "comida", label: "Comida", start: "13:00", end: "16:30" },
  { id: "cena", label: "Cena", start: "20:00", end: "00:00" },
];

export const DEFAULT_HOUSE: House = {
  burger: 12,
  copa: 8,
  cerveza: 3,
  burgerTurns: 6,
  copaTurns: 3,
  beerTurns: 1,
  marginPct: 68,
  cogsPct: 35,
  capacity: 40,
  perPhone: 3,
  whatsapp: "+34 644 191 806",
  email: "bajas@elpanylasal.es",
  hoursOn: false,
  playDate: "2026-12-12",
  windows: DEFAULT_WINDOWS,
  wheelPoints: WHEEL_SLICES.map((slice) => slice.points),
  gamesOn: [...EXTRA_GAMES],
  soldBurger: 0,
  soldCopa: 0,
  soldBeer: 0,
  costOwn: 0,
  costExternal: 0,
};

export interface Award {
  name: string;
  points: number;
  prize: string;
}

export interface SaveState {
  version: 1;
  activeName: string;
  profiles: Profile[];
  staffPin: string;
  soundOn: boolean;
  house: House;
  closedAt: number | null;
  awards: Award[];
}

export const EMPTY_SAVE: SaveState = {
  version: 1,
  activeName: "",
  profiles: [],
  staffPin: "",
  soundOn: true,
  house: DEFAULT_HOUSE,
  closedAt: null,
  awards: [],
};

const KEY = "confia360_play_free_v1";
export const SPIN_COST = 1;

function playerCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const a = alphabet[Math.floor(Math.random() * alphabet.length)];
  const b = alphabet[Math.floor(Math.random() * alphabet.length)];
  const n = Math.floor(Math.random() * 90 + 10);
  return `JUG-${a}${b}${n}`;
}

function normalizeClub(raw: unknown): ClubCard | null {
  if (!raw || typeof raw !== "object") return null;
  const c = raw as Partial<ClubCard>;
  const stamps = typeof c.stamps === "number" ? Math.max(0, Math.min(CLUB_FULL, Math.floor(c.stamps))) : 0;
  return {
    stamps,
    cycles: typeof c.cycles === "number" ? Math.max(0, Math.floor(c.cycles)) : 0,
    lastDay: typeof c.lastDay === "string" ? c.lastDay : "",
    visits: typeof c.visits === "number" ? Math.max(0, Math.floor(c.visits)) : 0,
    joinedAt: typeof c.joinedAt === "number" ? c.joinedAt : 0,
  };
}

function normalizeProfile(raw: Partial<Profile> & { name: string }): Profile {
  return {
    name: raw.name,
    points: typeof raw.points === "number" ? raw.points : 0,
    claimed: Array.isArray(raw.claimed) ? raw.claimed : [],
    coupons: Array.isArray(raw.coupons) ? raw.coupons : [],
    credits: typeof raw.credits === "number" ? raw.credits : 0,
    turns: typeof raw.turns === "number" ? raw.turns : 0,
    code: typeof raw.code === "string" && raw.code ? raw.code : playerCode(),
    bote: typeof raw.bote === "number" ? raw.bote : 2500,
    reachedAt: typeof raw.reachedAt === "number" ? raw.reachedAt : 0,
    lastGain: typeof raw.lastGain === "number" && raw.lastGain > 0 ? Math.floor(raw.lastGain) : 0,
    club: normalizeClub(raw.club),
  };
}

function normalizeWindows(raw: unknown): PlayWindow[] {
  if (!Array.isArray(raw)) return DEFAULT_WINDOWS.map((window) => ({ ...window }));
  const windows: PlayWindow[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const window = item as Partial<PlayWindow>;
    if (clockMinutes(window.start) == null || clockMinutes(window.end) == null) continue;
    if (window.start === window.end) continue;
    windows.push({
      id: typeof window.id === "string" && window.id ? window.id : `franja-${windows.length + 1}`,
      label: typeof window.label === "string" && window.label.trim() ? window.label.trim().slice(0, 24) : "Franja",
      start: window.start!.slice(0, 5),
      end: window.end!.slice(0, 5),
    });
    if (windows.length >= 6) break;
  }
  return windows;
}

function clockMinutes(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const match = /^(\d{2}):(\d{2})/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function localDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatPlayDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return "";
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function covers(now: Date, window: PlayWindow): boolean {
  const start = clockMinutes(window.start);
  const end = clockMinutes(window.end);
  if (start == null || end == null || start === end) return false;
  const current = now.getHours() * 60 + now.getMinutes();
  if (end > start) return current >= start && current < end;
  return current >= start || current < end;
}

export interface HoursStatus {
  limited: boolean;
  open: boolean;
  headline: string;
  detail: string;
}

export function formatSchedule(house: House): string {
  const day = house.playDate ? formatPlayDate(house.playDate) : "Todos los días";
  const bands = house.windows.map((window) => `${window.label} ${window.start}–${window.end}`).join(" · ");
  if (!house.hoursOn) return bands ? `Sin límite · ${day} · ${bands}` : "Sin límite de horario";
  return bands ? `${day} · ${bands}` : `${day} · sin franjas`;
}

export function hoursStatus(house: House, now = new Date()): HoursStatus {
  if (!house.hoursOn) {
    return { limited: false, open: true, headline: "Sin límite", detail: "Se juega a cualquier hora" };
  }
  if (house.playDate && localDay(now) !== house.playDate) {
    return { limited: true, open: false, headline: "Cerrada", detail: `Solo el ${formatPlayDate(house.playDate)}` };
  }
  const windows = house.windows;
  if (windows.length === 0) {
    return { limited: true, open: false, headline: "Cerrada", detail: "No hay franjas" };
  }
  const open = windows.find((window) => covers(now, window));
  if (open) {
    return { limited: true, open: true, headline: "Abierta", detail: `${open.label} · ${open.start}–${open.end}` };
  }
  const current = now.getHours() * 60 + now.getMinutes();
  const next = windows
    .map((window) => ({ window, start: clockMinutes(window.start) ?? -1 }))
    .filter((item) => item.start > current)
    .sort((a, b) => a.start - b.start)[0];
  if (next) {
    return { limited: true, open: false, headline: "Cerrada", detail: `Abre a las ${next.window.start} · ${next.window.label}` };
  }
  return { limited: true, open: false, headline: "Cerrada", detail: "Hoy ya no abre" };
}

function normalizeWheel(raw: unknown): number[] {
  const fallback = WHEEL_SLICES.map((slice) => slice.points);
  if (!Array.isArray(raw) || raw.length !== fallback.length) return fallback;
  const next = raw.map((value, index) => {
    const points = typeof value === "number" && Number.isFinite(value) ? Math.floor(value) : fallback[index]!;
    return Math.max(0, Math.min(9999, points));
  });
  return next;
}

function normalizeGames(raw: unknown): GameId[] {
  if (!Array.isArray(raw)) return [...EXTRA_GAMES];
  return EXTRA_GAMES.filter((id) => raw.includes(id));
}

function num(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function normalizeHouse(raw: Partial<House> | undefined): House {
  const house: House = {
    burger: num(raw?.burger, DEFAULT_HOUSE.burger),
    copa: num(raw?.copa, DEFAULT_HOUSE.copa),
    cerveza: num(raw?.cerveza, DEFAULT_HOUSE.cerveza),
    burgerTurns: num(raw?.burgerTurns, DEFAULT_HOUSE.burgerTurns),
    copaTurns: num(raw?.copaTurns, DEFAULT_HOUSE.copaTurns),
    beerTurns: num(raw?.beerTurns, DEFAULT_HOUSE.beerTurns),
    marginPct: num(raw?.marginPct, DEFAULT_HOUSE.marginPct),
    cogsPct: num(raw?.cogsPct, DEFAULT_HOUSE.cogsPct),
    capacity: num(raw?.capacity, DEFAULT_HOUSE.capacity),
    perPhone: num(raw?.perPhone, DEFAULT_HOUSE.perPhone),
    whatsapp: typeof raw?.whatsapp === "string" ? raw.whatsapp : DEFAULT_HOUSE.whatsapp,
    email: typeof raw?.email === "string" ? raw.email : DEFAULT_HOUSE.email,
    hoursOn: raw?.hoursOn === true,
    playDate:
      typeof raw?.playDate === "string" && (raw.playDate === "" || /^\d{4}-\d{2}-\d{2}$/.test(raw.playDate))
        ? raw.playDate
        : DEFAULT_HOUSE.playDate,
    windows: normalizeWindows(raw?.windows),
    wheelPoints: normalizeWheel(raw && "wheelPoints" in raw ? raw.wheelPoints : undefined),
    gamesOn: normalizeGames(raw && "gamesOn" in raw ? raw.gamesOn : undefined),
    soldBurger: num(raw?.soldBurger, 0),
    soldCopa: num(raw?.soldCopa, 0),
    soldBeer: num(raw?.soldBeer, 0),
    costOwn: num(raw?.costOwn, 0),
    costExternal: num(raw?.costExternal, 0),
  };
  const standIn =
    house.copa === 6 && house.burgerTurns === 1 && house.copaTurns === 1 && house.beerTurns === 1;
  if (standIn) {
    house.copa = DEFAULT_HOUSE.copa;
    house.burgerTurns = DEFAULT_HOUSE.burgerTurns;
    house.copaTurns = DEFAULT_HOUSE.copaTurns;
    house.beerTurns = DEFAULT_HOUSE.beerTurns;
    if (house.marginPct === 65) house.marginPct = DEFAULT_HOUSE.marginPct;
  }
  return house;
}

export function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY_SAVE;
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    if (parsed.version !== 1 || !Array.isArray(parsed.profiles)) return EMPTY_SAVE;
    return {
      version: 1,
      activeName: typeof parsed.activeName === "string" ? parsed.activeName : "",
      profiles: parsed.profiles
        .filter((p) => p && typeof p.name === "string")
        .map((p) => normalizeProfile(p as Profile)),
      staffPin: typeof parsed.staffPin === "string" ? parsed.staffPin : "",
      soundOn: parsed.soundOn !== false,
      house: normalizeHouse(parsed.house),
      closedAt: typeof parsed.closedAt === "number" ? parsed.closedAt : null,
      awards: normalizeAwards(parsed.awards),
    };
  } catch {
    return EMPTY_SAVE;
  }
}

export function writeSave(save: SaveState) {
  localStorage.setItem(KEY, JSON.stringify(save));
}

export function activeProfile(save: SaveState): Profile | null {
  return save.profiles.find((p) => p.name === save.activeName) ?? null;
}

export function upsertName(save: SaveState, name: string): SaveState {
  const clean = name.trim().slice(0, 24);
  if (clean.length < 2) return save;
  const found = save.profiles.find((p) => p.name.toLowerCase() === clean.toLowerCase());
  if (found) return { ...save, activeName: found.name };
  return {
    ...save,
    activeName: clean,
    profiles: [
      ...save.profiles,
      { name: clean, points: 0, claimed: [], coupons: [], credits: 0, turns: 0, code: playerCode(), bote: 2500, reachedAt: 0, lastGain: 0, club: null },
    ],
  };
}

export function drawPrize() {
  const total = PRIZE_DRAW.reduce((sum, prize) => sum + prize.weight, 0);
  let roll = Math.random() * total;
  for (const prize of PRIZE_DRAW) {
    roll -= prize.weight;
    if (roll <= 0) return prize;
  }
  return PRIZE_DRAW[0];
}

export function pickSymbol(): SymbolId {
  const total = SYMBOLS.reduce((sum, s) => sum + s.weight, 0);
  let roll = Math.random() * total;
  for (const symbol of SYMBOLS) {
    roll -= symbol.weight;
    if (roll <= 0) return symbol.id;
  }
  return "euro";
}

export function scoreLine(line: [SymbolId, SymbolId, SymbolId]): { points: number; label: string } {
  const [a, b, c] = line;
  if (a === b && b === c) {
    const sym = SYMBOL_MAP[a];
    return { points: sym.multiplier3 * SCORE_BASE, label: `3× ${sym.name}` };
  }
  const counts = new Map<SymbolId, number>();
  for (const id of line) counts.set(id, (counts.get(id) ?? 0) + 1);
  let best: SymbolId | null = null;
  for (const [id, n] of counts) {
    const pair = SYMBOL_MAP[id].multiplier2 ?? 0;
    if (n >= 2 && pair > 0 && (!best || pair > (SYMBOL_MAP[best].multiplier2 ?? 0))) best = id;
  }
  if (best) {
    const sym = SYMBOL_MAP[best];
    return { points: (sym.multiplier2 ?? 0) * SCORE_BASE, label: `2× ${sym.name}` };
  }
  return { points: 0, label: "Sin premio" };
}

export function playSpin(save: SaveState, gained: number): SaveState {
  if (save.closedAt) return save;
  const profile = activeProfile(save);
  if (!profile || profile.credits < SPIN_COST) return save;
  const withPoints = bankPoints(save, gained);
  const current = activeProfile(withPoints);
  if (!current) return save;
  const next: Profile = {
    ...current,
    credits: current.credits - SPIN_COST,
    turns: current.turns + 1,
  };
  return {
    ...withPoints,
    profiles: withPoints.profiles.map((p) => (p.name === current.name ? next : p)),
  };
}

export function settleWheel(save: SaveState, points: number, loseTurn: boolean): SaveState {
  if (save.closedAt) return save;
  const profile = activeProfile(save);
  if (!profile) return save;
  const scored = points > 0 ? bankPoints(save, points) : save;
  const current = activeProfile(scored) ?? profile;
  const nextPoints = points < 0 ? Math.max(0, current.points + points) : current.points;
  const nextCredits = loseTurn ? Math.max(0, current.credits - 1) : current.credits;
  return {
    ...scored,
    profiles: scored.profiles.map((row) =>
      row.name === current.name ? { ...row, points: nextPoints, credits: nextCredits, lastGain: points } : row,
    ),
  };
}

export function doubleLastPlay(save: SaveState): SaveState {
  if (save.closedAt) return save;
  const profile = activeProfile(save);
  if (!profile) return save;
  const scored = profile.lastGain > 0 ? bankPoints(save, profile.lastGain) : save;
  return doubleCredits(scored);
}

export function doubleCredits(save: SaveState): SaveState {
  if (save.closedAt) return save;
  const profile = activeProfile(save);
  if (!profile) return save;
  return {
    ...save,
    profiles: save.profiles.map((p) => (p.name === profile.name ? { ...p, credits: p.credits * 2 } : p)),
  };
}

/** Quiz, memory, reflejos, ruleta y rasca: 1 turno al entrar. */
export function spendTurn(save: SaveState): SaveState | null {
  if (save.closedAt) return null;
  const profile = activeProfile(save);
  if (!profile || profile.credits < SPIN_COST) return null;
  return {
    ...save,
    profiles: save.profiles.map((p) =>
      p.name === profile.name ? { ...p, credits: p.credits - SPIN_COST, turns: p.turns + 1 } : p,
    ),
  };
}

export type SaleKind = "burger" | "copa" | "cerveza" | "cortesia";

export function grantTurn(save: SaveState, kind: SaleKind, targetName?: string): SaveState {
  const name = targetName || save.activeName;
  const profile = save.profiles.find((p) => p.name === name);
  if (!profile) return save;
  const house = { ...save.house };
  const add =
    kind === "burger" ? house.burgerTurns : kind === "copa" ? house.copaTurns : kind === "cerveza" ? house.beerTurns : 1;
  if (kind === "burger") house.soldBurger += 1;
  if (kind === "copa") house.soldCopa += 1;
  if (kind === "cerveza") house.soldBeer += 1;
  return {
    ...save,
    activeName: profile.name,
    house,
    profiles: save.profiles.map((p) => (p.name === profile.name ? { ...p, credits: p.credits + add } : p)),
  };
}

export function patchHouse(save: SaveState, patch: Partial<House>): SaveState {
  return { ...save, house: { ...save.house, ...patch } };
}

/** Borra la partida de este aparato. Conserva PIN, sonido y tarifas. */
export function resetDemo(save: SaveState): SaveState {
  return {
    ...save,
    activeName: "",
    profiles: [],
    closedAt: null,
    awards: [],
    house: {
      ...save.house,
      soldBurger: 0,
      soldCopa: 0,
      soldBeer: 0,
      costOwn: 0,
      costExternal: 0,
    },
  };
}

export function projectedPrize(rank: number): string {
  if (rank < 1) return "Sin puesto";
  return prizeSlots()[rank - 1] ?? "Fuera de la bolsa";
}

export function closeRanking(save: SaveState, now = Date.now()): SaveState {
  const awards = ranked(save).map((profile, index) => ({
    name: profile.name,
    points: profile.points,
    prize: projectedPrize(index + 1),
  }));
  return { ...save, closedAt: now, awards };
}

export function reopenRanking(save: SaveState): SaveState {
  return { ...save, closedAt: null, awards: [] };
}

function normalizeAwards(raw: unknown): Award[] {
  if (!Array.isArray(raw)) return [];
  const awards: Award[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const award = item as Partial<Award>;
    if (typeof award.name !== "string" || !award.name) continue;
    awards.push({
      name: award.name,
      points: typeof award.points === "number" ? award.points : 0,
      prize: typeof award.prize === "string" && award.prize ? award.prize : "Fuera de la bolsa",
    });
  }
  return awards;
}

function codePart(bytes: Uint8Array): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return [...bytes].map((n) => alphabet[n % alphabet.length]).join("");
}

export function courtesyCode(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return `C360-${codePart(bytes.slice(0, 4))}-${codePart(bytes.slice(4))}`;
}

export function bankPoints(save: SaveState, gained: number, now = Date.now()): SaveState {
  if (save.closedAt) return save;
  const profile = activeProfile(save);
  if (!profile || gained <= 0) return save;
  const added = Math.floor(gained);
  const points = profile.points + added;
  const reachedAt = now;
  const fresh = MILESTONES.filter((m) => points >= m.at && !profile.claimed.includes(m.id));
  const coupons = [...fresh.map((m) => couponFrom(m, profile.name, now)), ...profile.coupons];
  const claimed = [...profile.claimed, ...fresh.map((m) => m.id)];
  const next: Profile = { ...profile, points, claimed, coupons, reachedAt, lastGain: added };
  return {
    ...save,
    profiles: save.profiles.map((p) => (p.name === profile.name ? next : p)),
  };
}

function couponFrom(m: Milestone, owner: string, now: number): Coupon {
  return {
    id: `${m.id}-${now}-${owner}`,
    code: courtesyCode(),
    title: m.title,
    note: m.note,
    createdAt: now,
    redeemedAt: null,
    owner,
  };
}

export function redeemCoupon(save: SaveState, id: string, now = Date.now()): SaveState {
  return {
    ...save,
    profiles: save.profiles.map((p) => ({
      ...p,
      coupons: p.coupons.map((c) => (c.id === id && !c.redeemedAt ? { ...c, redeemedAt: now } : c)),
    })),
  };
}

export function ranked(save: SaveState): Profile[] {
  return [...save.profiles].sort(
    (a, b) => b.points - a.points || a.reachedAt - b.reachedAt || a.name.localeCompare(b.name, "es"),
  );
}

export function allCoupons(save: SaveState): Coupon[] {
  return save.profiles.flatMap((p) => p.coupons).sort((a, b) => b.createdAt - a.createdAt);
}

export function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = next[i]!;
    next[i] = next[j]!;
    next[j] = swap;
  }
  return next;
}

export function pickQuiz(count = 5): QuizQuestion[] {
  return shuffle(QUIZ).slice(0, count);
}

export function memoryScore(moves: number, seconds: number): number {
  return Math.max(80, 800 - moves * 40 - Math.floor(seconds) * 4);
}

export function nextMilestone(points: number, claimed: string[]) {
  return MILESTONES.find((m) => !claimed.includes(m.id) && points < m.at) ?? null;
}

// ---------------------------------------------------------------------------
// Club El Pan y la Sal: tarjeta de sellos (sin servidor, en este dispositivo)
// ---------------------------------------------------------------------------

export function clubToday(now = new Date()): string {
  return localDay(now);
}

/**
 * Código del día que la barra enseña al cliente al cobrar. Se deriva del PIN
 * de barra y de la fecha: cambia cada día y no se puede deducir sin el PIN.
 */
export function clubDayCode(pin: string, day: string): string {
  if (!pin) return "";
  let h = 2166136261;
  const text = `club|${pin}|${day}`;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return String(h % 10000).padStart(4, "0");
}

function withProfile(save: SaveState, name: string, next: Profile): SaveState {
  return { ...save, profiles: save.profiles.map((p) => (p.name === name ? next : p)) };
}

function clubCoupon(title: string, note: string, owner: string, now: number, tag: string): Coupon {
  return { id: `club-${tag}-${now}-${owner}`, code: courtesyCode(), title, note, createdAt: now, redeemedAt: null, owner };
}

export type ClubResult = { save: SaveState; ok: boolean; message: string };

/** Alta en el Club. Da el sello de bienvenida en el momento. */
export function joinClub(save: SaveState, now = Date.now()): ClubResult {
  const profile = activeProfile(save);
  if (!profile) return { save, ok: false, message: "Escribe tu nombre primero." };
  if (profile.club) return { save, ok: false, message: "Ya estás en el Club." };
  const club: ClubCard = { stamps: 1, cycles: 0, lastDay: clubToday(new Date(now)), visits: 1, joinedAt: now };
  return {
    save: withProfile(save, profile.name, { ...profile, club }),
    ok: true,
    message: "Bienvenido al Club. Ya tienes tu primer sello.",
  };
}

/** Sello por visita. Requiere el código del día que da la barra. Uno por día. */
export function stampClub(save: SaveState, code: string, now = Date.now()): ClubResult {
  const profile = activeProfile(save);
  if (!profile || !profile.club) return { save, ok: false, message: "Primero apúntate al Club." };
  if (!save.staffPin) return { save, ok: false, message: "La barra aún no ha creado su PIN." };
  const day = clubToday(new Date(now));
  if (profile.club.lastDay === day) return { save, ok: false, message: "Hoy ya tienes tu sello. Vuelve en tu próxima visita." };
  if (code.trim() !== clubDayCode(save.staffPin, day)) return { save, ok: false, message: "Código incorrecto. Pídelo en barra." };
  let stamps = profile.club.stamps + 1;
  let cycles = profile.club.cycles;
  const coupons = [...profile.coupons];
  let message = `Sello ${stamps} de ${CLUB_FULL}.`;
  if (stamps === CLUB_MID) {
    coupons.unshift(clubCoupon(CLUB_MID_TITLE, "Premio del Club en tu 3.ª visita. Se enseña en barra.", profile.name, now, `m${cycles}`));
    message = "Sello 3. Tienes una bebida o un café de cortesía en Vales.";
  }
  if (stamps >= CLUB_FULL) {
    coupons.unshift(clubCoupon(CLUB_FULL_TITLE, "Premio del Club en tu 6.ª visita. Se enseña en barra.", profile.name, now, `f${cycles}`));
    stamps = 0;
    cycles += 1;
    message = "Sello 6. Tienes un postre o entrante de cortesía en Vales. Tarjeta nueva.";
  }
  const club: ClubCard = { ...profile.club, stamps, cycles, lastDay: day, visits: profile.club.visits + 1 };
  return { save: withProfile(save, profile.name, { ...profile, coupons, club }), ok: true, message };
}
