import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Sparkles, c as LockOpen, l as Gift, n as Volume2, o as ShieldCheck, r as Trophy, s as Lock, t as VolumeX, u as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Va4xhe9q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SYMBOLS = [
	{
		id: "pan_sal",
		name: "Pan y Sal",
		weight: 16,
		multiplier3: 100,
		multiplier2: 4,
		src: "/symbols/pan.jpg"
	},
	{
		id: "loteria",
		name: "Lotería",
		weight: 11,
		multiplier3: 30,
		src: "/symbols/loteria.jpg"
	},
	{
		id: "cena",
		name: "Cena para 2",
		weight: 12,
		multiplier3: 16,
		src: "/symbols/cena.jpg"
	},
	{
		id: "tapa",
		name: "Tapa Especial",
		weight: 18,
		multiplier3: 15,
		src: "/symbols/tapa.jpg"
	},
	{
		id: "cana",
		name: "Caña / Doble",
		weight: 22,
		multiplier3: 10,
		src: "/symbols/cana.jpg"
	},
	{
		id: "euro",
		name: "Efectivo",
		weight: 21,
		multiplier3: 6,
		multiplier2: 2,
		src: "/symbols/euro.jpg"
	}
];
var SYMBOL_MAP = Object.fromEntries(SYMBOLS.map((s) => [s.id, s]));
/** Bolsa piloto del 12/12: 40 premios, mismos importes que el original. */
var EVENT_PRIZES = [
	{
		id: "puesto_1_100e",
		title: "1er puesto: 100 €",
		category: "Primero",
		kind: "efectivo",
		rewardType: "immediate",
		quantity: 1,
		unitCostEur: 100,
		expiryDays: 7
	},
	{
		id: "puesto_2_loteria",
		title: "2.º puesto: billete de lotería",
		category: "Primero",
		kind: "efectivo",
		rewardType: "immediate",
		quantity: 1,
		unitCostEur: 20,
		expiryDays: 10
	},
	{
		id: "puesto_3_cena",
		title: "3.er puesto: cena para dos",
		category: "Primero",
		kind: "casa",
		rewardType: "return",
		quantity: 1,
		unitCostEur: 42,
		expiryDays: 30
	},
	{
		id: "canas",
		title: "Caña de cerveza",
		category: "Resto",
		kind: "casa",
		rewardType: "immediate",
		quantity: 12,
		unitCostEur: 2.5,
		expiryDays: 15
	},
	{
		id: "tapas",
		title: "Tapa especial",
		category: "Resto",
		kind: "casa",
		rewardType: "return",
		quantity: 10,
		unitCostEur: 3.8,
		expiryDays: 21
	},
	{
		id: "monedas_1e",
		title: "Moneda de 1 €",
		category: "Resto",
		kind: "efectivo",
		rewardType: "immediate",
		quantity: 6,
		unitCostEur: 1,
		expiryDays: 7
	},
	{
		id: "refrescos",
		title: "Refresco / doble",
		category: "Resto",
		kind: "casa",
		rewardType: "return",
		quantity: 5,
		unitCostEur: 2.4,
		expiryDays: 21
	},
	{
		id: "monedas_2e",
		title: "Moneda de 2 €",
		category: "Resto",
		kind: "efectivo",
		rewardType: "immediate",
		quantity: 2,
		unitCostEur: 2,
		expiryDays: 7
	},
	{
		id: "billetes_5e",
		title: "Billete de 5 €",
		category: "Resto",
		kind: "efectivo",
		rewardType: "immediate",
		quantity: 2,
		unitCostEur: 5,
		expiryDays: 7
	}
];
function prizeSlots() {
	return EVENT_PRIZES.flatMap((prize) => Array.from({ length: prize.quantity }, () => prize.title));
}
function catalogCost() {
	let cash = 0;
	let house = 0;
	let quantity = 0;
	for (const prize of EVENT_PRIZES) {
		const line = prize.quantity * prize.unitCostEur;
		quantity += prize.quantity;
		if (prize.kind === "efectivo") cash += line;
		else house += line;
	}
	return {
		cash,
		house,
		quantity,
		pvp: cash + house
	};
}
function payout(multiplier) {
	return multiplier * 25;
}
function formatPts(n) {
	return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
var MILESTONES = [
	{
		id: "cana",
		at: 500,
		title: "Caña o refresco",
		note: "Una consumición de barra. Cortesía del local, sujeta a carta."
	},
	{
		id: "tapa",
		at: 1200,
		title: "Tapa de la casa",
		note: "Una tapa del día. No canjeable por dinero."
	},
	{
		id: "cafe",
		at: 2200,
		title: "Café y dulce",
		note: "Café o infusión y un dulce pequeño. Una vez por visita en este dispositivo."
	}
];
var QUIZ = [
	{
		id: "sal",
		prompt: "En la mesa, la sal junto al pan es sobre todo un gesto de…",
		options: [
			"Hospitalidad",
			"Apuesta",
			"Propina obligatoria",
			"Reserva"
		],
		answer: 0
	},
	{
		id: "pan",
		prompt: "Un pan de corteza crujiente y miga alveolada suele llevar…",
		options: [
			"Solo azúcar",
			"Harina, agua, sal y fermento",
			"Nata y cacao",
			"Solo aceite"
		],
		answer: 1
	},
	{
		id: "cana",
		prompt: "Una caña en España es, por lo general…",
		options: [
			"Un café largo",
			"Cerveza de barril en vaso pequeño",
			"Un postre",
			"Agua con gas"
		],
		answer: 1
	},
	{
		id: "tapa",
		prompt: "La tapa acompaña la bebida. Su sentido en barra es…",
		options: [
			"Sustituir la cuenta",
			"Compartir un bocado",
			"Pagar el alquiler",
			"Cerrar cocina"
		],
		answer: 1
	},
	{
		id: "aceite",
		prompt: "Para aliñar pan tostado, lo más habitual en casa es…",
		options: [
			"Ketchup",
			"Aceite de oliva",
			"Leche",
			"Vinagre de arroz solo"
		],
		answer: 1
	},
	{
		id: "cortesia",
		prompt: "Esta promoción es gratuita. Eso significa que…",
		options: [
			"Hay que comprar turnos",
			"No hay apuesta ni dinero real",
			"El premio es siempre efectivo",
			"Hace falta tarjeta"
		],
		answer: 1
	},
	{
		id: "evento",
		prompt: "El piloto de El Pan y la Sal señala el evento del…",
		options: [
			"12 de diciembre de 2026",
			"1 de enero de 2020",
			"15 de agosto de 2010",
			"24 de junio de 1999"
		],
		answer: 0
	},
	{
		id: "canje",
		prompt: "Un vale de cortesía se canjea…",
		options: [
			"En un cajero",
			"En barra, si el local lo acepta",
			"Por criptomonedas",
			"En Hacienda"
		],
		answer: 1
	}
];
var GAMES = [
	{
		id: "slot",
		name: "Rodillos",
		kicker: "Línea central",
		blurb: "Tabla fija, base 25. Fija hasta 2 columnas."
	},
	{
		id: "quiz",
		name: "Quiz",
		kicker: "Cinco preguntas",
		blurb: "Gastronomía y la casa. Cuenta la rapidez."
	},
	{
		id: "memory",
		name: "Memory",
		kicker: "Cuatro parejas",
		blurb: "Menos intentos, más puntos."
	},
	{
		id: "reflex",
		name: "Reflejos",
		kicker: "Catorce segundos",
		blurb: "Toca lo fresco. Esquiva lo quemado."
	},
	{
		id: "wheel",
		name: "Ruleta",
		kicker: "Un giro",
		blurb: "Cortesía al azar, sin apuesta."
	},
	{
		id: "scratch",
		name: "Rasca",
		kicker: "Un descubierto",
		blurb: "Rasca la tarjeta y quédate el resultado."
	}
];
var WHEEL_SLICES = [
	{
		label: "Pan",
		points: 40
	},
	{
		label: "Sal",
		points: 20
	},
	{
		label: "Caña",
		points: 80
	},
	{
		label: "Tapa",
		points: 110
	},
	{
		label: "Café",
		points: 60
	},
	{
		label: "Oliva",
		points: 30
	}
];
var DEFAULT_HOUSE = {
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
	schedule: "12/12/2026 · franja del local",
	soldBurger: 0,
	soldCopa: 0,
	soldBeer: 0,
	costOwn: 0,
	costExternal: 0
};
var EMPTY_SAVE = {
	version: 1,
	activeName: "",
	profiles: [],
	staffPin: "",
	soundOn: true,
	house: DEFAULT_HOUSE
};
var KEY = "confia360_play_free_v1";
function playerCode() {
	const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ";
	return `JUG-${alphabet[Math.floor(Math.random() * 24)]}${alphabet[Math.floor(Math.random() * 24)]}${Math.floor(Math.random() * 90 + 10)}`;
}
function normalizeProfile(raw) {
	return {
		name: raw.name,
		points: typeof raw.points === "number" ? raw.points : 0,
		claimed: Array.isArray(raw.claimed) ? raw.claimed : [],
		coupons: Array.isArray(raw.coupons) ? raw.coupons : [],
		credits: typeof raw.credits === "number" ? raw.credits : 0,
		turns: typeof raw.turns === "number" ? raw.turns : 0,
		code: typeof raw.code === "string" && raw.code ? raw.code : playerCode(),
		bote: typeof raw.bote === "number" ? raw.bote : 2500,
		reachedAt: typeof raw.reachedAt === "number" ? raw.reachedAt : 0
	};
}
function num(value, fallback) {
	return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function normalizeHouse(raw) {
	const house = {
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
		schedule: typeof raw?.schedule === "string" && raw.schedule ? raw.schedule : DEFAULT_HOUSE.schedule,
		soldBurger: num(raw?.soldBurger, 0),
		soldCopa: num(raw?.soldCopa, 0),
		soldBeer: num(raw?.soldBeer, 0),
		costOwn: num(raw?.costOwn, 0),
		costExternal: num(raw?.costExternal, 0)
	};
	if (house.copa === 6 && house.burgerTurns === 1 && house.copaTurns === 1 && house.beerTurns === 1) {
		house.copa = DEFAULT_HOUSE.copa;
		house.burgerTurns = DEFAULT_HOUSE.burgerTurns;
		house.copaTurns = DEFAULT_HOUSE.copaTurns;
		house.beerTurns = DEFAULT_HOUSE.beerTurns;
		if (house.marginPct === 65) house.marginPct = DEFAULT_HOUSE.marginPct;
	}
	return house;
}
function loadSave() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return EMPTY_SAVE;
		const parsed = JSON.parse(raw);
		if (parsed.version !== 1 || !Array.isArray(parsed.profiles)) return EMPTY_SAVE;
		return {
			version: 1,
			activeName: typeof parsed.activeName === "string" ? parsed.activeName : "",
			profiles: parsed.profiles.filter((p) => p && typeof p.name === "string").map((p) => normalizeProfile(p)),
			staffPin: typeof parsed.staffPin === "string" ? parsed.staffPin : "",
			soundOn: parsed.soundOn !== false,
			house: normalizeHouse(parsed.house)
		};
	} catch {
		return EMPTY_SAVE;
	}
}
function writeSave(save) {
	localStorage.setItem(KEY, JSON.stringify(save));
}
function activeProfile(save) {
	return save.profiles.find((p) => p.name === save.activeName) ?? null;
}
function upsertName(save, name) {
	const clean = name.trim().slice(0, 24);
	if (clean.length < 2) return save;
	const found = save.profiles.find((p) => p.name.toLowerCase() === clean.toLowerCase());
	if (found) return {
		...save,
		activeName: found.name
	};
	return {
		...save,
		activeName: clean,
		profiles: [...save.profiles, {
			name: clean,
			points: 0,
			claimed: [],
			coupons: [],
			credits: 0,
			turns: 0,
			code: playerCode(),
			bote: 2500,
			reachedAt: 0
		}]
	};
}
function pickSymbol() {
	const total = SYMBOLS.reduce((sum, s) => sum + s.weight, 0);
	let roll = Math.random() * total;
	for (const symbol of SYMBOLS) {
		roll -= symbol.weight;
		if (roll <= 0) return symbol.id;
	}
	return "euro";
}
function scoreLine(line) {
	const [a, b, c] = line;
	if (a === b && b === c) {
		const sym = SYMBOL_MAP[a];
		return {
			points: sym.multiplier3 * 25,
			label: `3× ${sym.name}`
		};
	}
	const counts = /* @__PURE__ */ new Map();
	for (const id of line) counts.set(id, (counts.get(id) ?? 0) + 1);
	let best = null;
	for (const [id, n] of counts) {
		const pair = SYMBOL_MAP[id].multiplier2 ?? 0;
		if (n >= 2 && pair > 0 && (!best || pair > (SYMBOL_MAP[best].multiplier2 ?? 0))) best = id;
	}
	if (best) {
		const sym = SYMBOL_MAP[best];
		return {
			points: (sym.multiplier2 ?? 0) * 25,
			label: `2× ${sym.name}`
		};
	}
	return {
		points: 0,
		label: "Sin premio"
	};
}
function playSpin(save, gained) {
	const profile = activeProfile(save);
	if (!profile || profile.credits < 1) return save;
	const withPoints = bankPoints(save, gained);
	const current = activeProfile(withPoints);
	if (!current) return save;
	const next = {
		...current,
		credits: current.credits - 1,
		turns: current.turns + 1
	};
	return {
		...withPoints,
		profiles: withPoints.profiles.map((p) => p.name === current.name ? next : p)
	};
}
function grantTurn(save, kind) {
	const profile = activeProfile(save);
	if (!profile) return save;
	const house = { ...save.house };
	const add = kind === "burger" ? house.burgerTurns : kind === "copa" ? house.copaTurns : kind === "cerveza" ? house.beerTurns : 1;
	if (kind === "burger") house.soldBurger += 1;
	if (kind === "copa") house.soldCopa += 1;
	if (kind === "cerveza") house.soldBeer += 1;
	return {
		...save,
		house,
		profiles: save.profiles.map((p) => p.name === profile.name ? {
			...p,
			credits: p.credits + add
		} : p)
	};
}
function patchHouse(save, patch) {
	return {
		...save,
		house: {
			...save.house,
			...patch
		}
	};
}
function projectedPrize(rank) {
	if (rank < 1) return "Sin puesto";
	return prizeSlots()[rank - 1] ?? "Fuera de la bolsa";
}
function codePart(bytes) {
	const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	return [...bytes].map((n) => alphabet[n % 32]).join("");
}
function courtesyCode() {
	const bytes = /* @__PURE__ */ new Uint8Array(8);
	crypto.getRandomValues(bytes);
	return `C360-${codePart(bytes.slice(0, 4))}-${codePart(bytes.slice(4))}`;
}
function bankPoints(save, gained, now = Date.now()) {
	const profile = activeProfile(save);
	if (!profile || gained <= 0) return save;
	const points = profile.points + Math.floor(gained);
	const reachedAt = now;
	const fresh = MILESTONES.filter((m) => points >= m.at && !profile.claimed.includes(m.id));
	const coupons = [...fresh.map((m) => couponFrom(m, profile.name, now)), ...profile.coupons];
	const claimed = [...profile.claimed, ...fresh.map((m) => m.id)];
	const next = {
		...profile,
		points,
		claimed,
		coupons,
		reachedAt
	};
	return {
		...save,
		profiles: save.profiles.map((p) => p.name === profile.name ? next : p)
	};
}
function couponFrom(m, owner, now) {
	return {
		id: `${m.id}-${now}-${owner}`,
		code: courtesyCode(),
		title: m.title,
		note: m.note,
		createdAt: now,
		redeemedAt: null,
		owner
	};
}
function redeemCoupon(save, id, now = Date.now()) {
	return {
		...save,
		profiles: save.profiles.map((p) => ({
			...p,
			coupons: p.coupons.map((c) => c.id === id && !c.redeemedAt ? {
				...c,
				redeemedAt: now
			} : c)
		}))
	};
}
function ranked(save) {
	return [...save.profiles].sort((a, b) => b.points - a.points || a.reachedAt - b.reachedAt || a.name.localeCompare(b.name, "es"));
}
function allCoupons(save) {
	return save.profiles.flatMap((p) => p.coupons).sort((a, b) => b.createdAt - a.createdAt);
}
function shuffle(items) {
	const next = [...items];
	for (let i = next.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		const swap = next[i];
		next[i] = next[j];
		next[j] = swap;
	}
	return next;
}
function pickQuiz(count = 5) {
	return shuffle(QUIZ).slice(0, count);
}
function memoryScore(moves, seconds) {
	return Math.max(40, 420 - moves * 28 - Math.floor(seconds) * 3);
}
/** Medias del panel original cuando aún no hay caja: 0,4 burger, 0,6 copa, 1,2 cerveza. */
var SIM = {
	burger: .4,
	copa: .6,
	cerveza: 1.2,
	returnRate: .45,
	visitMargin: 18
};
function round2(n) {
	return Math.round(n * 100) / 100;
}
function ledger(house, players) {
	const recordedIncome = house.soldBurger * house.burger + house.soldCopa * house.copa + house.soldBeer * house.cerveza;
	const credits = house.soldBurger * house.burgerTurns + house.soldCopa * house.copaTurns + house.soldBeer * house.beerTurns;
	const catalog = catalogCost();
	const prizeCost = round2(catalog.cash + catalog.house * (house.cogsPct / 100));
	const recorded = recordedIncome > 0;
	const headcount = recorded ? Math.max(players, 1) : Math.max(players, house.capacity, 1);
	const sales = recorded ? recordedIncome : headcount * (SIM.burger * house.burger + SIM.copa * house.copa + SIM.cerveza * house.cerveza);
	const marginRatio = Math.max(.05, house.marginPct / 100);
	const returnQty = EVENT_PRIZES.filter((prize) => prize.rewardType === "return").reduce((sum, prize) => sum + prize.quantity, 0);
	const returnMargin = recorded ? 0 : Math.round(returnQty * SIM.returnRate) * SIM.visitMargin;
	const totalSales = sales + (recorded ? 0 : returnMargin / marginRatio);
	const gross = sales * marginRatio + returnMargin;
	const net = gross - prizeCost;
	const roi = prizeCost > 0 ? Math.round(net / prizeCost * 100) : 0;
	const salesRoi = totalSales > 0 ? Math.round(net / totalSales * 1e3) / 10 : 0;
	const breakEven = headcount > 0 ? round2(Math.max(0, prizeCost - returnMargin) / marginRatio / headcount) : 0;
	return {
		source: recorded ? "caja" : "simulacion",
		income: round2(totalSales),
		credits,
		players: headcount,
		grossMargin: round2(gross),
		prizePvp: round2(catalog.pvp),
		prizeCost,
		cashCost: round2(catalog.cash),
		housePvp: round2(catalog.house),
		net: round2(net),
		roi,
		salesRoi,
		breakEven
	};
}
function euro$2(n) {
	return n.toLocaleString("es-ES", {
		style: "currency",
		currency: "EUR"
	});
}
function managerReport(save, now = /* @__PURE__ */ new Date()) {
	const house = save.house;
	const money = ledger(house, save.profiles.length);
	const mesa = ranked(save);
	const catalog = catalogCost();
	return [
		`# Manual operativo — El Pan y la Sal`,
		``,
		`Generado ${now.toLocaleString("es-ES")} · ${house.schedule}`,
		`Aforo ${house.capacity} · hasta ${house.perPhone} jugadores por teléfono`,
		house.whatsapp ? `Baja WhatsApp: ${house.whatsapp}` : `Baja WhatsApp: sin configurar`,
		house.email ? `Baja correo: ${house.email}` : `Baja correo: sin configurar`,
		``,
		`## Tarifas de barra`,
		``,
		`| Consumición | Precio | Turnos |`,
		`| --- | ---: | ---: |`,
		`| Burger | ${euro$2(house.burger)} | +${house.burgerTurns} |`,
		`| Copa | ${euro$2(house.copa)} | +${house.copaTurns} |`,
		`| Cerveza / refresco | ${euro$2(house.cerveza)} | +${house.beerTurns} |`,
		`| Cortesía | ${euro$2(0)} | +1, fuera de caja |`,
		``,
		`1 crédito = 1 turno. Se empieza en 0. Esta copia no cobra con tarjeta: la barra anota la consumición.`,
		``,
		`## 01. Experiencia del jugador`,
		``,
		`Entra por la tablet del local. El nombre queda en este aparato, con ficha JUG y cartera de vales.`,
		`Empieza con 0 turnos. La barra valida la consumición y carga los turnos de la tarifa.`,
		`Fijar bloquea hasta 2 columnas. Tras tres iguales en la línea central, Fijar queda bloqueado hasta la siguiente tirada.`,
		`El ranking es de este dispositivo. En la frontera de un premio, desempata quien llegó antes a esos puntos.`,
		``,
		`## 02. Funciones de barra`,
		``,
		`PIN local, no publicado. Canje de vales, carga de turnos (burger, copa, cerveza o cortesía) y este informe.`,
		`La cortesía no entra en la caja. Burger, copa y cerveza sí, al precio de la tarifa.`,
		``,
		`## 03. Reglas y puntuación`,
		``,
		`Tabla fija, sin bote creciente. Base igualada: 25 puntos. Paga la línea central. Sin combinación no hay puntos.`,
		...SYMBOLS.map((s) => {
			const pair = s.multiplier2 ? ` · par ${formatPts(payout(s.multiplier2))} pts (×${s.multiplier2})` : "";
			return `- 3× ${s.name}: ${formatPts(payout(s.multiplier3))} pts (×${s.multiplier3})${pair}`;
		}),
		`Cortesías por puntos, aparte de la bolsa del evento:`,
		...MILESTONES.map((m) => `- ${m.at} pts · ${m.title}. ${m.note}`),
		``,
		`## Bolsa del evento (${catalog.quantity} premios · PVP ${euro$2(catalog.pvp)})`,
		``,
		`| Premio | Tipo | Cantidad | PVP | Caduca |`,
		`| --- | --- | ---: | ---: | ---: |`,
		...EVENT_PRIZES.map((prize) => `| ${prize.title} | ${prize.kind === "efectivo" ? "Efectivo" : "Casa"} | ${prize.quantity} | ${euro$2(prize.unitCostEur)} | ${prize.expiryDays} días |`),
		``,
		`Efectivo y lotería a valor facial (${euro$2(catalog.cash)}). Premios de casa a PVP ${euro$2(catalog.house)}, coste real al ${house.cogsPct} % de ese PVP.`,
		``,
		`## 04. Rentabilidad`,
		``,
		money.source === "caja" ? `Escenario: caja real de este aparato.` : `Escenario: simulación sobre ${money.players} plazas (0,4 burger, 0,6 copa y 1,2 cerveza por persona) más el retorno de premios de casa.`,
		`Margen bruto de barra: ${house.marginPct} %.`,
		`Coste real de premios = efectivo a la cara + PVP de casa × ${house.cogsPct} %.`,
		`Beneficio neto = margen bruto − coste real.`,
		`ROI % = beneficio neto / coste real de premios.`,
		`Equilibrio = consumo medio por jugador que cubre ese coste.`,
		``,
		`| Concepto | Cifra |`,
		`| --- | ---: |`,
		`| Burger anotadas | ${house.soldBurger} |`,
		`| Copas | ${house.soldCopa} |`,
		`| Cervezas | ${house.soldBeer} |`,
		`| Turnos de caja | ${money.credits} |`,
		`| Ingreso considerado | ${euro$2(money.income)} |`,
		`| PVP de la bolsa | ${euro$2(money.prizePvp)} |`,
		`| Coste real de premios | ${euro$2(money.prizeCost)} |`,
		`| Margen bruto | ${euro$2(money.grossMargin)} |`,
		`| Beneficio neto | ${euro$2(money.net)} |`,
		`| ROI sobre premios | ${money.roi} % |`,
		`| Rentabilidad sobre ventas | ${money.salesRoi.toFixed(1)} % |`,
		`| Equilibrio | ${euro$2(money.breakEven)} / jugador |`,
		``,
		`## 05. Checklist del día`,
		``,
		`- Antes de abrir: PIN de barra, tarifas, aforo, canales de baja y la bolsa de 40.`,
		`- En servicio: validar la consumición delante del cliente y no cargar cortesía como venta.`,
		`- Al cerrar: canjear vales pendientes, revisar empates en la frontera y exportar este informe.`,
		``,
		`## Mesa de este dispositivo`,
		``,
		...mesa.length ? mesa.map((p, i) => `${i + 1}. ${p.name} · ${p.points} pts · ${projectedPrize(i + 1)} · ${p.credits} turnos · ${p.turns} tiradas`) : [`Sin jugadores.`],
		``
	].join("\n");
}
var CHAPTERS = [
	{
		id: "01",
		title: "Jugador"
	},
	{
		id: "02",
		title: "Barra"
	},
	{
		id: "03",
		title: "Reglas"
	},
	{
		id: "04",
		title: "Margen"
	},
	{
		id: "05",
		title: "Checklist"
	}
];
function ManagerGuide({ save, onHouse, onGrant }) {
	const [chapter, setChapter] = (0, import_react.useState)("01");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const house = save.house;
	const money = (0, import_react.useMemo)(() => ledger(house, save.profiles.length), [house, save.profiles.length]);
	const active = save.profiles.find((p) => p.name === save.activeName);
	async function copyReport() {
		await navigator.clipboard.writeText(managerReport(save));
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1600);
	}
	function download() {
		const text = managerReport(save);
		const blob = new Blob([text], { type: "text/markdown" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		link.href = url;
		link.download = `informe-pan-y-sal-${day}.md`;
		link.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "informe",
		className: "grid gap-3 bg-console p-3 text-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-line px-3 text-sm",
						onClick: () => void copyReport(),
						children: copied ? "Copiado" : "Copiar texto"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-line px-3 text-sm",
						onClick: download,
						children: "Descargar .md"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full bg-accent px-3 text-sm font-semibold text-ink",
						onClick: () => window.print(),
						children: "Imprimir / PDF"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto",
				children: CHAPTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "h-11 shrink-0 border-b-2 px-2 text-sm " + (chapter === item.id ? "border-accent text-paper" : "border-transparent text-muted"),
					onClick: () => setChapter(item.id),
					children: [
						item.id,
						". ",
						item.title
					]
				}, item.id))
			}),
			chapter === "01" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-2 text-sm leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg",
						children: "01. Experiencia del jugador"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Tablet del local. Alta con nombre. Hasta ",
						house.perPhone,
						" fichas por teléfono en el modelo del Club; aquí cada nombre es una ficha de este aparato."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Empieza con 0 turnos. La barra anota la consumición: 1 crédito = 1 turno, según la tarifa (burger, copa o cerveza)." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fijar: hasta 2 columnas, y se ve en oro. Tras tres iguales, Fijar se bloquea hasta la tirada siguiente." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Baja del Club: ",
						house.whatsapp || "WhatsApp sin configurar",
						" · ",
						house.email || "correo sin configurar",
						"."
					] })
				]
			}),
			chapter === "02" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg",
						children: "02. Barra"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Jugador activo: ", active ? `${active.name} · ${active.credits} turnos` : "ninguno. Que entre en la máquina antes de cargar."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grant, {
								title: "Burger",
								detail: `${euro$1(house.burger)} · +${house.burgerTurns} turnos`,
								onClick: () => onGrant("burger")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grant, {
								title: "Copa",
								detail: `${euro$1(house.copa)} · +${house.copaTurns} turnos`,
								onClick: () => onGrant("copa")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grant, {
								title: "Cerveza / refresco",
								detail: `${euro$1(house.cerveza)} · +${house.beerTurns} turnos`,
								onClick: () => onGrant("cerveza")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grant, {
								title: "Cortesía",
								detail: "0 € · +1 turno, fuera de caja",
								onClick: () => onGrant("cortesia")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: "La cortesía no suma caja. Burger, copa y cerveza sí, al precio de la tarifa."
					})
				]
			}),
			chapter === "03" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg",
						children: "03. Reglas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Tabla fija, base ",
						25,
						", sin bote. Paga la línea central. Sin combinación: 0 puntos."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-1 tabular-nums",
						children: SYMBOLS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"3× ",
							s.name,
							" ",
							formatPts(payout(s.multiplier3)),
							s.multiplier2 ? ` · par ${formatPts(payout(s.multiplier2))}` : ""
						] }, s.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Bolsa: ",
						catalogCost().quantity,
						" premios · PVP",
						" ",
						catalogCost().pvp.toLocaleString("es-ES", {
							style: "currency",
							currency: "EUR"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-1 tabular-nums",
						children: EVENT_PRIZES.map((prize) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							prize.quantity,
							"× ",
							prize.title,
							" · ",
							euro$1(prize.unitCostEur)
						] }, prize.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-1",
						children: MILESTONES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							m.at,
							" pts · ",
							m.title
						] }, m.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "En la frontera de un premio, queda delante quien llegó antes." })
				]
			}),
			chapter === "04" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg",
						children: "04. Margen"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted",
						children: [
							money.source === "caja" ? "Caja de este aparato." : `Simulación sobre ${money.players} plazas, como en el panel original.`,
							" ",
							"Coste real = efectivo a la cara + PVP de casa × COGS. ROI = beneficio / ese coste."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Burger €",
								value: house.burger,
								onChange: (burger) => onHouse({ burger })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Copa €",
								value: house.copa,
								onChange: (copa) => onHouse({ copa })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Cerveza €",
								value: house.cerveza,
								onChange: (cerveza) => onHouse({ cerveza })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Turnos burger",
								value: house.burgerTurns,
								onChange: (burgerTurns) => onHouse({ burgerTurns })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Turnos copa",
								value: house.copaTurns,
								onChange: (copaTurns) => onHouse({ copaTurns })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Turnos cerveza",
								value: house.beerTurns,
								onChange: (beerTurns) => onHouse({ beerTurns })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Margen %",
								value: house.marginPct,
								onChange: (marginPct) => onHouse({ marginPct })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "COGS casa %",
								value: house.cogsPct,
								onChange: (cogsPct) => onHouse({ cogsPct })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								label: "Aforo",
								value: house.capacity,
								onChange: (capacity) => onHouse({ capacity })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-y-1 tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Ingreso" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: euro$1(money.income)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Turnos de caja" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: money.credits
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Coste real premios" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: euro$1(money.prizeCost)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Beneficio neto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right",
								children: euro$1(money.net)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "ROI premios" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "text-right",
								children: [money.roi, " %"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Equilibrio" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "text-right",
								children: [euro$1(money.breakEven), " / jugador"]
							})
						]
					})
				]
			}),
			chapter === "05" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-2 text-sm leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg",
						children: "05. Checklist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Antes: PIN, precios, aforo, WhatsApp y correo de baja, premios." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "En servicio: validar el turno delante del cliente. No apuntar una cortesía como venta." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Al cerrar: vales pendientes, empates y este informe en PDF o Markdown." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-muted",
						children: ["Horario", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-11 border border-line bg-console-2 px-2 text-paper",
							value: house.schedule,
							onChange: (e) => onHouse({ schedule: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-muted",
						children: ["WhatsApp de baja", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-11 border border-line bg-console-2 px-2 text-paper",
							value: house.whatsapp,
							onChange: (e) => onHouse({ whatsapp: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-muted",
						children: ["Correo de baja", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-11 border border-line bg-console-2 px-2 text-paper",
							value: house.email,
							onChange: (e) => onHouse({ email: e.target.value })
						})]
					})
				]
			})
		]
	});
}
function euro$1(n) {
	return n.toLocaleString("es-ES", {
		style: "currency",
		currency: "EUR"
	});
}
function Grant({ title, detail, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "flex h-14 items-center justify-between border border-line bg-console-2 px-3 text-left",
		onClick,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-accent",
			children: detail
		})]
	});
}
function Price({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "grid gap-1 text-xs text-muted",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			inputMode: "decimal",
			className: "h-11 border border-line bg-console-2 px-2 text-base text-paper tabular-nums",
			value,
			onChange: (e) => onChange(Number(e.target.value) || 0)
		})]
	});
}
var ctx = null;
function context() {
	if (typeof window === "undefined") return null;
	if (!ctx) ctx = new AudioContext();
	return ctx;
}
function unlockAudio() {
	const audio = context();
	if (audio && audio.state === "suspended") audio.resume();
}
function fanfare() {
	const audio = context();
	if (!audio) return;
	[
		523,
		659,
		784,
		1046
	].forEach((freq, i) => {
		const osc = audio.createOscillator();
		const amp = audio.createGain();
		osc.type = i === 3 ? "triangle" : "sine";
		osc.frequency.value = freq;
		osc.connect(amp);
		amp.connect(audio.destination);
		const start = audio.currentTime + i * .11;
		amp.gain.setValueAtTime(1e-4, start);
		amp.gain.exponentialRampToValueAtTime(.06, start + .02);
		amp.gain.exponentialRampToValueAtTime(1e-4, start + .22);
		osc.start(start);
		osc.stop(start + .24);
	});
}
function tone(freq, ms = 90, gain = .04) {
	const audio = context();
	if (!audio) return;
	const osc = audio.createOscillator();
	const amp = audio.createGain();
	osc.type = "sine";
	osc.frequency.value = freq;
	amp.gain.value = gain;
	osc.connect(amp);
	amp.connect(audio.destination);
	const now = audio.currentTime;
	amp.gain.setValueAtTime(gain, now);
	amp.gain.exponentialRampToValueAtTime(1e-4, now + ms / 1e3);
	osc.start(now);
	osc.stop(now + ms / 1e3);
}
var START = [
	[
		"cana",
		"tapa",
		"loteria"
	],
	[
		"euro",
		"pan_sal",
		"loteria"
	],
	[
		"cena",
		"pan_sal",
		"euro"
	]
];
function SymbolFace({ id }) {
	const def = SYMBOL_MAP[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: def.src,
		alt: def.name,
		className: "aspect-square w-full rounded-2xl border border-line object-cover"
	});
}
function SlotGame({ sound, locked, name, code, points, credits, turns, rank, total, prize, onSpin, onTable }) {
	const [cols, setCols] = (0, import_react.useState)(START);
	const [held, setHeld] = (0, import_react.useState)([
		false,
		false,
		false
	]);
	const [spinning, setSpinning] = (0, import_react.useState)(false);
	const [holdLocked, setHoldLocked] = (0, import_react.useState)(false);
	const [burst, setBurst] = (0, import_react.useState)("");
	const [label, setLabel] = (0, import_react.useState)("Toca «Fijar» en hasta 2 columnas");
	const busy = (0, import_react.useRef)(false);
	const noTurns = credits < 1;
	function toggle(index) {
		if (spinning || holdLocked) return;
		setHeld((current) => {
			const next = [...current];
			if (next[index]) {
				next[index] = false;
				return next;
			}
			if (next.filter(Boolean).length >= 2) return current;
			next[index] = true;
			return next;
		});
	}
	function spin() {
		if (busy.current || locked || noTurns) return;
		busy.current = true;
		setSpinning(true);
		setHoldLocked(false);
		setBurst("");
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const started = performance.now();
		const duration = reduce ? 80 : 900;
		const final = cols.map((col, i) => held[i] ? col : [
			pickSymbol(),
			pickSymbol(),
			pickSymbol()
		]);
		let raf = 0;
		const frame = (now) => {
			if (now - started < duration) {
				setCols((current) => current.map((col, i) => held[i] ? col : [
					pickSymbol(),
					pickSymbol(),
					pickSymbol()
				]));
				raf = requestAnimationFrame(frame);
				return;
			}
			cancelAnimationFrame(raf);
			const line = [
				final[0][1],
				final[1][1],
				final[2][1]
			];
			const scored = scoreLine(line);
			const triple = line[0] === line[1] && line[1] === line[2];
			setCols(final);
			setSpinning(false);
			setLabel(triple ? `${scored.label} · ${formatPts(scored.points)} pts · Fijar bloqueado` : scored.points > 0 ? `${scored.label} · +${formatPts(scored.points)}` : "Sin premio en la línea");
			if (triple) {
				setHeld([
					false,
					false,
					false
				]);
				setHoldLocked(true);
				setBurst(`${scored.label} · ${formatPts(scored.points)} pts`);
				if (sound) fanfare();
			} else if (sound) tone(scored.points > 0 ? 520 : 280, 120);
			onSpin(scored.points);
			busy.current = false;
		};
		raf = requestAnimationFrame(frame);
	}
	const initials = (name || "Aa").slice(0, 2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted",
					children: "Evento 12/12/2026"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-accent",
					children: "1 crédito = 1 turno"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-line bg-surface px-3 py-2 text-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-paper",
					children: [
						"Puesto #",
						total ? rank : 0,
						"/",
						total || 0,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: " · Premio de puesto: "
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent",
							children: prize
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-paper",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-2 inline-grid size-8 place-items-center rounded-full border border-line text-xs",
							children: initials
						}),
						code,
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-accent",
							children: [points, " pts"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Turnos ",
						credits,
						" · tiradas ",
						turns
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 rounded-2xl border border-accent/50 bg-surface px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/symbols/pan.jpg",
						alt: "",
						className: "size-12 rounded-xl object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-accent",
							children: "Premio fijo"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-muted",
							children: "3× El Pan y la Sal · tabla sin bote"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-2xl font-semibold text-accent",
							children: formatPts(payout(100))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-accent",
							children: "puntos"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "flex w-full items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2 text-left",
				onClick: onTable,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-paper",
						children: "Evento 12/12/2026"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block text-xs text-muted",
						children: "Tabla de premios y turnos"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-right text-prize",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xl font-semibold",
						children: "40/40"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs",
						children: "ver bolsa"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-line bg-bg p-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mb-2 flex items-center gap-2 px-1 text-xs text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3" }),
							holdLocked ? "Fijar bloqueado tras tres iguales" : label,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-auto text-paper",
								children: "Puntuación igualada"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 left-0 z-10 h-5 w-2 -translate-y-1/2 rounded-r bg-accent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 right-0 z-10 h-5 w-2 -translate-y-1/2 rounded-l bg-accent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2 px-2",
								children: cols.map((col, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative grid gap-2 rounded-2xl p-1 " + (held[i] ? "bg-accent/15 ring-2 ring-accent" : ""),
									children: [held[i] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-accent px-2 text-[10px] font-semibold tracking-wide text-ink",
										children: "FIJADA"
									}), col.map((id, row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: (row === 1 ? "rounded-2xl ring-2 ring-accent " : "") + (burst && row === 1 ? "reel-hit" : ""),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SymbolFace, { id })
									}, `${i}-${row}`))]
								}, i))
							})
						]
					}),
					burst && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "reel-hit mt-3 text-center text-lg font-semibold text-accent",
						role: "status",
						children: burst
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 grid grid-cols-3 gap-2",
						children: held.map((on, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: holdLocked || spinning,
							"aria-pressed": on,
							className: "flex h-12 items-center justify-center gap-1 rounded-2xl border text-sm font-semibold disabled:opacity-40 " + (on ? "border-accent bg-accent text-ink" : "border-line bg-surface text-paper"),
							onClick: () => toggle(i),
							children: [on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "size-4" }), on ? "Fijada" : "Fijar"]
						}, i))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-line bg-surface px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Créditos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-semibold",
						children: credits
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-accent/60 bg-surface px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-accent",
						children: "Puntos ranking"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-semibold text-accent",
						children: points
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-12 rounded-full bg-accent font-semibold text-ink disabled:opacity-40",
				onClick: spin,
				disabled: spinning || locked || noTurns,
				children: locked ? "Entra con tu nombre" : noTurns ? "Sin turnos · pide en barra" : "Tirar · 1 turno"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs text-muted",
				children: "Sin apuesta. El turno lo valida la barra. Los puntos no son dinero."
			})
		]
	});
}
function QuizGame({ sound, onDone }) {
	const [questions] = (0, import_react.useState)(() => pickQuiz(5));
	const [index, setIndex] = (0, import_react.useState)(0);
	const [score, setScore] = (0, import_react.useState)(0);
	const [left, setLeft] = (0, import_react.useState)(12);
	const [locked, setLocked] = (0, import_react.useState)(false);
	const scoreRef = (0, import_react.useRef)(0);
	const done = (0, import_react.useRef)(false);
	const lockRef = (0, import_react.useRef)(false);
	const question = questions[index];
	(0, import_react.useEffect)(() => {
		if (!question || locked) return;
		const start = performance.now();
		let raf = 0;
		const loop = (now) => {
			const remain = Math.max(0, 12 - (now - start) / 1e3);
			setLeft(remain);
			if (remain <= 0) {
				advance(false, 0);
				return;
			}
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [
		index,
		locked,
		question
	]);
	function advance(correct, secondsLeft) {
		if (done.current || lockRef.current) return;
		lockRef.current = true;
		const gain = correct ? 70 + Math.round(secondsLeft * 4) : 0;
		scoreRef.current += gain;
		setScore(scoreRef.current);
		setLocked(true);
		if (sound && correct) tone(640, 80);
		window.setTimeout(() => {
			if (index + 1 >= questions.length) {
				done.current = true;
				onDone(scoreRef.current);
				return;
			}
			setLocked(false);
			lockRef.current = false;
			setLeft(12);
			setIndex((n) => n + 1);
		}, 450);
	}
	if (!question) return null;
	if (done.current) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-paper",
		children: [
			"Quiz cerrado · ",
			score,
			" puntos"
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					index + 1,
					" / ",
					questions.length
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					Math.ceil(left),
					" s · ",
					score,
					" pts"
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl leading-tight text-paper",
				children: question.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2",
				children: question.options.map((option, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: locked,
					className: "min-h-12 rounded-2xl border border-line bg-surface px-4 text-left text-paper disabled:opacity-60",
					onClick: () => advance(i === question.answer, left),
					children: option
				}, option))
			})
		]
	});
}
var PAIRS = [
	"pan_sal",
	"loteria",
	"cena",
	"tapa"
];
function MemoryGame({ onDone }) {
	const [deck] = (0, import_react.useState)(() => shuffle([...PAIRS, ...PAIRS].map((id, i) => ({
		key: `${id}-${i}`,
		id
	}))));
	const [open, setOpen] = (0, import_react.useState)([]);
	const [known, setKnown] = (0, import_react.useState)([]);
	const [moves, setMoves] = (0, import_react.useState)(0);
	const start = (0, import_react.useRef)(performance.now());
	const done = (0, import_react.useRef)(false);
	function tap(index) {
		if (done.current || known.includes(index) || open.includes(index) || open.length === 2) return;
		const next = [...open, index];
		setOpen(next);
		if (next.length < 2) return;
		setMoves((n) => n + 1);
		const [a, b] = next;
		const match = deck[a]?.id === deck[b]?.id;
		window.setTimeout(() => {
			if (match) {
				const found = [
					...known,
					a,
					b
				];
				setKnown(found);
				if (found.length === deck.length && !done.current) {
					done.current = true;
					const seconds = (performance.now() - start.current) / 1e3;
					onDone(memoryScore(moves + 1, seconds));
				}
			}
			setOpen([]);
		}, 420);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [
				"Intentos ",
				moves,
				". Empareja la casa."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-4 gap-2",
			children: deck.map((card, index) => {
				const face = open.includes(index) || known.includes(index);
				const def = SYMBOL_MAP[card.id];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": face ? def.name : "Carta boca abajo",
					className: "grid h-20 place-items-center overflow-hidden rounded-2xl border border-line bg-ink",
					onClick: () => tap(index),
					children: face ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: def.src,
						alt: "",
						className: "h-full w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg text-muted",
						children: "?"
					})
				}, card.key);
			})
		})]
	});
}
function ReflexGame({ onDone }) {
	const [cell, setCell] = (0, import_react.useState)(null);
	const [good, setGood] = (0, import_react.useState)(true);
	const [left, setLeft] = (0, import_react.useState)(14);
	const [score, setScore] = (0, import_react.useState)(0);
	const scoreRef = (0, import_react.useRef)(0);
	const goodRef = (0, import_react.useRef)(true);
	const cellRef = (0, import_react.useRef)(null);
	const done = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const end = performance.now() + 14e3;
		let next = performance.now() + 500;
		let raf = 0;
		const loop = (now) => {
			const remain = Math.max(0, end - now);
			setLeft(remain / 1e3);
			if (remain <= 0) {
				if (!done.current) {
					done.current = true;
					onDone(Math.max(0, scoreRef.current));
				}
				return;
			}
			if (now >= next) {
				const id = Math.floor(Math.random() * 9);
				const fresh = Math.random() > .3;
				cellRef.current = id;
				goodRef.current = fresh;
				setCell(id);
				setGood(fresh);
				next = now + 720 + Math.random() * 380;
			}
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [onDone]);
	function hit(index) {
		if (done.current || cellRef.current !== index) return;
		const delta = goodRef.current ? 40 : -18;
		scoreRef.current = Math.max(0, scoreRef.current + delta);
		setScore(scoreRef.current);
		cellRef.current = null;
		setCell(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [
				Math.ceil(left),
				" s · ",
				score,
				" pts. Toca el claro, evita el oscuro."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-3 gap-2",
			children: Array.from({ length: 9 }, (_, i) => {
				const on = cell === i;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": on ? good ? "Fresco" : "Quemado" : "Vacío",
					className: "h-20 rounded-2xl border " + (on && good ? "border-accent-soft bg-accent-soft text-ink" : on ? "border-accent bg-accent text-paper" : "border-line bg-surface"),
					onClick: () => hit(i)
				}, i);
			})
		})]
	});
}
function WheelGame({ onDone }) {
	const [deg, setDeg] = (0, import_react.useState)(0);
	const [label, setLabel] = (0, import_react.useState)("Un giro gratuito.");
	const [spent, setSpent] = (0, import_react.useState)(false);
	function spin() {
		if (spent) return;
		setSpent(true);
		const index = Math.floor(Math.random() * WHEEL_SLICES.length);
		const slice = WHEEL_SLICES[index];
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const turn = 360 * (reduce ? 0 : 4) + 360 / WHEEL_SLICES.length * (WHEEL_SLICES.length - index);
		setDeg(turn);
		window.setTimeout(() => {
			setLabel(`${slice.label} · +${slice.points}`);
			onDone(slice.points, slice.label);
		}, reduce ? 40 : 2600);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid justify-items-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid size-56 place-items-center rounded-full border border-line bg-raised text-center transition-transform duration-1000",
				style: { transform: `rotate(${deg}deg)` },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "-rotate-0 grid gap-1 px-6",
					children: WHEEL_SLICES.map((slice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted",
						children: [
							slice.label,
							" ",
							slice.points
						]
					}, slice.label))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-12 rounded-full bg-accent px-6 text-paper font-semibold disabled:opacity-40",
				onClick: spin,
				disabled: spent,
				children: "Girar gratis"
			})
		]
	});
}
function ScratchGame({ onDone }) {
	const canvasRef = (0, import_react.useRef)(null);
	const prize = (0, import_react.useRef)(20 + Math.floor(Math.random() * 5) * 25);
	const done = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const paint = () => {
			const accent = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "#c45c26";
			const paper = getComputedStyle(document.documentElement).getPropertyValue("--color-paper").trim() || "#f4efe6";
			ctx.fillStyle = accent;
			ctx.fillRect(0, 0, canvas.width, canvas.height);
			ctx.fillStyle = paper;
			ctx.font = "600 18px Outfit, sans-serif";
			ctx.fillText("Rasca", 24, 78);
		};
		paint();
	}, []);
	function scratch(clientX, clientY) {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx || done.current) return;
		const rect = canvas.getBoundingClientRect();
		const x = (clientX - rect.left) / rect.width * canvas.width;
		const y = (clientY - rect.top) / rect.height * canvas.height;
		ctx.globalCompositeOperation = "destination-out";
		ctx.beginPath();
		ctx.arc(x, y, 18, 0, Math.PI * 2);
		ctx.fill();
		const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
		let clear = 0;
		for (let i = 3; i < data.length; i += 16) if (data[i] === 0) clear += 1;
		if (clear / (data.length / 16) > .42) {
			done.current = true;
			onDone(prize.current);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Debajo hay puntos de cortesía, no dinero."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-36 overflow-hidden rounded-2xl border border-line bg-surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "absolute inset-0 grid place-items-center font-display text-3xl text-paper",
				children: ["+", prize.current]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				width: 320,
				height: 144,
				className: "absolute inset-0 h-full w-full touch-none",
				onPointerDown: (e) => {
					e.currentTarget.setPointerCapture(e.pointerId);
					scratch(e.clientX, e.clientY);
				},
				onPointerMove: (e) => {
					if (e.buttons > 0) scratch(e.clientX, e.clientY);
				}
			})]
		})]
	});
}
function PlayApp() {
	const [save, setSave] = (0, import_react.useState)(EMPTY_SAVE);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [view, setView] = (0, import_react.useState)("home");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const [staffOpen, setStaffOpen] = (0, import_react.useState)(false);
	const [pinDraft, setPinDraft] = (0, import_react.useState)("");
	const [pinError, setPinError] = (0, import_react.useState)("");
	const [staffTab, setStaffTab] = (0, import_react.useState)("guia");
	const [switchOpen, setSwitchOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const loaded = loadSave();
		setSave(loaded);
		setDraft(loaded.activeName);
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready) writeSave(save);
	}, [save, ready]);
	const profile = activeProfile(save);
	const board = (0, import_react.useMemo)(() => ranked(save), [save]);
	const coupons = profile?.coupons ?? [];
	const place = profile ? board.findIndex((row) => row.name === profile.name) + 1 : 0;
	const commit = (0, import_react.useCallback)((next) => setSave(next), []);
	function ensureName() {
		if (profile) return true;
		setNotice("Escribe cómo te llamas en barra. Dos letras bastan.");
		return false;
	}
	function openGame(id) {
		if (!ensureName()) return;
		setNotice("");
		unlockAudio();
		setView(id);
	}
	const bank = (0, import_react.useCallback)((gained) => {
		setSave((current) => playSpin(current, gained));
	}, []);
	function finishSession(points) {
		setSave((current) => bankPoints(current, points));
		if (save.soundOn) tone(620, 140);
		setNotice(points > 0 ? `+${points} puntos de cortesía` : "Sin puntos esta vez");
		setView("home");
	}
	function saveName() {
		const next = upsertName(save, draft);
		if (next.activeName === save.activeName && !activeProfile(next)) {
			setNotice("El nombre necesita al menos 2 letras.");
			return;
		}
		if (next === save && draft.trim().length < 2) {
			setNotice("El nombre necesita al menos 2 letras.");
			return;
		}
		commit(upsertName(save, draft));
		setNotice("");
	}
	function enterStaff() {
		if (!save.staffPin) {
			if (!/^\d{4}$/.test(pinDraft)) {
				setPinError("Elige un PIN de 4 cifras. No viene puesto de fábrica.");
				return;
			}
			commit({
				...save,
				staffPin: pinDraft
			});
			setStaffOpen(true);
			setPinDraft("");
			setPinError("");
			setView("staff");
			return;
		}
		if (pinDraft !== save.staffPin) {
			setPinError("PIN incorrecto.");
			return;
		}
		setStaffOpen(true);
		setPinDraft("");
		setPinError("");
		setView("staff");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen w-full max-w-lg flex-col overflow-x-clip px-4 pb-10 pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-3 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.16em] text-accent uppercase",
					children: "ConfIA360 Play"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl leading-none text-paper",
					children: "El Pan y la Sal"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": save.soundOn ? "Silenciar" : "Activar sonido",
					className: "grid size-11 place-items-center rounded-full border border-line text-paper",
					onClick: () => {
						unlockAudio();
						commit({
							...save,
							soundOn: !save.soundOn
						});
					},
					children: save.soundOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-5" })
				})]
			}),
			view !== "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "mb-4 inline-flex h-11 items-center gap-2 text-sm text-muted",
				onClick: () => {
					setView("home");
					if (view === "staff") setStaffOpen(false);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Volver"]
			}),
			view === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [
					profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex h-12 items-center justify-between rounded-2xl border border-accent bg-surface px-3",
							onClick: () => setSwitchOpen((open) => !open),
							"aria-expanded": switchOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Jugador · ", profile.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-accent",
								children: switchOpen ? "Cerrar" : "Cambiar"
							})]
						}), switchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [save.profiles.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex h-12 items-center justify-between rounded-2xl border border-line px-3 text-left",
								onClick: () => {
									commit({
										...save,
										activeName: row.name
									});
									setDraft(row.name);
									setSwitchOpen(false);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted",
									children: [row.credits, " turnos"]
								})]
							}, row.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "nombre",
									value: draft,
									maxLength: 24,
									onChange: (e) => setDraft(e.target.value),
									placeholder: "Nuevo nombre",
									className: "h-12 min-w-0 flex-1 rounded-2xl border border-line bg-bg px-3 text-paper outline-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-12 rounded-2xl bg-accent px-4 font-semibold text-ink",
									onClick: saveName,
									children: "Añadir"
								})]
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-accent bg-surface p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs tracking-wide text-accent uppercase",
								htmlFor: "nombre",
								children: "¿Quién juega?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "nombre",
									value: draft,
									maxLength: 24,
									onChange: (e) => setDraft(e.target.value),
									placeholder: "Tu nombre",
									className: "h-12 min-w-0 flex-1 rounded-2xl border border-line bg-bg px-3 text-paper outline-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-12 rounded-2xl bg-accent px-4 font-semibold text-ink",
									onClick: saveName,
									children: "Entrar"
								})]
							}),
							notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-accent",
								children: notice
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotGame, {
						sound: save.soundOn,
						locked: !profile,
						name: profile?.name ?? "",
						code: profile?.code ?? "JUG----",
						points: profile?.points ?? 0,
						credits: profile?.credits ?? 0,
						turns: profile?.turns ?? 0,
						rank: place,
						total: board.length,
						prize: place ? projectedPrize(place) : "Entra para optar",
						onSpin: bank,
						onTable: () => setView("tabla")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "grid grid-cols-2 gap-2",
						children: GAMES.filter((game) => game.id !== "slot").map((game) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "min-h-16 rounded-2xl border border-line bg-surface px-3 py-2 text-left",
							onClick: () => openGame(game.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-paper",
								children: game.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted",
								children: game.kicker
							})]
						}, game.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex h-12 items-center justify-center gap-1 rounded-full border border-line text-sm",
								onClick: () => setView("ranking"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-4" }), " Mesa"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex h-12 items-center justify-center gap-1 rounded-full border border-line text-sm",
								onClick: () => setView("coupons"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "size-4" }), " Vales"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex h-12 items-center justify-center gap-1 rounded-full border border-line text-sm",
								onClick: () => setView("about"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), " Gratis"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "h-11 text-sm text-muted",
						onClick: () => {
							setStaffOpen(false);
							setPinError("");
							setView("staff");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-1 inline size-4" }), "Barra y guía"]
					})
				]
			}),
			view === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizGame, {
				sound: save.soundOn,
				onDone: finishSession
			}),
			view === "memory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryGame, { onDone: finishSession }),
			view === "reflex" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReflexGame, { onDone: finishSession }),
			view === "wheel" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WheelGame, { onDone: (points) => finishSession(points) }),
			view === "scratch" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScratchGame, { onDone: finishSession }),
			view === "ranking" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Mesa de este dispositivo"
					}),
					board.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Aún no hay nombres."
					}),
					board.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block",
								children: [
									i + 1,
									". ",
									row.name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-xs text-muted",
								children: projectedPrize(i + 1)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-accent-soft",
							children: row.points.toLocaleString("es-ES")
						})]
					}, row.name))
				]
			}),
			view === "coupons" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Vales de cortesía"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No son dinero. Se enseñan en barra y se marcan una vez."
					}),
					coupons.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Sigue jugando. La primera cortesía llega a 500 puntos."
					}),
					coupons.map((coupon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-card border border-line bg-paper p-4 text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-wide uppercase",
								children: coupon.redeemedAt ? "Canjeado" : "Pendiente"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl",
								children: coupon.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-mono text-sm",
								children: coupon.code
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: coupon.note
							})
						]
					}, coupon.id))
				]
			}),
			view === "tabla" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrizeTable, { house: save.house }),
			view === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-3 text-sm leading-relaxed text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-paper",
						children: "Por qué es gratuita"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Juegas sin tarjeta y sin apostar. Los puntos no son dinero. La barra anota la consumición (burger, copa o cerveza) y carga los turnos en este aparato. Las cortesías de puntos salen de la casa y solo si el local las acepta." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Esta publicación no sustituye el piloto privado del evento: allí el resultado lo decide el servidor, hay cupo, varias tablets y canje entre dispositivos. Eso necesita el backend del local y no puede publicarse aquí como torneo en vivo gratuito." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Lo que sí guardamos se queda en este aparato. Nadie más ve tu nombre." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-1",
						children: MILESTONES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							m.at.toLocaleString("es-ES"),
							" pts · ",
							m.title
						] }, m.id))
					})
				]
			}),
			view === "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Barra"
					}),
					!staffOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: save.staffPin ? "PIN de este dispositivo. No está publicado." : "Primera vez: crea un PIN de 4 cifras. No hay uno por defecto."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "numeric",
							maxLength: 4,
							value: pinDraft,
							onChange: (e) => setPinDraft(e.target.value.replace(/\D/g, "").slice(0, 4)),
							className: "h-12 rounded-2xl border border-line bg-surface px-3 tracking-[0.4em] text-paper",
							"aria-label": "PIN de barra"
						}),
						pinError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-accent-soft",
							children: pinError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-12 rounded-full bg-accent font-semibold text-ink",
							onClick: enterStaff,
							children: save.staffPin ? "Abrir canje" : "Guardar PIN"
						})
					] }),
					staffOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 rounded-full border " + (staffTab === "guia" ? "border-accent text-accent" : "border-line"),
								onClick: () => setStaffTab("guia"),
								children: "Guía / Informe"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 rounded-full border " + (staffTab === "canje" ? "border-accent text-accent" : "border-line"),
								onClick: () => setStaffTab("canje"),
								children: "Canje"
							})]
						}),
						staffTab === "guia" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManagerGuide, {
							save,
							onHouse: (patch) => commit(patchHouse(save, patch)),
							onGrant: (kind) => commit(grantTurn(save, kind))
						}),
						staffTab === "canje" && allCoupons(save).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "No hay vales todavía."
						}),
						staffTab === "canje" && allCoupons(save).map((coupon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-line bg-surface p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: coupon.owner
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xl",
									children: coupon.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-sm",
									children: coupon.code
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: Boolean(coupon.redeemedAt),
									className: "mt-2 h-11 rounded-full border border-line px-4 text-sm disabled:opacity-40",
									onClick: () => commit(redeemCoupon(save, coupon.id)),
									children: coupon.redeemedAt ? "Ya canjeado" : "Marcar canjeado"
								})
							]
						}, coupon.id))
					] })
				]
			})
		]
	});
}
function euro(n) {
	return n.toLocaleString("es-ES", {
		style: "currency",
		currency: "EUR"
	});
}
function PrizeTable({ house }) {
	const bag = catalogCost();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-4 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Tabla y turnos"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "leading-relaxed text-muted",
				children: "1 crédito = 1 turno. Se empieza en 0. La barra anota la consumición; esta copia no cobra con tarjeta."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tariff, {
						name: "Burger",
						price: house.burger,
						turns: house.burgerTurns
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tariff, {
						name: "Copa",
						price: house.copa,
						turns: house.copaTurns
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tariff, {
						name: "Cerveza / refresco",
						price: house.cerveza,
						turns: house.beerTurns
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cortesía" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: "0 € · +1, fuera de caja"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-lg text-paper",
					children: ["Puntuación · base ", 25]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted",
					children: "Línea central. Sin bote y sin puntos si no hay premio."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 grid gap-1 tabular-nums",
					children: SYMBOLS.map((symbol) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-3 border-b border-line py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["3× ", symbol.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-accent",
							children: [formatPts(payout(symbol.multiplier3)), symbol.multiplier2 ? ` · par ${formatPts(payout(symbol.multiplier2))}` : ""]
						})]
					}, symbol.id))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-lg text-paper",
					children: [
						"Bolsa del 12/12 · ",
						bag.quantity,
						" premios · ",
						euro(bag.pvp)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-muted",
					children: [
						"El puesto de la mesa señala el premio. Efectivo ",
						euro(bag.cash),
						" a la cara. Casa ",
						euro(bag.house),
						" de PVP."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 grid gap-1",
					children: EVENT_PRIZES.map((prize) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-baseline justify-between gap-3 border-b border-line py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							prize.quantity,
							"× ",
							prize.title
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 tabular-nums text-accent",
							children: euro(prize.unitCostEur)
						})]
					}, prize.id))
				})
			] })
		]
	});
}
function Tariff({ name, price, turns }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-accent",
			children: [
				euro(price),
				" · +",
				turns,
				" ",
				turns === 1 ? "turno" : "turnos"
			]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayApp, {});
}
//#endregion
export { Home as component };
