export type GameId = "slot" | "quiz" | "memory" | "reflex" | "wheel" | "scratch";

export type SymbolId = "pan_sal" | "loteria" | "cena" | "tapa" | "cana" | "euro";

export interface SymbolDef {
  id: SymbolId;
  name: string;
  weight: number;
  multiplier3: number;
  multiplier2?: number;
  src: string;
}

/** Base igualada del original: 25 pts por tirada. El pago es multiplicador × base. */
export const SCORE_BASE = 25;

export const SYMBOLS: SymbolDef[] = [
  { id: "pan_sal", name: "Pan y Sal", weight: 16, multiplier3: 60, multiplier2: 4, src: "/symbols/pan.jpg" },
  { id: "loteria", name: "Lotería", weight: 11, multiplier3: 30, src: "/symbols/loteria.jpg" },
  { id: "cena", name: "Cena para 2", weight: 12, multiplier3: 16, src: "/symbols/cena.jpg" },
  { id: "tapa", name: "Tapa Especial", weight: 18, multiplier3: 15, src: "/symbols/tapa.jpg" },
  { id: "cana", name: "Caña / Doble", weight: 22, multiplier3: 10, src: "/symbols/cana.jpg" },
  { id: "euro", name: "Efectivo", weight: 21, multiplier3: 6, multiplier2: 2, src: "/symbols/euro.jpg" },
];

export const SYMBOL_MAP: Record<SymbolId, SymbolDef> = Object.fromEntries(
  SYMBOLS.map((s) => [s.id, s]),
) as Record<SymbolId, SymbolDef>;

export interface EventPrize {
  id: string;
  title: string;
  category: "Primero" | "Resto";
  kind: "casa" | "efectivo";
  rewardType: "immediate" | "return";
  quantity: number;
  unitCostEur: number;
  expiryDays: number;
}

/** Bolsa piloto del 12/12: 40 premios, mismos importes que el original. */
export const EVENT_PRIZES: EventPrize[] = [
  { id: "puesto_1_100e", title: "1er puesto: 100 €", category: "Primero", kind: "efectivo", rewardType: "immediate", quantity: 1, unitCostEur: 100, expiryDays: 7 },
  { id: "puesto_2_cena", title: "2.º puesto: cena para dos", category: "Primero", kind: "casa", rewardType: "return", quantity: 1, unitCostEur: 42, expiryDays: 30 },
  { id: "puesto_3_loteria", title: "3.er puesto: billete de lotería", category: "Primero", kind: "efectivo", rewardType: "immediate", quantity: 1, unitCostEur: 20, expiryDays: 10 },
  { id: "canas", title: "Caña de cerveza", category: "Resto", kind: "casa", rewardType: "immediate", quantity: 12, unitCostEur: 2.5, expiryDays: 15 },
  { id: "tapas", title: "Tapa especial", category: "Resto", kind: "casa", rewardType: "return", quantity: 10, unitCostEur: 3.8, expiryDays: 21 },
  { id: "monedas_1e", title: "Moneda de 1 €", category: "Resto", kind: "efectivo", rewardType: "immediate", quantity: 6, unitCostEur: 1, expiryDays: 7 },
  { id: "refrescos", title: "Refresco / doble", category: "Resto", kind: "casa", rewardType: "return", quantity: 5, unitCostEur: 2.4, expiryDays: 21 },
  { id: "monedas_2e", title: "Moneda de 2 €", category: "Resto", kind: "efectivo", rewardType: "immediate", quantity: 2, unitCostEur: 2, expiryDays: 7 },
  { id: "billetes_5e", title: "Billete de 5 €", category: "Resto", kind: "efectivo", rewardType: "immediate", quantity: 2, unitCostEur: 5, expiryDays: 7 },
];

export function prizeSlots(): string[] {
  return EVENT_PRIZES.flatMap((prize) => Array.from({ length: prize.quantity }, () => prize.title));
}

export function catalogCost() {
  let cash = 0;
  let house = 0;
  let quantity = 0;
  for (const prize of EVENT_PRIZES) {
    const line = prize.quantity * prize.unitCostEur;
    quantity += prize.quantity;
    if (prize.kind === "efectivo") cash += line;
    else house += line;
  }
  return { cash, house, quantity, pvp: cash + house };
}

export function payout(multiplier: number): number {
  return multiplier * SCORE_BASE;
}

export function formatPts(n: number): string {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export interface Milestone {
  id: string;
  at: number;
  title: string;
  note: string;
}

export const MILESTONES: Milestone[] = [
  {
    id: "cana",
    at: 500,
    title: "Caña o refresco",
    note: "Una consumición de barra. Cortesía del local, sujeta a carta.",
  },
  {
    id: "tapa",
    at: 1200,
    title: "Tapa de la casa",
    note: "Una tapa del día. No canjeable por dinero.",
  },
  {
    id: "cafe",
    at: 2200,
    title: "Café y dulce",
    note: "Café o infusión y un dulce pequeño. Una vez por visita en este dispositivo.",
  },
];

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
}

