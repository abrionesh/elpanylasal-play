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
  /** Teléfono español de 9 cifras. Vacío si se revocó. */
  phone: string;
  /** En el club y con el uso de datos aceptado. */
  club: boolean;
  consentAt: number | null;
  revokedAt: number | null;
  /** Número de cliente del local. Empieza en 1001 y no se reutiliza. */
  customerNo: number;
}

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
  burger: 14,
  copa: 6,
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
  /** Siguiente número de cliente. El primero es 1001. */
  nextCustomerNo: number;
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
  nextCustomerNo: 1001,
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
    phone: typeof raw.phone === "string" ? raw.phone.replace(/\D/g, "").slice(-9) : "",
    club: raw.club === true && typeof raw.phone === "string" && raw.phone.replace(/\D/g, "").length >= 9 && raw.revokedAt == null,
    consentAt: typeof raw.consentAt === "number" ? raw.consentAt : null,
    revokedAt: typeof raw.revokedAt === "number" ? raw.revokedAt : null,
    customerNo: typeof raw.customerNo === "number" && raw.customerNo >= 1001 ? Math.floor(raw.customerNo) : 0,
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
  if (house.burger === 12) house.burger = 14;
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

export function parseSave(raw: string): SaveState | null {
  try {
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    if (parsed.version !== 1 || !Array.isArray(parsed.profiles)) return null;
    return ensureCustomerNumbers({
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
      nextCustomerNo: typeof parsed.nextCustomerNo === "number" ? Math.floor(parsed.nextCustomerNo) : 1001,
    });
  } catch {
    return null;
  }
}

export function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY_SAVE;
    return parseSave(raw) ?? EMPTY_SAVE;
  } catch {
    return EMPTY_SAVE;
  }
}

export function customerLabel(no: number): string {
  return no >= 1001 ? `Cliente ${no}` : "Sin número";
}

function ensureCustomerNumbers(save: SaveState): SaveState {
  let next = save.nextCustomerNo >= 1001 ? save.nextCustomerNo : 1001;
  for (const profile of save.profiles) {
    if (profile.customerNo >= next) next = profile.customerNo + 1;
  }
  const profiles = save.profiles.map((profile) => {
    if (profile.customerNo >= 1001) return profile;
    const customerNo = next;
    next += 1;
    return { ...profile, customerNo };
  });
  return { ...save, profiles, nextCustomerNo: next };
}

export function writeSave(save: SaveState) {
  localStorage.setItem(KEY, JSON.stringify(save));
}

const BACKUP_KEY = "confia360_play_backups_v1";
const BACKUP_LIMIT = 16;
const AUTO_WINDOW_MS = 10 * 60 * 1000;

export interface BackupCopy {
  id: string;
  at: number;
  /** Cuándo se abrió esta copia. La automática se actualiza sin mover este reloj. */
  stamp: number;
  players: number;
  auto: boolean;
  save: SaveState;
}

export function listBackups(): BackupCopy[] {
  try {
    const raw = localStorage.getItem(BACKUP_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const copies: BackupCopy[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const row = item as Partial<BackupCopy>;
      if (typeof row.at !== "number" || !row.save) continue;
      const save = parseSave(JSON.stringify(row.save));
      if (!save) continue;
      copies.push({
        id: typeof row.id === "string" && row.id ? row.id : `c-${row.at}`,
        at: row.at,
        stamp: typeof row.stamp === "number" ? row.stamp : row.at,
        players: save.profiles.length,
        auto: row.auto === true,
        save,
      });
      if (copies.length >= BACKUP_LIMIT) break;
    }
    return copies;
  } catch {
    return [];
  }
}

export function saveBackup(save: SaveState, now = Date.now()): BackupCopy[] {
  const copy: BackupCopy = {
    id: `c-${now}`,
    at: now,
    stamp: now,
    players: save.profiles.length,
    auto: false,
    save,
  };
  const next = [copy, ...listBackups().filter((item) => item.id !== copy.id)].slice(0, BACKUP_LIMIT);
  localStorage.setItem(BACKUP_KEY, JSON.stringify(next));
  return next;
}

/** Actualiza la copia automática en curso, o abre otra si han pasado 10 minutos. */
export function touchAutoBackup(save: SaveState, now = Date.now()): BackupCopy[] {
  const copies = listBackups();
  const recent = copies.find((item) => item.auto && now - item.stamp < AUTO_WINDOW_MS);
  if (recent && JSON.stringify(recent.save) === JSON.stringify(save)) return copies;
  const next = recent
    ? copies.map((item) =>
        item.id === recent.id ? { ...item, at: now, players: save.profiles.length, save } : item,
      )
    : [
        {
          id: `a-${now}`,
          at: now,
          stamp: now,
          players: save.profiles.length,
          auto: true,
          save,
        } satisfies BackupCopy,
        ...copies,
      ].slice(0, BACKUP_LIMIT);
  localStorage.setItem(BACKUP_KEY, JSON.stringify(next));
  return next;
}

export function deleteBackup(id: string): BackupCopy[] {
  const next = listBackups().filter((item) => item.id !== id);
  localStorage.setItem(BACKUP_KEY, JSON.stringify(next));
  return next;
}

export function activeProfile(save: SaveState): Profile | null {
  return save.profiles.find((p) => p.name === save.activeName) ?? null;
}

export function upsertName(save: SaveState, name: string): SaveState {
  const clean = name.trim().slice(0, 24);
  if (clean.length < 2) return save;
  const found = save.profiles.find((p) => p.name.toLowerCase() === clean.toLowerCase());
  if (found) return { ...save, activeName: found.name };
  return save;
}

/** 9 cifras españolas, con o sin +34. */
export function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  const local = digits.startsWith("34") && digits.length === 11 ? digits.slice(2) : digits;
  return /^[6789]\d{8}$/.test(local) ? local : null;
}

export function mayPlay(profile: Profile | null): boolean {
  return Boolean(profile && profile.club && profile.phone && profile.revokedAt == null);
}

export function registerPlayer(
  save: SaveState,
  name: string,
  phone: string,
  consentPlay: boolean,
  consentClub: boolean,
  now = Date.now(),
): { save: SaveState; error: string | null } {
  if (save.closedAt) return { save, error: "El reparto ya está cerrado." };
  const clean = name.trim().slice(0, 24);
  if (clean.length < 2) return { save, error: "El nombre necesita al menos 2 letras." };
  const tel = normalizePhone(phone);
  if (!tel) return { save, error: "El teléfono debe tener 9 cifras. Vale con +34." };
  if (!consentPlay || !consentClub) {
    return { save, error: "Para jugar hay que aceptar los datos y entrar en el club. Si no aceptas, no pasa nada: no juegas." };
  }
  const taken = save.profiles.find((p) => p.phone === tel && p.club && p.name.toLowerCase() !== clean.toLowerCase());
  if (taken) return { save, error: `Ese teléfono ya está en el club a nombre de ${taken.name}.` };
  const found = save.profiles.find((p) => p.name.toLowerCase() === clean.toLowerCase());
  const customerNo = found && found.customerNo >= 1001 ? found.customerNo : Math.max(1001, save.nextCustomerNo);
  const nextProfile: Profile = {
    name: found?.name ?? clean,
    points: found?.points ?? 0,
    claimed: found?.claimed ?? [],
    coupons: found?.coupons ?? [],
    credits: found?.credits ?? 0,
    turns: found?.turns ?? 0,
    code: found?.code ?? playerCode(),
    bote: found?.bote ?? 2500,
    reachedAt: found?.reachedAt ?? 0,
    lastGain: found?.lastGain ?? 0,
    phone: tel,
    club: true,
    consentAt: now,
    revokedAt: null,
    customerNo,
  };
  const profiles = found
    ? save.profiles.map((p) => (p.name === found.name ? nextProfile : p))
    : [...save.profiles, nextProfile];
  const nextCustomerNo = Math.max(save.nextCustomerNo, customerNo + 1);
  return { save: { ...save, activeName: nextProfile.name, profiles, nextCustomerNo }, error: null };
}

/** Saca del club y borra el teléfono. Si aún no hay partida, borra la ficha. */
export function revokePlayer(save: SaveState, name: string, now = Date.now()): SaveState {
  const profile = save.profiles.find((p) => p.name === name);
  if (!profile) return save;
  const drop = profile.points <= 0 && profile.turns === 0 && profile.coupons.length === 0;
  const profiles = drop
    ? save.profiles.filter((p) => p.name !== name)
    : save.profiles.map((p) => (p.name === name ? { ...p, phone: "", club: false, revokedAt: now } : p));
  const activeName = drop && save.activeName === name ? "" : save.activeName;
  return { ...save, activeName, profiles };
}

export function clubMembers(save: SaveState): Profile[] {
  return save.profiles.filter((p) => p.club && p.phone && p.revokedAt == null);
}

export function clubExport(save: SaveState): string {
  const lines = clubMembers(save).map((p) => {
    const when = p.consentAt ? new Date(p.consentAt).toLocaleString("es-ES") : "";
    return `${p.customerNo};${p.name};${p.phone};${when}`;
  });
  return ["Club El Pan y la Sal", "Cliente;Nombre;Teléfono;Alta", ...lines].join("\n");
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
  if (!profile || profile.credits < SPIN_COST || !mayPlay(profile)) return save;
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
  if (!profile || profile.credits < SPIN_COST || !mayPlay(profile)) return null;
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
    nextCustomerNo: 1001,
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