export const QUIZ: QuizQuestion[] = [
  {
    id: "sal",
    prompt: "En la mesa, la sal junto al pan es sobre todo un gesto de…",
    options: ["Hospitalidad", "Apuesta", "Propina obligatoria", "Reserva"],
    answer: 0,
  },
  {
    id: "pan",
    prompt: "Un pan de corteza crujiente y miga alveolada suele llevar…",
    options: ["Solo azúcar", "Harina, agua, sal y fermento", "Nata y cacao", "Solo aceite"],
    answer: 1,
  },
  {
    id: "cana",
    prompt: "Una caña en España es, por lo general…",
    options: ["Un café largo", "Cerveza de barril en vaso pequeño", "Un postre", "Agua con gas"],
    answer: 1,
  },
  {
    id: "tapa",
    prompt: "La tapa acompaña la bebida. Su sentido en barra es…",
    options: ["Sustituir la cuenta", "Compartir un bocado", "Pagar el alquiler", "Cerrar cocina"],
    answer: 1,
  },
  {
    id: "aceite",
    prompt: "Para aliñar pan tostado, lo más habitual en casa es…",
    options: ["Ketchup", "Aceite de oliva", "Leche", "Vinagre de arroz solo"],
    answer: 1,
  },
  {
    id: "cortesia",
    prompt: "Esta promoción es gratuita. Eso significa que…",
    options: [
      "Hay que comprar turnos",
      "No hay apuesta ni dinero real",
      "El premio es siempre efectivo",
      "Hace falta tarjeta",
    ],
    answer: 1,
  },
  {
    id: "evento",
    prompt: "El piloto de El Pan y la Sal señala el evento del…",
    options: ["12 de diciembre de 2026", "1 de enero de 2020", "15 de agosto de 2010", "24 de junio de 1999"],
    answer: 0,
  },
  {
    id: "canje",
    prompt: "Un vale de cortesía se canjea…",
    options: ["En un cajero", "En barra, si el local lo acepta", "Por criptomonedas", "En Hacienda"],
    answer: 1,
  },
];

export const GAMES: {
  id: GameId;
  name: string;
  kicker: string;
  blurb: string;
}[] = [
  { id: "slot", name: "Rodillos", kicker: "Línea central", blurb: "Gira y fija hasta dos columnas." },
  { id: "quiz", name: "Quiz", kicker: "Cinco preguntas", blurb: "Gastronomía y la casa." },
  { id: "memory", name: "Memory", kicker: "Cuatro parejas", blurb: "Encuentra las cartas iguales." },
  { id: "reflex", name: "Reflejos", kicker: "Catorce segundos", blurb: "Toca lo fresco." },
  { id: "wheel", name: "Ruleta", kicker: "Ocho iguales", blurb: "Premio y pérdida, uno y uno." },
  { id: "scratch", name: "Rasca", kicker: "Un descubierto", blurb: "Rasca y mira el resultado." },
];

export const EXTRA_GAMES: GameId[] = ["quiz", "memory", "reflex", "wheel", "scratch"];

/** Misma suerte en todos los juegos. Los pesos suman 100 y son el porcentaje. */
export const PRIZE_DRAW: {
  id: "nada" | "bajo" | "medio" | "alto" | "super";
  label: string;
  points: number;
  weight: number;
  symbol: SymbolId | null;
}[] = [
  { id: "nada", label: "Nada", points: 0, weight: 40, symbol: null },
  { id: "bajo", label: "Bajo", points: 150, weight: 25, symbol: "euro" },
  { id: "medio", label: "Medio", points: 400, weight: 20, symbol: "cena" },
  { id: "alto", label: "Alto", points: 750, weight: 10, symbol: "loteria" },
  { id: "super", label: "Super", points: 1500, weight: 5, symbol: "pan_sal" },
];

export const WHEEL_FACE: { id: string; label: string; points: number; loseTurn: boolean }[] = [
  { id: "super", label: "Super", points: 1500, loseTurn: false },
  { id: "baja", label: "Baja", points: -150, loseTurn: false },
  { id: "cana", label: "Caña", points: 400, loseTurn: false },
  { id: "turno", label: "Turno", points: 0, loseTurn: true },
  { id: "cafe", label: "Café", points: 250, loseTurn: false },
  { id: "sal", label: "Sal", points: -100, loseTurn: false },
  { id: "pan", label: "Pan", points: 150, loseTurn: false },
  { id: "nada", label: "Nada", points: 0, loseTurn: false },
];

export const WHEEL_SLICES: { label: string; points: number }[] = PRIZE_DRAW.map((prize) => ({
  label: prize.label,
  points: prize.points,
}));
