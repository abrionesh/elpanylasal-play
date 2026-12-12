import { o as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as Sparkles, c as LockOpen, d as ArrowLeft, l as Gift, n as Volume2, o as ShieldCheck, r as Trophy, s as Lock, t as VolumeX, u as ChevronDown } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CbdqsHMh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SYMBOLS = [
	{
		id: "pan_sal",
		name: "Pan y Sal",
		weight: 16,
		multiplier3: 60,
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
		id: "puesto_2_cena",
		title: "2.º puesto: cena para dos",
		category: "Primero",
		kind: "casa",
		rewardType: "return",
		quantity: 1,
		unitCostEur: 42,
		expiryDays: 30
	},
	{
		id: "puesto_3_loteria",
		title: "3.er puesto: billete de lotería",
		category: "Primero",
		kind: "efectivo",
		rewardType: "immediate",
		quantity: 1,
		unitCostEur: 20,
		expiryDays: 10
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
		blurb: "Gira y fija hasta dos columnas."
	},
	{
		id: "quiz",
		name: "Quiz",
		kicker: "Cinco preguntas",
		blurb: "Gastronomía y la casa."
	},
	{
		id: "memory",
		name: "Memory",
		kicker: "Cuatro parejas",
		blurb: "Encuentra las cartas iguales."
	},
	{
		id: "reflex",
		name: "Reflejos",
		kicker: "Catorce segundos",
		blurb: "Toca lo fresco."
	},
	{
		id: "wheel",
		name: "Ruleta",
		kicker: "Ocho iguales",
		blurb: "Premio y pérdida, uno y uno."
	},
	{
		id: "scratch",
		name: "Rasca",
		kicker: "Un descubierto",
		blurb: "Rasca y mira el resultado."
	}
];
var EXTRA_GAMES = [
	"quiz",
	"memory",
	"reflex",
	"wheel",
	"scratch"
];
/** Misma suerte en todos los juegos. Los pesos suman 100 y son el porcentaje. */
var PRIZE_DRAW = [
	{
		id: "nada",
		label: "Nada",
		points: 0,
		weight: 40,
		symbol: null
	},
	{
		id: "bajo",
		label: "Bajo",
		points: 150,
		weight: 25,
		symbol: "euro"
	},
	{
		id: "medio",
		label: "Medio",
		points: 400,
		weight: 20,
		symbol: "cena"
	},
	{
		id: "alto",
		label: "Alto",
		points: 750,
		weight: 10,
		symbol: "loteria"
	},
	{
		id: "super",
		label: "Super",
		points: 1500,
		weight: 5,
		symbol: "pan_sal"
	}
];
var WHEEL_FACE = [
	{
		id: "super",
		label: "Super",
		points: 1500,
		loseTurn: false
	},
	{
		id: "baja",
		label: "Baja",
		points: -150,
		loseTurn: false
	},
	{
		id: "cana",
		label: "Caña",
		points: 400,
		loseTurn: false
	},
	{
		id: "turno",
		label: "Turno",
		points: 0,
		loseTurn: true
	},
	{
		id: "cafe",
		label: "Café",
		points: 250,
		loseTurn: false
	},
	{
		id: "sal",
		label: "Sal",
		points: -100,
		loseTurn: false
	},
	{
		id: "pan",
		label: "Pan",
		points: 150,
		loseTurn: false
	},
	{
		id: "nada",
		label: "Nada",
		points: 0,
		loseTurn: false
	}
];
var WHEEL_SLICES = PRIZE_DRAW.map((prize) => ({
	label: prize.label,
	points: prize.points
}));
var DEFAULT_WINDOWS = [{
	id: "comida",
	label: "Comida",
	start: "13:00",
	end: "16:30"
}, {
	id: "cena",
	label: "Cena",
	start: "20:00",
	end: "00:00"
}];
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
	hoursOn: false,
	playDate: "2026-12-12",
	windows: DEFAULT_WINDOWS,
	wheelPoints: WHEEL_SLICES.map((slice) => slice.points),
	gamesOn: [...EXTRA_GAMES],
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
	house: DEFAULT_HOUSE,
	closedAt: null,
	awards: []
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
		reachedAt: typeof raw.reachedAt === "number" ? raw.reachedAt : 0,
		lastGain: typeof raw.lastGain === "number" && raw.lastGain > 0 ? Math.floor(raw.lastGain) : 0,
		phone: typeof raw.phone === "string" ? raw.phone.replace(/\D/g, "").slice(-9) : "",
		club: raw.club === true && typeof raw.phone === "string" && raw.phone.replace(/\D/g, "").length >= 9 && raw.revokedAt == null,
		consentAt: typeof raw.consentAt === "number" ? raw.consentAt : null,
		revokedAt: typeof raw.revokedAt === "number" ? raw.revokedAt : null
	};
}
function normalizeWindows(raw) {
	if (!Array.isArray(raw)) return DEFAULT_WINDOWS.map((window) => ({ ...window }));
	const windows = [];
	for (const item of raw) {
		if (!item || typeof item !== "object") continue;
		const window = item;
		if (clockMinutes(window.start) == null || clockMinutes(window.end) == null) continue;
		if (window.start === window.end) continue;
		windows.push({
			id: typeof window.id === "string" && window.id ? window.id : `franja-${windows.length + 1}`,
			label: typeof window.label === "string" && window.label.trim() ? window.label.trim().slice(0, 24) : "Franja",
			start: window.start.slice(0, 5),
			end: window.end.slice(0, 5)
		});
		if (windows.length >= 6) break;
	}
	return windows;
}
function clockMinutes(value) {
	if (typeof value !== "string") return null;
	const match = /^(\d{2}):(\d{2})/.exec(value);
	if (!match) return null;
	const hours = Number(match[1]);
	const minutes = Number(match[2]);
	if (hours > 23 || minutes > 59) return null;
	return hours * 60 + minutes;
}
function localDay(date) {
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}
function formatPlayDate(iso) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
	if (!match) return "";
	return `${match[3]}/${match[2]}/${match[1]}`;
}
function covers(now, window) {
	const start = clockMinutes(window.start);
	const end = clockMinutes(window.end);
	if (start == null || end == null || start === end) return false;
	const current = now.getHours() * 60 + now.getMinutes();
	if (end > start) return current >= start && current < end;
	return current >= start || current < end;
}
function formatSchedule(house) {
	const day = house.playDate ? formatPlayDate(house.playDate) : "Todos los días";
	const bands = house.windows.map((window) => `${window.label} ${window.start}–${window.end}`).join(" · ");
	if (!house.hoursOn) return bands ? `Sin límite · ${day} · ${bands}` : "Sin límite de horario";
	return bands ? `${day} · ${bands}` : `${day} · sin franjas`;
}
function hoursStatus(house, now = /* @__PURE__ */ new Date()) {
	if (!house.hoursOn) return {
		limited: false,
		open: true,
		headline: "Sin límite",
		detail: "Se juega a cualquier hora"
	};
	if (house.playDate && localDay(now) !== house.playDate) return {
		limited: true,
		open: false,
		headline: "Cerrada",
		detail: `Solo el ${formatPlayDate(house.playDate)}`
	};
	const windows = house.windows;
	if (windows.length === 0) return {
		limited: true,
		open: false,
		headline: "Cerrada",
		detail: "No hay franjas"
	};
	const open = windows.find((window) => covers(now, window));
	if (open) return {
		limited: true,
		open: true,
		headline: "Abierta",
		detail: `${open.label} · ${open.start}–${open.end}`
	};
	const current = now.getHours() * 60 + now.getMinutes();
	const next = windows.map((window) => ({
		window,
		start: clockMinutes(window.start) ?? -1
	})).filter((item) => item.start > current).sort((a, b) => a.start - b.start)[0];
	if (next) return {
		limited: true,
		open: false,
		headline: "Cerrada",
		detail: `Abre a las ${next.window.start} · ${next.window.label}`
	};
	return {
		limited: true,
		open: false,
		headline: "Cerrada",
		detail: "Hoy ya no abre"
	};
}
function normalizeWheel(raw) {
	const fallback = WHEEL_SLICES.map((slice) => slice.points);
	if (!Array.isArray(raw) || raw.length !== fallback.length) return fallback;
	return raw.map((value, index) => {
		const points = typeof value === "number" && Number.isFinite(value) ? Math.floor(value) : fallback[index];
		return Math.max(0, Math.min(9999, points));
	});
}
function normalizeGames(raw) {
	if (!Array.isArray(raw)) return [...EXTRA_GAMES];
	return EXTRA_GAMES.filter((id) => raw.includes(id));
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
		hoursOn: raw?.hoursOn === true,
		playDate: typeof raw?.playDate === "string" && (raw.playDate === "" || /^\d{4}-\d{2}-\d{2}$/.test(raw.playDate)) ? raw.playDate : DEFAULT_HOUSE.playDate,
		windows: normalizeWindows(raw?.windows),
		wheelPoints: normalizeWheel(raw && "wheelPoints" in raw ? raw.wheelPoints : void 0),
		gamesOn: normalizeGames(raw && "gamesOn" in raw ? raw.gamesOn : void 0),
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
function parseSave(raw) {
	try {
		const parsed = JSON.parse(raw);
		if (parsed.version !== 1 || !Array.isArray(parsed.profiles)) return null;
		return {
			version: 1,
			activeName: typeof parsed.activeName === "string" ? parsed.activeName : "",
			profiles: parsed.profiles.filter((p) => p && typeof p.name === "string").map((p) => normalizeProfile(p)),
			staffPin: typeof parsed.staffPin === "string" ? parsed.staffPin : "",
			soundOn: parsed.soundOn !== false,
			house: normalizeHouse(parsed.house),
			closedAt: typeof parsed.closedAt === "number" ? parsed.closedAt : null,
			awards: normalizeAwards(parsed.awards)
		};
	} catch {
		return null;
	}
}
function loadSave() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return EMPTY_SAVE;
		return parseSave(raw) ?? EMPTY_SAVE;
	} catch {
		return EMPTY_SAVE;
	}
}
function writeSave(save) {
	localStorage.setItem(KEY, JSON.stringify(save));
}
var BACKUP_KEY = "confia360_play_backups_v1";
var BACKUP_LIMIT = 16;
var AUTO_WINDOW_MS = 6e5;
function listBackups() {
	try {
		const raw = localStorage.getItem(BACKUP_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		const copies = [];
		for (const item of parsed) {
			if (!item || typeof item !== "object") continue;
			const row = item;
			if (typeof row.at !== "number" || !row.save) continue;
			const save = parseSave(JSON.stringify(row.save));
			if (!save) continue;
			copies.push({
				id: typeof row.id === "string" && row.id ? row.id : `c-${row.at}`,
				at: row.at,
				stamp: typeof row.stamp === "number" ? row.stamp : row.at,
				players: save.profiles.length,
				auto: row.auto === true,
				save
			});
			if (copies.length >= BACKUP_LIMIT) break;
		}
		return copies;
	} catch {
		return [];
	}
}
function saveBackup(save, now = Date.now()) {
	const copy = {
		id: `c-${now}`,
		at: now,
		stamp: now,
		players: save.profiles.length,
		auto: false,
		save
	};
	const next = [copy, ...listBackups().filter((item) => item.id !== copy.id)].slice(0, BACKUP_LIMIT);
	localStorage.setItem(BACKUP_KEY, JSON.stringify(next));
	return next;
}
/** Actualiza la copia automática en curso, o abre otra si han pasado 10 minutos. */
function touchAutoBackup(save, now = Date.now()) {
	const copies = listBackups();
	const recent = copies.find((item) => item.auto && now - item.stamp < AUTO_WINDOW_MS);
	if (recent && JSON.stringify(recent.save) === JSON.stringify(save)) return copies;
	const next = recent ? copies.map((item) => item.id === recent.id ? {
		...item,
		at: now,
		players: save.profiles.length,
		save
	} : item) : [{
		id: `a-${now}`,
		at: now,
		stamp: now,
		players: save.profiles.length,
		auto: true,
		save
	}, ...copies].slice(0, BACKUP_LIMIT);
	localStorage.setItem(BACKUP_KEY, JSON.stringify(next));
	return next;
}
function deleteBackup(id) {
	const next = listBackups().filter((item) => item.id !== id);
	localStorage.setItem(BACKUP_KEY, JSON.stringify(next));
	return next;
}
function activeProfile(save) {
	return save.profiles.find((p) => p.name === save.activeName) ?? null;
}
/** 9 cifras españolas, con o sin +34. */
function normalizePhone(input) {
	const digits = input.replace(/\D/g, "");
	const local = digits.startsWith("34") && digits.length === 11 ? digits.slice(2) : digits;
	return /^[6789]\d{8}$/.test(local) ? local : null;
}
function mayPlay(profile) {
	return Boolean(profile && profile.club && profile.phone && profile.revokedAt == null);
}
function registerPlayer(save, name, phone, consentPlay, consentClub, now = Date.now()) {
	if (save.closedAt) return {
		save,
		error: "El reparto ya está cerrado."
	};
	const clean = name.trim().slice(0, 24);
	if (clean.length < 2) return {
		save,
		error: "El nombre necesita al menos 2 letras."
	};
	const tel = normalizePhone(phone);
	if (!tel) return {
		save,
		error: "El teléfono debe tener 9 cifras. Vale con +34."
	};
	if (!consentPlay || !consentClub) return {
		save,
		error: "Para jugar hay que aceptar los datos y entrar en el club. Si no aceptas, no pasa nada: no juegas."
	};
	const taken = save.profiles.find((p) => p.phone === tel && p.club && p.name.toLowerCase() !== clean.toLowerCase());
	if (taken) return {
		save,
		error: `Ese teléfono ya está en el club a nombre de ${taken.name}.`
	};
	const found = save.profiles.find((p) => p.name.toLowerCase() === clean.toLowerCase());
	const nextProfile = {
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
		revokedAt: null
	};
	const profiles = found ? save.profiles.map((p) => p.name === found.name ? nextProfile : p) : [...save.profiles, nextProfile];
	return {
		save: {
			...save,
			activeName: nextProfile.name,
			profiles
		},
		error: null
	};
}
/** Saca del club y borra el teléfono. Si aún no hay partida, borra la ficha. */
function revokePlayer(save, name, now = Date.now()) {
	const profile = save.profiles.find((p) => p.name === name);
	if (!profile) return save;
	const drop = profile.points <= 0 && profile.turns === 0 && profile.coupons.length === 0;
	const profiles = drop ? save.profiles.filter((p) => p.name !== name) : save.profiles.map((p) => p.name === name ? {
		...p,
		phone: "",
		club: false,
		revokedAt: now
	} : p);
	const activeName = drop && save.activeName === name ? "" : save.activeName;
	return {
		...save,
		activeName,
		profiles
	};
}
function clubMembers(save) {
	return save.profiles.filter((p) => p.club && p.phone && p.revokedAt == null);
}
function clubExport(save) {
	return [
		"Club El Pan y la Sal",
		"Nombre;Teléfono;Alta",
		...clubMembers(save).map((p) => {
			const when = p.consentAt ? new Date(p.consentAt).toLocaleString("es-ES") : "";
			return `${p.name};${p.phone};${when}`;
		})
	].join("\n");
}
function drawPrize() {
	const total = PRIZE_DRAW.reduce((sum, prize) => sum + prize.weight, 0);
	let roll = Math.random() * total;
	for (const prize of PRIZE_DRAW) {
		roll -= prize.weight;
		if (roll <= 0) return prize;
	}
	return PRIZE_DRAW[0];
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
	if (save.closedAt) return save;
	const profile = activeProfile(save);
	if (!profile || profile.credits < 1 || !mayPlay(profile)) return save;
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
function settleWheel(save, points, loseTurn) {
	if (save.closedAt) return save;
	const profile = activeProfile(save);
	if (!profile) return save;
	const scored = points > 0 ? bankPoints(save, points) : save;
	const current = activeProfile(scored) ?? profile;
	const nextPoints = points < 0 ? Math.max(0, current.points + points) : current.points;
	const nextCredits = loseTurn ? Math.max(0, current.credits - 1) : current.credits;
	return {
		...scored,
		profiles: scored.profiles.map((row) => row.name === current.name ? {
			...row,
			points: nextPoints,
			credits: nextCredits,
			lastGain: points
		} : row)
	};
}
/** Quiz, memory, reflejos, ruleta y rasca: 1 turno al entrar. */
function spendTurn(save) {
	if (save.closedAt) return null;
	const profile = activeProfile(save);
	if (!profile || profile.credits < 1 || !mayPlay(profile)) return null;
	return {
		...save,
		profiles: save.profiles.map((p) => p.name === profile.name ? {
			...p,
			credits: p.credits - 1,
			turns: p.turns + 1
		} : p)
	};
}
function grantTurn(save, kind, targetName) {
	const name = targetName || save.activeName;
	const profile = save.profiles.find((p) => p.name === name);
	if (!profile) return save;
	const house = { ...save.house };
	const add = kind === "burger" ? house.burgerTurns : kind === "copa" ? house.copaTurns : kind === "cerveza" ? house.beerTurns : 1;
	if (kind === "burger") house.soldBurger += 1;
	if (kind === "copa") house.soldCopa += 1;
	if (kind === "cerveza") house.soldBeer += 1;
	return {
		...save,
		activeName: profile.name,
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
/** Borra la partida de este aparato. Conserva PIN, sonido y tarifas. */
function resetDemo(save) {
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
			costExternal: 0
		}
	};
}
function projectedPrize(rank) {
	if (rank < 1) return "Sin puesto";
	return prizeSlots()[rank - 1] ?? "Fuera de la bolsa";
}
function closeRanking(save, now = Date.now()) {
	const awards = ranked(save).map((profile, index) => ({
		name: profile.name,
		points: profile.points,
		prize: projectedPrize(index + 1)
	}));
	return {
		...save,
		closedAt: now,
		awards
	};
}
function reopenRanking(save) {
	return {
		...save,
		closedAt: null,
		awards: []
	};
}
function normalizeAwards(raw) {
	if (!Array.isArray(raw)) return [];
	const awards = [];
	for (const item of raw) {
		if (!item || typeof item !== "object") continue;
		const award = item;
		if (typeof award.name !== "string" || !award.name) continue;
		awards.push({
			name: award.name,
			points: typeof award.points === "number" ? award.points : 0,
			prize: typeof award.prize === "string" && award.prize ? award.prize : "Fuera de la bolsa"
		});
	}
	return awards;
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
	if (save.closedAt) return save;
	const profile = activeProfile(save);
	if (!profile || gained <= 0) return save;
	const added = Math.floor(gained);
	const points = profile.points + added;
	const reachedAt = now;
	const fresh = MILESTONES.filter((m) => points >= m.at && !profile.claimed.includes(m.id));
	const coupons = [...fresh.map((m) => couponFrom(m, profile.name, now)), ...profile.coupons];
	const claimed = [...profile.claimed, ...fresh.map((m) => m.id)];
	const next = {
		...profile,
		points,
		claimed,
		coupons,
		reachedAt,
		lastGain: added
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
		`Generado ${now.toLocaleString("es-ES")} · ${formatSchedule(house)} · ${hoursStatus(house, now).headline}`,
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
		`1 crédito = 1 turno. Rodillos gasta 1 por tirada. Quiz, memory, reflejos, ruleta y rasca gastan 1 al entrar, y solo si la barra los tiene permitidos. Se empieza en 0. Esta copia no cobra con tarjeta: la barra anota la consumición.`,
		`Juegos al final: ${EXTRA_GAMES.filter((id) => house.gamesOn.includes(id)).map((id) => GAMES.find((game) => game.id === id)?.name).filter(Boolean).join(", ") || "ninguno"}.`,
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
		`Tabla fija, sin bote creciente. Base igualada: 25 puntos. Paga la línea central. Sin combinación no hay puntos. Los puntos se acumulan, también por encima del premio de 3× Pan y Sal.`,
		...SYMBOLS.map((s) => {
			const pair = s.multiplier2 ? ` · par ${formatPts(payout(s.multiplier2))} pts (×${s.multiplier2})` : "";
			return `- 3× ${s.name}: ${formatPts(payout(s.multiplier3))} pts (×${s.multiplier3})${pair}`;
		}),
		`Cortesías por puntos, aparte de la bolsa del evento:`,
		...MILESTONES.map((m) => `- ${m.at} pts · ${m.title}. ${m.note}`),
		`Misma tabla en rodillos, quiz, memory, reflejos y rasca:`,
		...PRIZE_DRAW.map((prize) => `- ${prize.label}: ${prize.weight}% · ${prize.points > 0 ? `${formatPts(prize.points)} pts` : "nada"}`),
		`Ruleta, ocho porciones iguales:`,
		...WHEEL_FACE.map((slice) => `- ${slice.label}: ${slice.loseTurn ? "−1 turno" : slice.points > 0 ? `+${formatPts(slice.points)}` : slice.points < 0 ? String(slice.points) : "nada"}`),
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
		`- Al cerrar: el reparto sigue el orden de puntos (quien llegó antes desempata) y queda congelado.`,
		``,
		`## Mesa de este dispositivo`,
		``,
		...save.closedAt ? [`Reparto cerrado.`, ...save.awards.map((award, i) => `${i + 1}. ${award.name} · ${award.points} pts · ${award.prize}`)] : mesa.length ? mesa.map((p, i) => `${i + 1}. ${p.name} · ${p.points} pts · ${projectedPrize(i + 1)} · ${p.credits} turnos · ${p.turns} tiradas`) : [`Sin jugadores.`],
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
function ManagerGuide({ save, onHouse, onGrant, onClose, onReopen }) {
	const [chapter, setChapter] = (0, import_react.useState)("01");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [closeAsk, setCloseAsk] = (0, import_react.useState)(false);
	const house = save.house;
	const money = (0, import_react.useMemo)(() => ledger(house, save.profiles.length), [house, save.profiles.length]);
	const gate = (0, import_react.useMemo)(() => hoursStatus(house), [house]);
	const active = save.profiles.find((p) => p.name === save.activeName);
	function setWindow(id, patch) {
		onHouse({ windows: house.windows.map((window) => window.id === id ? {
			...window,
			...patch
		} : window) });
	}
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Rodillos: 1 turno por tirada. Quiz, memory, reflejos, ruleta y rasca: 1 turno al entrar. Si sales antes de acabar, no se devuelve." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fijar: hasta 2 columnas, y se ve en oro. Tras tres iguales, Fijar se bloquea hasta la tirada siguiente." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Baja del Club: ",
						house.whatsapp || "WhatsApp sin configurar",
						" · ",
						house.email || "correo sin configurar",
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Horario: ",
						gate.headline,
						". ",
						gate.detail,
						".",
						house.hoursOn ? " Fuera de franja no hay tirada. La barra sigue cargando turnos." : " El límite está apagado."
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
						children: "La cortesía no suma caja. Burger, copa y cerveza sí, al precio de la tarifa. Los juegos del final se permiten en la pestaña Permisos."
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
						", sin bote. Paga la línea central. Nada el 40%. Super el 5%: 3× Pan y Sal, ",
						formatPts(1500),
						" puntos."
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "En la frontera de un premio, queda delante quien llegó antes." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg",
								children: "Tabla del resto de juegos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid gap-1 tabular-nums",
								children: PRIZE_DRAW.map((prize) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									prize.label,
									" · ",
									prize.weight,
									"% · ",
									prize.points > 0 ? `${formatPts(prize.points)} pts` : "nada"
								] }, prize.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg",
								children: "Ruleta"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: "Ocho porciones iguales, alternando premio y pérdida."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid gap-1 tabular-nums",
								children: WHEEL_FACE.map((slice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									slice.label,
									" · ",
									slice.loseTurn ? "−1 turno" : slice.points > 0 ? `+${formatPts(slice.points)}` : slice.points < 0 ? `${slice.points}` : "nada"
								] }, slice.id))
							})
						]
					})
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Antes: PIN, precios, aforo, franjas de juego, WhatsApp y correo de baja, premios." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "En servicio: validar el turno delante del cliente. No apuntar una cortesía como venta." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Al cerrar: el reparto queda fijado por puntos. Quien llegó antes desempata." }),
					save.closedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 border border-line bg-console-2 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Reparto cerrado. Ya no se juega hasta reabrir." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "grid gap-1",
								children: [save.awards.map((award, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									index + 1,
									". ",
									award.name,
									" · ",
									formatPts(award.points),
									" · ",
									award.prize
								] }, award.name)), save.awards.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No había jugadores." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 border border-line text-sm",
								onClick: onReopen,
								children: "Reabrir la mesa"
							})
						]
					}) : closeAsk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 border border-line bg-console-2 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Se reparte la bolsa según los puntos de ahora. Después no entran más puntos hasta reabrir." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 border border-line text-sm",
								onClick: () => setCloseAsk(false),
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 bg-accent font-semibold text-ink",
								onClick: () => {
									setCloseAsk(false);
									onClose();
								},
								children: "Repartir"
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 border border-accent text-sm text-accent",
						onClick: () => setCloseAsk(true),
						children: "Cerrar y repartir"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 border border-line bg-console-2 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Horario de juego" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 rounded-full border px-3 text-sm " + (house.hoursOn ? "border-accent text-accent" : "border-line text-muted"),
									onClick: () => onHouse({ hoursOn: !house.hoursOn }),
									children: house.hoursOn ? "Franjas activas" : "Sin límite"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted",
								children: [
									gate.headline,
									". ",
									gate.detail,
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-1 text-muted",
								children: ["Día", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									className: "h-11 border border-line bg-console px-2 text-paper",
									value: house.playDate,
									onChange: (e) => onHouse({ playDate: e.target.value })
								})]
							}),
							house.playDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "h-11 text-left text-sm text-muted",
								onClick: () => onHouse({ playDate: "" }),
								children: [
									"Quitar el día (",
									formatPlayDate(house.playDate),
									") y valer todos los días"
								]
							}),
							house.windows.map((window) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 border border-line p-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "h-11 min-w-0 flex-1 border border-line bg-console px-2 text-paper",
										value: window.label,
										maxLength: 24,
										"aria-label": "Nombre de la franja",
										onChange: (e) => setWindow(window.id, { label: e.target.value })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "h-11 shrink-0 border border-line px-3 text-sm",
										onClick: () => onHouse({ windows: house.windows.filter((item) => item.id !== window.id) }),
										children: "Quitar"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "grid gap-1 text-xs text-muted",
										children: ["Desde", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "time",
											className: "h-11 border border-line bg-console px-2 text-base text-paper",
											value: window.start,
											onChange: (e) => setWindow(window.id, { start: e.target.value.slice(0, 5) })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "grid gap-1 text-xs text-muted",
										children: ["Hasta", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "time",
											className: "h-11 border border-line bg-console px-2 text-base text-paper",
											value: window.end,
											onChange: (e) => setWindow(window.id, { end: e.target.value.slice(0, 5) })
										})]
									})]
								})]
							}, window.id)),
							house.windows.length < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 border border-line text-sm",
								onClick: () => onHouse({ windows: [...house.windows, {
									id: `franja-${Date.now()}`,
									label: "Franja",
									start: "18:00",
									end: "20:00"
								}] }),
								children: "Añadir franja"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: "Si «hasta» es anterior a «desde», la franja cruza la medianoche. El cierre no entra en el minuto final."
							})
						]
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
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function cleanPiece(value, max) {
	if (typeof value !== "string" || value.length < 8 || value.length > max) return null;
	if (!/^[A-Za-z0-9+/=]+$/.test(value)) return null;
	return value;
}
var putCloudBackup = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input.id !== "string" || !/^n-\d{10,16}$/.test(input.id)) throw new Error("Copia no válida.");
	const iv = cleanPiece(input.iv, 80);
	const salt = cleanPiece(input.salt, 80);
	const payload = cleanPiece(input.payload, 5e5);
	if (!iv || !salt || !payload) throw new Error("Copia no válida.");
	return {
		id: input.id,
		iv,
		salt,
		payload
	};
}).handler(createSsrRpc("4db19663e5a61eeac391029b2c075208f474b96e0edf2bd2beaaae9e9ebc12e8"));
var listCloudBackups = createServerFn({ method: "GET" }).handler(createSsrRpc("57a3d7f1ea0733ea698cedc1390821680650d3a7b1415f3a7716c0be4275a39f"));
var getCloudBackup = createServerFn({ method: "GET" }).validator((id) => {
	if (typeof id !== "string" || !/^n-\d{10,16}$/.test(id)) throw new Error("Copia no válida.");
	return id;
}).handler(createSsrRpc("8c3f0765e121556f2d6f3b3f12f610aaa2e885cd559e7b3d7a320167ea60c8b1"));
function bytesToB64(bytes) {
	let bin = "";
	for (const byte of bytes) bin += String.fromCharCode(byte);
	return btoa(bin);
}
function b64ToBytes(value) {
	const bin = atob(value);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
	return bytes;
}
async function derive(passphrase, salt) {
	const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
	return crypto.subtle.deriveKey({
		name: "PBKDF2",
		salt,
		iterations: 12e4,
		hash: "SHA-256"
	}, base, {
		name: "AES-GCM",
		length: 256
	}, false, ["encrypt", "decrypt"]);
}
/** La nube solo recibe esto. El nombre y el teléfono no salen de la tablet en claro. */
async function sealBackup(json, passphrase) {
	const salt = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	const iv = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12));
	const key = await derive(passphrase, salt);
	const cipher = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv
	}, key, new TextEncoder().encode(json));
	return {
		iv: bytesToB64(iv),
		salt: bytesToB64(salt),
		payload: bytesToB64(new Uint8Array(cipher))
	};
}
async function openBackup(sealed, passphrase) {
	try {
		const salt = b64ToBytes(sealed.salt);
		const iv = b64ToBytes(sealed.iv);
		const key = await derive(passphrase, salt);
		const clear = await crypto.subtle.decrypt({
			name: "AES-GCM",
			iv
		}, key, b64ToBytes(sealed.payload));
		return new TextDecoder().decode(clear);
	} catch {
		return null;
	}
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
function SlotGame({ sound, locked, closed, eventLabel, name, code, points, credits, turns, rank, total, prize, onSpin, onTable, onBuy, blockedLabel }) {
	const [cols, setCols] = (0, import_react.useState)(START);
	const [held, setHeld] = (0, import_react.useState)([
		false,
		false,
		false
	]);
	const [spinning, setSpinning] = (0, import_react.useState)(false);
	const [holdLocked, setHoldLocked] = (0, import_react.useState)(false);
	const [burst, setBurst] = (0, import_react.useState)("");
	const [payOpen, setPayOpen] = (0, import_react.useState)(false);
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
		if (busy.current || locked || closed || noTurns) return;
		busy.current = true;
		setSpinning(true);
		setHoldLocked(false);
		setBurst("");
		const prize = drawPrize();
		const nada = [
			"cana",
			"tapa",
			"loteria"
		];
		const target = [
			0,
			1,
			2
		].map((index) => prize.symbol ?? nada[index]);
		const keep = [
			0,
			1,
			2
		].map((index) => held[index] && cols[index][1] === target[index]);
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const started = performance.now();
		const duration = reduce ? 80 : 900;
		const final = [
			0,
			1,
			2
		].map((index) => keep[index] ? cols[index] : [
			pickSymbol(),
			target[index],
			pickSymbol()
		]);
		let raf = 0;
		const frame = (now) => {
			if (now - started < duration) {
				setCols((current) => current.map((col, index) => keep[index] ? col : [
					pickSymbol(),
					pickSymbol(),
					pickSymbol()
				]));
				raf = requestAnimationFrame(frame);
				return;
			}
			cancelAnimationFrame(raf);
			const scored = scoreLine([
				final[0][1],
				final[1][1],
				final[2][1]
			]);
			const win = prize.points > 0;
			setCols(final);
			setSpinning(false);
			setLabel(win ? `${scored.label} · +${formatPts(prize.points)}` : "Sin premio en la línea");
			if (prize.id === "super") {
				setHeld([
					false,
					false,
					false
				]);
				setHoldLocked(true);
				setBurst(`${scored.label} · ${formatPts(prize.points)} pts`);
				if (sound) fanfare();
			} else if (win) {
				setHeld([
					false,
					false,
					false
				]);
				setHoldLocked(true);
				if (sound) tone(520, 140);
			} else if (sound) tone(280, 120);
			onSpin(prize.points);
			busy.current = false;
		};
		raf = requestAnimationFrame(frame);
	}
	const initials = (name || "Aa").slice(0, 2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameHelp, { id: "slot" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted",
					children: eventLabel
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "flex w-full items-center gap-3 rounded-2xl border border-accent/50 bg-surface px-3 py-2 text-left",
				"aria-expanded": payOpen,
				onClick: () => setPayOpen((open) => !open),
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
							children: "3× El Pan y la Sal · toca y mira el resto"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-2xl font-semibold text-accent",
							children: formatPts(payout(SYMBOL_MAP.pan_sal.multiplier3))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-accent",
							children: payOpen ? "cerrar" : "puntos"
						})]
					})
				]
			}),
			payOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "grid gap-1 rounded-2xl border border-line bg-surface px-3 py-2 text-sm",
				children: [PRIZE_DRAW.map((prize) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 border-b border-line py-2 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: prize.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums text-accent",
						children: prize.points > 0 ? formatPts(prize.points) : "nada"
					})]
				}, prize.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "pt-1 text-xs text-muted",
					children: "Los puntos se acumulan. El super es 3× Pan y Sal."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "flex w-full items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2 text-left",
				onClick: onTable,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-paper",
						children: eventLabel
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
				disabled: spinning || locked || closed || noTurns,
				children: closed ? blockedLabel || "Fuera de horario" : locked ? "Entra en el club" : noTurns ? "Sin turnos · compra abajo" : "Tirar · 1 turno"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-12 rounded-full border border-accent font-semibold text-accent",
				onClick: onBuy,
				children: "Comprar turnos"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs text-muted",
				children: "Sin apuesta. El turno lo valida la barra. Los puntos no son dinero."
			})
		]
	});
}
function QuizGame({ sound, onDone, onExit }) {
	const [questions] = (0, import_react.useState)(() => pickQuiz(5));
	const [index, setIndex] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [finished, setFinished] = (0, import_react.useState)(false);
	const [score, setScore] = (0, import_react.useState)(0);
	const scoreRef = (0, import_react.useRef)(0);
	const askedAt = (0, import_react.useRef)(typeof performance === "undefined" ? 0 : performance.now());
	const question = questions[index];
	function choose(option) {
		if (picked != null || !question || finished) return;
		const seconds = (performance.now() - askedAt.current) / 1e3;
		const right = option === question.answer;
		const gain = right ? Math.max(50, 150 - Math.floor(seconds * 10)) : 0;
		scoreRef.current += gain;
		setScore(scoreRef.current);
		setPicked(option);
		if (sound) tone(right ? 640 : 220, 120);
		window.setTimeout(() => {
			if (index + 1 >= questions.length) {
				setFinished(true);
				onDone(drawPrize().points);
				return;
			}
			setIndex(index + 1);
			setPicked(null);
			askedAt.current = performance.now();
		}, 650);
	}
	if (!question) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-paper",
		children: [
			"Quiz cerrado · ",
			score,
			" puntos"
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameHelp, { id: "quiz" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Pregunta ",
					index + 1,
					" de ",
					questions.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl text-paper",
				children: question.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2",
				children: question.options.map((option, optionIndex) => {
					const revealed = picked != null;
					const correct = optionIndex === question.answer;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: revealed,
						className: "min-h-12 rounded-2xl border px-3 text-left " + (revealed && correct ? "border-accent bg-accent text-ink" : revealed && picked === optionIndex ? "border-line opacity-50" : "border-line bg-surface text-paper"),
						onClick: () => choose(optionIndex),
						children: option
					}, option);
				})
			}),
			finished && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveButton, { onExit })
		]
	});
}
function MemoryGame({ onDone, onExit }) {
	const deck = (0, import_react.useRef)(shuffle([...SYMBOLS.slice(0, 4), ...SYMBOLS.slice(0, 4)].map((symbol) => symbol.id)));
	const [open, setOpen] = (0, import_react.useState)([]);
	const [matched, setMatched] = (0, import_react.useState)([]);
	const [ended, setEnded] = (0, import_react.useState)(false);
	const lock = (0, import_react.useRef)(false);
	const finished = (0, import_react.useRef)(false);
	function flip(index) {
		if (lock.current || finished.current || open.includes(index) || matched.includes(deck.current[index])) return;
		const next = [...open, index];
		setOpen(next);
		if (next.length < 2) return;
		const [a, b] = next;
		if (deck.current[a] === deck.current[b]) {
			const id = deck.current[a];
			const found = [...matched, id];
			setMatched(found);
			setOpen([]);
			if (found.length === 4 && !finished.current) {
				finished.current = true;
				setEnded(true);
				onDone(drawPrize().points);
			}
			return;
		}
		lock.current = true;
		window.setTimeout(() => {
			setOpen([]);
			lock.current = false;
		}, 700);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameHelp, { id: "memory" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Encuentra las cuatro parejas"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2",
				children: deck.current.map((id, index) => {
					const shown = open.includes(index) || matched.includes(id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "aspect-square",
						onClick: () => flip(index),
						"aria-label": shown ? SYMBOL_MAP[id].name : "Carta boca abajo",
						children: shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SymbolFace, { id }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-full place-items-center rounded-2xl border border-line bg-surface text-accent",
							children: "?"
						})
					}, index);
				})
			}),
			ended && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveButton, { onExit })
		]
	});
}
function ReflexGame({ onDone, onExit }) {
	const [left, setLeft] = (0, import_react.useState)(14);
	const [fresh, setFresh] = (0, import_react.useState)(true);
	const [score, setScore] = (0, import_react.useState)(0);
	const [round, setRound] = (0, import_react.useState)(0);
	const [ended, setEnded] = (0, import_react.useState)(false);
	const scoreRef = (0, import_react.useRef)(0);
	const claimed = (0, import_react.useRef)(-1);
	const finish = (0, import_react.useRef)(onDone);
	finish.current = onDone;
	(0, import_react.useEffect)(() => {
		const end = window.setTimeout(() => {
			setEnded(true);
			finish.current(drawPrize().points);
		}, 14e3);
		const clock = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1e3);
		const swap = window.setInterval(() => {
			setFresh(Math.random() > .35);
			setRound((value) => value + 1);
		}, 900);
		return () => {
			window.clearTimeout(end);
			window.clearInterval(clock);
			window.clearInterval(swap);
		};
	}, []);
	function tap() {
		if (ended || claimed.current === round) return;
		claimed.current = round;
		const gain = fresh ? 40 : -25;
		scoreRef.current = Math.max(0, scoreRef.current + gain);
		setScore(scoreRef.current);
		if (fresh) tone(700, 60);
		else tone(180, 100);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameHelp, { id: "reflex" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [left, " s · toca lo fresco"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-40 rounded-3xl text-2xl font-semibold " + (fresh ? "bg-accent text-ink" : "bg-surface text-paper"),
				onClick: tap,
				children: fresh ? "Fresco" : "Quemado"
			}),
			ended && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveButton, { onExit })
		]
	});
}
function WheelGame({ onDone, onExit, sound }) {
	const slices = WHEEL_FACE;
	const n = slices.length;
	const sliceAngle = 360 / n;
	const [deg, setDeg] = (0, import_react.useState)(0);
	const [spinning, setSpinning] = (0, import_react.useState)(false);
	const [landed, setLanded] = (0, import_react.useState)(null);
	const timers = (0, import_react.useRef)([]);
	const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	(0, import_react.useEffect)(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);
	function later(ms, run) {
		timers.current.push(window.setTimeout(run, ms));
	}
	function spin() {
		if (spinning || landed != null) return;
		setSpinning(true);
		const index = Math.floor(Math.random() * n);
		setDeg(360 * (reduceMotion ? 0 : 5) - (index + .5) * sliceAngle);
		if (sound && !reduceMotion) {
			let elapsed = 0;
			let gap = 70;
			const tick = () => {
				if (elapsed >= 2900) return;
				tone(elapsed < 1600 ? 880 : 620, 28, .03);
				elapsed += gap;
				gap = Math.min(280, gap * 1.16);
				later(gap, tick);
			};
			later(40, tick);
		}
		later(reduceMotion ? 40 : 3200, () => {
			const slice = slices[index];
			setLanded(index);
			setSpinning(false);
			if (sound) {
				if (slice.id === "super") fanfare();
				else if (slice.points > 0) tone(520, 140);
				else tone(150, 260, .05);
			}
			onDone(slice.points, slice.label, slice.loseTurn);
		});
	}
	const result = landed == null ? null : slices[landed];
	const resultText = !result ? "Ocho porciones iguales. Premio y pérdida, uno y uno." : result.loseTurn ? "−1 turno" : result.points > 0 ? `${result.label} · +${formatPts(result.points)}` : result.points < 0 ? `${result.points} puntos` : "Nada";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid w-full justify-items-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameHelp, { id: "wheel" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-sm text-muted",
				role: "status",
				children: spinning ? "La flecha marca la casilla." : resultText
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-square w-[min(18rem,78vw)] md:w-80 " + (result ? result.points > 0 ? "wheel-win" : "wheel-miss" : ""),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-0 left-1/2 z-10 -translate-x-1/2",
					"aria-hidden": true,
					style: {
						width: 0,
						height: 0,
						borderLeft: "12px solid transparent",
						borderRight: "12px solid transparent",
						borderTop: "20px solid var(--color-accent)"
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 280 280",
					className: "size-full",
					"aria-hidden": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
						style: {
							transform: `rotate(${deg}deg)`,
							transformOrigin: "140px 140px",
							transition: reduceMotion ? "none" : "transform 3.2s cubic-bezier(0.12, 0.7, 0.08, 1)"
						},
						children: slices.map((slice, index) => {
							const start = index * sliceAngle;
							const mid = -Math.PI / 2 + (start + sliceAngle / 2) * Math.PI / 180;
							const lx = 140 + Math.cos(mid) * 78;
							const ly = 140 + Math.sin(mid) * 78;
							const win = slice.points > 0;
							const hit = landed === index;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: wheelSlice(start, sliceAngle, 126, 140, 140),
								fill: wheelFill(index, slice.id === "super"),
								stroke: hit ? "#fff6d8" : "#1a1612",
								strokeWidth: hit ? 4 : 2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
								x: lx,
								y: ly,
								textAnchor: "middle",
								fill: win ? "#1a1612" : "#f4efe6",
								fontSize: "13",
								fontWeight: "700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tspan", {
									x: lx,
									dy: "-6",
									children: slice.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tspan", {
									x: lx,
									dy: "15",
									children: slice.loseTurn ? "−1" : slice.points > 0 ? `+${formatPts(slice.points)}` : slice.points < 0 ? `${slice.points}` : "0"
								})]
							})] }, slice.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "140",
						cy: "140",
						r: "28",
						fill: "#1a1612",
						stroke: "#f0c14b",
						strokeWidth: "4"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid w-full grid-cols-2 gap-2 text-sm",
				children: slices.map((slice, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex h-11 items-center justify-between rounded-2xl border px-3 " + (landed === index ? "border-accent bg-surface text-accent" : "border-line text-paper"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: slice.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: slice.loseTurn ? "−1 turno" : slice.points > 0 ? `+${formatPts(slice.points)}` : slice.points < 0 ? `${slice.points}` : "nada"
					})]
				}, slice.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-12 rounded-full bg-accent px-6 font-semibold text-ink disabled:opacity-40",
				onClick: landed != null ? onExit : spin,
				disabled: spinning,
				children: spinning ? "Girando…" : landed != null ? "Salir" : "Girar"
			})
		]
	});
}
function wheelSlice(startDeg, sweepDeg, radius, cx, cy) {
	const start = (-90 + startDeg) * Math.PI / 180;
	const end = (-90 + startDeg + sweepDeg) * Math.PI / 180;
	const x1 = cx + radius * Math.cos(start);
	const y1 = cy + radius * Math.sin(start);
	const x2 = cx + radius * Math.cos(end);
	const y2 = cy + radius * Math.sin(end);
	return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${sweepDeg > 180 ? 1 : 0} 1 ${x2} ${y2} Z`;
}
function wheelFill(index, superSlice) {
	if (superSlice) return "#f0c14b";
	return index % 2 === 0 ? "#f4efe6" : "#3a2a24";
}
var HELP = {
	slot: {
		steps: "Toca Girar. Solo cuenta la línea del centro. Antes de girar puedes fijar hasta dos columnas para que no se muevan. Después de tres iguales, fijar se bloquea.",
		rules: "Cada tirada gasta 1 turno. Paga la línea del centro. Tres Pan y Sal son el super, 1.500 puntos. También pueden salir Efectivo, Cena o Lotería. Los puntos se acumulan."
	},
	quiz: {
		steps: "Lee la pregunta y toca una respuesta. Son 5 preguntas.",
		rules: "Entrar gasta 1 turno. Si sales antes de acabar, no se devuelve. Al terminar puedes sumar puntos."
	},
	memory: {
		steps: "Toca una carta y luego otra. Si son la misma, se quedan destapadas. Hay que encontrar las cuatro parejas.",
		rules: "Entrar gasta 1 turno. Si sales antes, no se devuelve. Al encontrar las cuatro parejas puedes sumar puntos."
	},
	reflex: {
		steps: "Durante 14 segundos aparece Fresco o Quemado. Toca solo Fresco. Un toque por cada aparición.",
		rules: "Entrar gasta 1 turno. Si sales antes, no se devuelve. Al acabar el tiempo puedes sumar puntos."
	},
	wheel: {
		steps: "Toca Girar. La flecha de arriba no se mueve. La casilla que queda debajo es el resultado.",
		rules: "Se alternan premio y pérdida. Puedes llevarte el super de 1.500, una caña de 400, un café de 250 o un pan de 150. También puedes no ganar, perder puntos o perder un turno. Los puntos no bajan de 0."
	},
	scratch: {
		steps: "Arrastra el dedo por la tarjeta hasta descubrir lo que hay debajo.",
		rules: "Entrar gasta 1 turno. Debajo hay puntos de cortesía, no dinero."
	}
};
function GameHelp({ id }) {
	const copy = HELP[id];
	const panelId = `ayuda-${id}`;
	const hint = copy.steps.split(". ")[0] ?? copy.steps;
	const [open, setOpen] = (0, import_react.useState)(false);
	const [speaking, setSpeaking] = (0, import_react.useState)(false);
	const [voiceNote, setVoiceNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!open) {
			window.speechSynthesis?.cancel();
			setSpeaking(false);
		}
	}, [open]);
	(0, import_react.useEffect)(() => () => window.speechSynthesis?.cancel(), []);
	function speak() {
		const synth = window.speechSynthesis;
		if (!synth) {
			setVoiceNote("Este aparato no tiene voz. El texto de arriba es la ayuda.");
			return;
		}
		if (speaking) {
			synth.cancel();
			setSpeaking(false);
			return;
		}
		synth.cancel();
		const utter = new SpeechSynthesisUtterance(`Qué hay que hacer. ${copy.steps} Normas. ${copy.rules}`);
		utter.lang = "es-ES";
		utter.rate = .95;
		utter.onend = () => setSpeaking(false);
		utter.onerror = () => setSpeaking(false);
		setSpeaking(true);
		synth.speak(utter);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full overflow-hidden rounded-2xl border bg-surface text-sm " + (open ? "border-accent/70" : "border-line"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "flex min-h-14 w-full items-center gap-3 px-3 text-left",
			"aria-expanded": open,
			"aria-controls": panelId,
			onClick: () => setOpen((value) => !value),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-8 shrink-0 place-items-center rounded-full border border-line text-sm text-accent",
					"aria-hidden": true,
					children: "?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-paper",
						children: "Ayuda"
					}), !open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-xs text-muted",
						children: hint
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: "size-4 shrink-0 text-accent transition-transform " + (open ? "rotate-180" : ""),
					"aria-hidden": true
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: panelId,
			className: "help-panel",
			"data-open": open,
			"aria-hidden": !open,
			inert: !open,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 border-t border-line px-3 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs tracking-[0.14em] text-accent uppercase",
						children: "Qué hay que hacer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block leading-relaxed",
						children: copy.steps
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs tracking-[0.14em] text-accent uppercase",
						children: "Normas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block leading-relaxed text-muted",
						children: copy.rules
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-line text-paper",
						onClick: speak,
						children: speaking ? "Parar voz" : "Oír ayuda"
					}),
					voiceNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: voiceNote
					})
				]
			}) })
		})]
	});
}
function ScratchGame({ onDone, onExit }) {
	const canvasRef = (0, import_react.useRef)(null);
	const prize = (0, import_react.useRef)(drawPrize());
	const done = (0, import_react.useRef)(false);
	const [revealed, setRevealed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const accent = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "#c45c26";
		const paper = getComputedStyle(document.documentElement).getPropertyValue("--color-paper").trim() || "#f4efe6";
		ctx.fillStyle = accent;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = paper;
		ctx.font = "600 18px Outfit, sans-serif";
		ctx.fillText("Rasca", 24, 78);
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
			setRevealed(true);
			onDone(prize.current.points);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameHelp, { id: "scratch" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Debajo hay puntos de cortesía, no dinero."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-36 overflow-hidden rounded-2xl border border-line bg-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "absolute inset-0 grid place-items-center font-display text-3xl text-paper",
					children: prize.current.points > 0 ? `+${formatPts(prize.current.points)}` : "Nada"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					width: 320,
					height: 144,
					className: "absolute inset-0 h-full w-full touch-none",
					onPointerDown: (event) => {
						event.currentTarget.setPointerCapture(event.pointerId);
						scratch(event.clientX, event.clientY);
					},
					onPointerMove: (event) => {
						if (event.buttons > 0) scratch(event.clientX, event.clientY);
					}
				})]
			}),
			revealed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveButton, { onExit })
		]
	});
}
function LeaveButton({ onExit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "h-12 rounded-full bg-accent font-semibold text-ink",
		onClick: onExit,
		children: "Salir"
	});
}
function PlayApp() {
	const [save, setSave] = (0, import_react.useState)(EMPTY_SAVE);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [view, setView] = (0, import_react.useState)("home");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [consentPlay, setConsentPlay] = (0, import_react.useState)(false);
	const [consentClub, setConsentClub] = (0, import_react.useState)(false);
	const [joinOpen, setJoinOpen] = (0, import_react.useState)(false);
	const [revokeAsk, setRevokeAsk] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [staffOpen, setStaffOpen] = (0, import_react.useState)(false);
	const [pinDraft, setPinDraft] = (0, import_react.useState)("");
	const [pinError, setPinError] = (0, import_react.useState)("");
	const [staffTab, setStaffTab] = (0, import_react.useState)("permisos");
	const [switchOpen, setSwitchOpen] = (0, import_react.useState)(false);
	const [resetAsk, setResetAsk] = (0, import_react.useState)(false);
	const [resetNote, setResetNote] = (0, import_react.useState)("");
	const [backups, setBackups] = (0, import_react.useState)([]);
	const [restoreId, setRestoreId] = (0, import_react.useState)(null);
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const [flash, setFlash] = (0, import_react.useState)(null);
	const [installEvent, setInstallEvent] = (0, import_react.useState)(null);
	const flashTimer = (0, import_react.useRef)(0);
	const saveRef = (0, import_react.useRef)(save);
	saveRef.current = save;
	(0, import_react.useEffect)(() => {
		if (!("serviceWorker" in navigator)) return;
		navigator.serviceWorker.register("/sw.js").catch(() => {});
	}, []);
	(0, import_react.useEffect)(() => {
		const onPrompt = (event) => {
			event.preventDefault();
			setInstallEvent(event);
		};
		window.addEventListener("beforeinstallprompt", onPrompt);
		return () => window.removeEventListener("beforeinstallprompt", onPrompt);
	}, []);
	(0, import_react.useEffect)(() => {
		const loaded = loadSave();
		setSave(loaded);
		setDraft(loaded.activeName);
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready) writeSave(save);
	}, [save, ready]);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const next = touchAutoBackup(save);
		setBackups((current) => current.length === next.length && current.every((item, index) => item.id === next[index]?.id && item.at === next[index]?.at && item.players === next[index]?.players) ? current : next);
	}, [ready, save]);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const timer = window.setTimeout(() => {
			pushCloud(save, false);
		}, 1200);
		return () => window.clearTimeout(timer);
	}, [ready, save]);
	(0, import_react.useEffect)(() => {
		const flush = () => {
			touchAutoBackup(saveRef.current);
			pushCloud(saveRef.current, true);
		};
		window.addEventListener("pagehide", flush);
		return () => window.removeEventListener("pagehide", flush);
	}, []);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 3e4);
		return () => window.clearInterval(id);
	}, []);
	const profile = activeProfile(save);
	const board = (0, import_react.useMemo)(() => ranked(save), [save]);
	const standings = (0, import_react.useMemo)(() => save.closedAt ? save.awards.map((award) => ({
		name: award.name,
		points: award.points,
		prize: award.prize
	})) : board.map((row, index) => ({
		name: row.name,
		points: row.points,
		prize: projectedPrize(index + 1)
	})), [
		save.closedAt,
		save.awards,
		board
	]);
	const coupons = profile?.coupons ?? [];
	const place = profile ? standings.findIndex((row) => row.name === profile.name) + 1 : 0;
	const gate = (0, import_react.useMemo)(() => hoursStatus(save.house, now), [save.house, now]);
	const commit = (0, import_react.useCallback)((next) => setSave(next), []);
	function ensureName() {
		if (mayPlay(profile)) return true;
		setJoinOpen(true);
		setNotice("Para jugar hace falta el nombre, el teléfono y aceptar el club.");
		return false;
	}
	function join() {
		const result = registerPlayer(save, draft, phone, consentPlay, consentClub);
		if (result.error) {
			setNotice(result.error);
			return;
		}
		commit(result.save);
		setPhone("");
		setConsentPlay(false);
		setConsentClub(false);
		setJoinOpen(false);
		setRevokeAsk(false);
		setNotice("");
	}
	function revoke(name) {
		commit(revokePlayer(save, name));
		setRevokeAsk(false);
		setJoinOpen(false);
		setConsentPlay(false);
		setConsentClub(false);
		setPhone("");
		setNotice("Revocado. El teléfono se ha borrado y ya no está en el club.");
	}
	function openFicha(name) {
		commit({
			...save,
			activeName: name
		});
		setDraft(name);
		setSwitchOpen(false);
		setNotice("");
		setView("ficha");
	}
	function buy(kind) {
		if (!profile) return;
		const before = profile.credits;
		const next = grantTurn(save, kind, profile.name);
		const after = next.profiles.find((row) => row.name === profile.name)?.credits ?? before;
		commit(next);
		const label = kind === "burger" ? "Burger" : kind === "copa" ? "Copa" : "Cerveza";
		setNotice(`+${after - before} turnos · ${label}`);
	}
	function openGame(id) {
		if (!ensureName()) return;
		if (save.closedAt) {
			setNotice("Reparto cerrado. Los premios ya están por puntuación.");
			return;
		}
		if (!gate.open) {
			setNotice(`${gate.headline}. ${gate.detail}.`);
			return;
		}
		if (id !== "slot" && !save.house.gamesOn.includes(id)) {
			setNotice("Ese juego no está permitido.");
			return;
		}
		const next = spendTurn(save);
		if (!next) {
			setNotice("Sin turnos. Cada juego cuesta 1. Compra una consumición.");
			return;
		}
		commit(next);
		setNotice("");
		unlockAudio();
		setView(id);
	}
	function showPrize(amount, title, kicker) {
		window.clearTimeout(flashTimer.current);
		setFlash({
			amount,
			title,
			kicker,
			key: Date.now()
		});
		if (kicker === "En la bolsa" && save.soundOn) tone(740, 90, .05);
		flashTimer.current = window.setTimeout(() => setFlash(null), 2400);
	}
	function showBag(next, gained) {
		const place = ranked(next).findIndex((row) => row.name === next.activeName) + 1;
		const title = next.closedAt ? next.awards.find((award) => award.name === next.activeName)?.prize ?? "Fuera de la bolsa" : projectedPrize(place);
		const item = EVENT_PRIZES.find((prize) => prize.title === title);
		const kicker = `Puesto ${place || "—"} · +${formatPts(gained)} pts`;
		if (!item) {
			showPrize("0", "Fuera de la bolsa", kicker);
			return;
		}
		showPrize(String(item.quantity), item.title, kicker);
	}
	function finishSession(points) {
		const next = bankPoints(save, points);
		setSave(next);
		if (save.soundOn) tone(620, 140);
		setNotice(points > 0 ? `+${points} puntos de cortesía` : "Sin puntos esta vez");
		if (points > 0) showBag(next, points);
	}
	function finishWheel(points, _label, loseTurn) {
		const profile = activeProfile(save);
		const next = settleWheel(save, points, Boolean(loseTurn));
		setSave(next);
		if (loseTurn) {
			const left = Math.max(0, (profile?.credits ?? 0) - 1);
			setNotice(profile && profile.credits > 0 ? `−1 turno · quedan ${left}` : "−1 turno · no quedaban");
		} else if (points > 0) {
			setNotice(`+${points} puntos de cortesía`);
			showBag(next, points);
		} else if (points < 0) setNotice(`${points} puntos · ahora ${Math.max(0, (profile?.points ?? 0) + points)}`);
		else setNotice("Nada esta vez");
	}
	function wipeDemo() {
		setBackups(saveBackup(save));
		commit(resetDemo(save));
		setDraft("");
		setPhone("");
		setConsentPlay(false);
		setConsentClub(false);
		setJoinOpen(false);
		setRevokeAsk(false);
		setSwitchOpen(false);
		setResetAsk(false);
		setView("home");
		setNotice("");
		setResetNote("Jugadores borrados. Hay que dar de alta otra vez. El PIN y las tarifas siguen.");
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
		className: "mx-auto flex min-h-dvh w-full max-w-6xl flex-col overflow-x-clip px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))] md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-3 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.16em] text-accent uppercase",
					children: "ConfIA360 Play"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl leading-none text-paper",
					children: "El Pan y la Sal"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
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
					}), installEvent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-accent px-3 text-sm text-accent",
						onClick: () => {
							installEvent.prompt();
							setInstallEvent(null);
						},
						children: "Instalar"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: view === "home" ? "w-full" : "mx-auto w-full max-w-lg",
				children: [
					view !== "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "mb-4 inline-flex h-11 items-center gap-2 text-sm text-muted",
						onClick: () => {
							setView("home");
							if (view === "staff") setStaffOpen(false);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Volver"]
					}),
					view !== "home" && notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 text-sm text-accent",
						children: notice
					}),
					view === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 md:grid-cols-[minmax(0,32rem)_minmax(16rem,1fr)] md:items-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3",
							children: [
								mayPlay(profile) && !joinOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "flex h-12 items-center justify-between rounded-2xl border border-accent bg-surface px-3",
										onClick: () => setSwitchOpen((open) => !open),
										"aria-expanded": switchOpen,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Jugador · ", profile?.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-accent",
											children: switchOpen ? "Cerrar" : "Cambiar"
										})]
									}), switchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2",
										children: [
											save.profiles.filter((row) => row.club).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
											}, row.name)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-12 rounded-2xl border border-line text-sm",
												onClick: () => {
													setJoinOpen(true);
													setDraft("");
													setSwitchOpen(false);
												},
												children: "Otro cliente"
											}),
											!revokeAsk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-11 text-left text-sm text-muted",
												onClick: () => setRevokeAsk(true),
												children: "Revocar datos y salir del club"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-12 rounded-2xl border border-accent text-sm text-accent",
												onClick: () => profile && revoke(profile.name),
												children: "Sí, borrar teléfono y salir del club"
											})
										]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinCard, {
									name: draft,
									phone,
									consentPlay,
									consentClub,
									onName: setDraft,
									onPhone: setPhone,
									onConsentPlay: setConsentPlay,
									onConsentClub: setConsentClub,
									onJoin: join,
									onCancel: mayPlay(profile) ? () => setJoinOpen(false) : void 0,
									notice
								}),
								gate.limited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "rounded-2xl border px-3 py-2 text-sm " + (gate.open ? "border-line text-paper" : "border-accent text-accent"),
									children: [
										gate.headline,
										". ",
										gate.detail,
										"."
									]
								}),
								mayPlay(profile) && !joinOpen && notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-accent",
									children: notice
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotGame, {
									sound: save.soundOn,
									locked: !mayPlay(profile),
									closed: !gate.open || save.closedAt != null,
									blockedLabel: save.closedAt ? "Reparto cerrado" : void 0,
									eventLabel: save.house.playDate ? `Evento ${formatPlayDate(save.house.playDate)}` : "Evento del local",
									name: profile?.name ?? "",
									code: profile?.code ?? "JUG----",
									points: profile?.points ?? 0,
									credits: profile?.credits ?? 0,
									turns: profile?.turns ?? 0,
									rank: place,
									total: board.length,
									prize: place ? standings[place - 1]?.prize ?? "Fuera de la bolsa" : "Entra para optar",
									onSpin: (points) => {
										const next = playSpin(save, points);
										if (next === save) return;
										commit(next);
										if (points > 0) showBag(next, points);
									},
									onTable: () => setView("tabla"),
									onBuy: () => {
										if (!ensureName()) return;
										setNotice("");
										setView("ficha");
									}
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid content-start gap-3",
							children: [
								save.closedAt != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-2xl border border-accent px-3 py-2 text-sm text-accent",
									children: "Reparto cerrado. Los premios siguen el orden de puntos."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "grid gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-lg text-paper",
												children: "Ranking"
											}), standings.length > 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-11 text-sm text-accent",
												onClick: () => setView("ranking"),
												children: "Ver todos"
											})]
										}),
										standings.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: "Aún no hay puntuación. Entra y juega."
										}),
										standings.slice(0, 5).map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankRow, {
											place: i + 1,
											name: row.name,
											points: row.points,
											prize: row.prize,
											active: row.name === profile?.name,
											onOpen: () => openFicha(row.name)
										}, row.name))
									]
								}),
								GAMES.some((game) => game.id !== "slot" && save.house.gamesOn.includes(game.id)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "col-span-2 text-lg text-paper",
										children: "Más juegos"
									}), GAMES.filter((game) => game.id !== "slot" && save.house.gamesOn.includes(game.id)).map((game) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "min-h-16 rounded-2xl border border-line bg-surface px-3 py-2 text-left",
										onClick: () => openGame(game.id),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-sm text-paper",
											children: game.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block text-xs text-muted",
											children: [game.kicker, " · 1 turno"]
										})]
									}, game.id))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									className: "grid grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "flex h-12 items-center justify-center gap-1 rounded-full border border-line text-sm",
											onClick: () => setView("ranking"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-4" }), " Ranking"]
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
						})]
					}),
					view === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizGame, {
						sound: save.soundOn,
						onDone: finishSession,
						onExit: () => setView("home")
					}),
					view === "memory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryGame, {
						onDone: finishSession,
						onExit: () => setView("home")
					}),
					view === "reflex" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReflexGame, {
						onDone: finishSession,
						onExit: () => setView("home")
					}),
					view === "wheel" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WheelGame, {
						sound: save.soundOn,
						onDone: finishWheel,
						onExit: () => setView("home")
					}),
					view === "scratch" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScratchGame, {
						onDone: finishSession,
						onExit: () => setView("home")
					}),
					view === "ranking" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: "Ranking"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: save.closedAt ? "Reparto cerrado por puntuación." : "Puntos de este aparato. Toca un nombre para abrir su ficha y comprar turnos."
							}),
							standings.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Aún no hay nombres."
							}),
							standings.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankRow, {
								place: i + 1,
								name: row.name,
								points: row.points,
								prize: row.prize,
								active: row.name === profile?.name,
								onOpen: () => openFicha(row.name)
							}, row.name))
						]
					}),
					view === "ficha" && profile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: profile.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-sm text-muted",
								children: [profile.code, profile.phone ? ` · ${profile.phone}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-accent/60 bg-surface px-3 py-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-accent",
											children: "Puntos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-semibold text-accent",
											children: formatPts(profile.points)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [
												"Puesto ",
												place || "—",
												" · ",
												place ? standings[place - 1]?.prize ?? "Fuera de la bolsa" : "Sin puesto"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-line bg-surface px-3 py-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted",
											children: "Turnos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-semibold",
											children: profile.credits
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted",
											children: [profile.turns, " tiradas"]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg text-paper",
								children: "Comprar turnos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "Elige la consumición. Los turnos entran al momento y la venta queda en la caja de este aparato. No hay cobro con tarjeta."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyTurn, {
										name: "Burger",
										price: save.house.burger,
										turns: save.house.burgerTurns,
										onClick: () => buy("burger")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyTurn, {
										name: "Copa",
										price: save.house.copa,
										turns: save.house.copaTurns,
										onClick: () => buy("copa")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyTurn, {
										name: "Cerveza / refresco",
										price: save.house.cerveza,
										turns: save.house.beerTurns,
										onClick: () => buy("cerveza")
									})
								]
							}),
							notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-accent",
								children: notice
							}),
							!revokeAsk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 text-left text-sm text-muted",
								onClick: () => setRevokeAsk(true),
								children: "Revocar datos y salir del club"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-12 rounded-2xl border border-accent text-sm text-accent",
								onClick: () => revoke(profile.name),
								children: "Sí, borrar teléfono y salir del club"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-12 rounded-full bg-accent font-semibold text-ink",
								onClick: () => setView("home"),
								children: "Volver a jugar"
							})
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
					view === "tabla" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrizeTable, {
						house: save.house,
						onPrize: (amount, title) => showPrize(amount, title, "En la bolsa")
					}),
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
									className: "grid grid-cols-4 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "h-11 rounded-full border text-sm " + (staffTab === "club" ? "border-accent text-accent" : "border-line"),
											onClick: () => setStaffTab("club"),
											children: "Club"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "h-11 rounded-full border text-sm " + (staffTab === "permisos" ? "border-accent text-accent" : "border-line"),
											onClick: () => setStaffTab("permisos"),
											children: "Juegos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "h-11 rounded-full border text-sm " + (staffTab === "guia" ? "border-accent text-accent" : "border-line"),
											onClick: () => setStaffTab("guia"),
											children: "Guía"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "h-11 rounded-full border text-sm " + (staffTab === "canje" ? "border-accent text-accent" : "border-line"),
											onClick: () => setStaffTab("canje"),
											children: "Canje"
										})
									]
								}),
								staffTab === "club" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClubList, {
									save,
									onRevoke: revoke,
									onCopied: () => setNotice("Lista del club copiada.")
								}),
								staffTab === "permisos" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "grid gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-lg text-paper",
											children: "Permisos de juegos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: "Los rodillos siempre están. Lo que actives aparece al final de la pantalla y gasta 1 turno."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex h-14 items-center justify-between rounded-2xl border border-line bg-surface px-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rodillos" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm text-muted",
												children: "Siempre"
											})]
										}),
										GAMES.filter((game) => game.id !== "slot").map((game) => {
											const on = save.house.gamesOn.includes(game.id);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-pressed": on,
												className: "flex h-14 items-center justify-between rounded-2xl border px-3 text-left " + (on ? "border-accent bg-surface" : "border-line"),
												onClick: () => commit(patchHouse(save, { gamesOn: on ? save.house.gamesOn.filter((id) => id !== game.id) : [...save.house.gamesOn, game.id] })),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-paper",
													children: game.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs text-muted",
													children: game.kicker
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: on ? "text-sm text-accent" : "text-sm text-muted",
													children: on ? "Permitido" : "Apagado"
												})]
											}, game.id);
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-11 rounded-full border border-line text-sm",
												onClick: () => commit(patchHouse(save, { gamesOn: [...EXTRA_GAMES] })),
												children: "Permitir todos"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-11 rounded-full border border-line text-sm",
												onClick: () => commit(patchHouse(save, { gamesOn: [] })),
												children: "Quitar todos"
											})]
										})
									]
								}),
								staffTab === "guia" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManagerGuide, {
									save,
									onHouse: (patch) => commit(patchHouse(save, patch)),
									onGrant: (kind) => commit(grantTurn(save, kind)),
									onClose: () => commit(closeRanking(save)),
									onReopen: () => commit(reopenRanking(save))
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
								}, coupon.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupPanel, {
									save,
									copies: backups,
									restoreId,
									onSave: () => {
										setBackups(saveBackup(save));
										setResetNote("Copia guardada en esta tablet.");
									},
									onRestore: (id) => {
										const copy = backups.find((item) => item.id === id);
										if (!copy) return;
										setBackups(saveBackup(save));
										commit(copy.save);
										setRestoreId(null);
										setView("home");
										setDraft(copy.save.activeName);
										setResetNote("Copia restaurada. La partida anterior quedó guardada.");
									},
									onDelete: (id) => {
										setBackups(deleteBackup(id));
										setRestoreId(null);
									},
									onAsk: setRestoreId,
									onImported: (text) => {
										const next = parseSave(text);
										if (!next) {
											setResetNote("Ese archivo no es una copia de esta partida.");
											return;
										}
										setBackups(saveBackup(save));
										commit(next);
										setView("home");
										setDraft(next.activeName);
										setResetNote("Archivo restaurado. La partida anterior quedó guardada.");
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudBox, {
									save,
									onRestore: (next) => {
										setBackups(saveBackup(save));
										commit(next);
										setView("home");
										setDraft(next.activeName);
										setResetNote("Copia de la nube restaurada. La partida anterior quedó guardada.");
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 border-t border-line pt-3",
									children: [resetAsk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: "Se borran nombres, teléfonos, el club, los puntos, los turnos, los vales y la caja. Hay que dar de alta otra vez. El PIN, las tarifas y los juegos permitidos se quedan."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-11 rounded-full border border-line text-sm",
												onClick: () => setResetAsk(false),
												children: "Cancelar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-11 rounded-full bg-accent font-semibold text-ink",
												onClick: wipeDemo,
												children: "Sí, borrar"
											})]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "h-12 w-full rounded-2xl border border-accent text-sm text-accent",
										onClick: () => {
											setResetNote("");
											setResetAsk(true);
										},
										children: "Eliminar jugadores y empezar de nuevo"
									}), resetNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-accent",
										children: resetNote
									})]
								})
							] })
						]
					})
				]
			}),
			flash && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none fixed inset-0 z-50 grid place-items-center bg-bg/75 px-6",
				role: "status",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "prize-fx-card relative w-full max-w-xs overflow-hidden rounded-3xl border border-accent bg-surface px-6 py-7 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "prize-fx-scan",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.22em] text-accent uppercase",
							children: flash.kicker
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "prize-fx-num mt-2 font-display text-6xl text-paper tabular-nums",
							children: flash.amount
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base text-paper",
							children: flash.title
						})
					]
				})
			}, flash.key)
		]
	});
}
var CLOUD_PASS = "confia360_cloud_pass";
var CLOUD_AT = "confia360_cloud_at";
var CLOUD_SIG = "confia360_cloud_sig";
function cloudSignature(save) {
	const points = save.profiles.reduce((sum, profile) => sum + profile.points + profile.credits, 0);
	return `${save.profiles.length}:${points}:${save.closedAt ?? 0}:${save.activeName}`;
}
async function pushCloud(save, force) {
	try {
		const pass = localStorage.getItem(CLOUD_PASS);
		if (!pass) return null;
		const signature = cloudSignature(save);
		const lastAt = Number(localStorage.getItem(CLOUD_AT) || 0);
		if (signature === localStorage.getItem(CLOUD_SIG)) return null;
		if (!force && Date.now() - lastAt < 6e5) return null;
		const sealed = await sealBackup(JSON.stringify(save), pass);
		await putCloudBackup({ data: {
			id: `n-${Date.now()}`,
			...sealed
		} });
		localStorage.setItem(CLOUD_AT, String(Date.now()));
		localStorage.setItem(CLOUD_SIG, signature);
		return null;
	} catch {
		return "La nube no ha respondido. La copia de esta tablet sigue guardada.";
	}
}
function CloudBox({ save, onRestore }) {
	const [pass, setPass] = (0, import_react.useState)("");
	const [active, setActive] = (0, import_react.useState)(false);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [note, setNote] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setActive(Boolean(localStorage.getItem(CLOUD_PASS)));
	}, []);
	async function activate() {
		const clean = pass.trim();
		if (clean.length < 8) {
			setNote("La clave de la nube necesita al menos 8 caracteres. No uses el PIN de 4 cifras.");
			return;
		}
		setBusy(true);
		localStorage.setItem(CLOUD_PASS, clean);
		setPass("");
		setActive(true);
		const error = await pushCloud(save, true);
		setBusy(false);
		setNote(error ?? "Nube activa. La copia ya se ha subido cerrada.");
	}
	async function upload() {
		setBusy(true);
		const error = await pushCloud(save, true);
		setBusy(false);
		setNote(error ?? "Copia subida a la nube.");
	}
	async function refresh() {
		setBusy(true);
		try {
			setRows(await listCloudBackups());
			setNote("");
		} catch {
			setNote("No se ha podido ver la nube.");
		} finally {
			setBusy(false);
		}
	}
	async function pull(id) {
		const secret = localStorage.getItem(CLOUD_PASS);
		if (!secret) return;
		setBusy(true);
		try {
			const sealed = await getCloudBackup({ data: id });
			if (!sealed) {
				setNote("Esa copia ya no está.");
				setBusy(false);
				return;
			}
			const json = await openBackup(sealed, secret);
			const next = json ? parseSave(json) : null;
			if (!next) {
				setNote("La clave de esta tablet no abre esa copia.");
				setBusy(false);
				return;
			}
			onRestore(next);
			setNote("Copia de la nube restaurada.");
		} catch {
			setNote("No se ha podido bajar la copia.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-2 rounded-2xl border border-line bg-surface px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg text-paper",
				children: "Nube"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "La partida se sube cerrada. En la nube no se leen los nombres ni los teléfonos. La clave se queda en esta tablet."
			}),
			!active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "password",
				value: pass,
				autoComplete: "new-password",
				placeholder: "Clave de la nube, 8 caracteres",
				className: "h-12 rounded-2xl border border-line bg-bg px-3 text-paper outline-none",
				onChange: (event) => setPass(event.target.value)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 rounded-full bg-accent font-semibold text-ink disabled:opacity-40",
				disabled: busy,
				onClick: () => void activate(),
				children: "Activar la nube"
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-paper",
					children: "Activa en esta tablet. Sube sola cada 10 minutos si la partida cambió, y al cerrar."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-accent text-sm text-accent disabled:opacity-40",
						disabled: busy,
						onClick: () => void upload(),
						children: "Subir ahora"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-line text-sm disabled:opacity-40",
						disabled: busy,
						onClick: () => void refresh(),
						children: "Ver copias"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 text-left text-sm text-muted",
					onClick: () => {
						localStorage.removeItem(CLOUD_PASS);
						setActive(false);
						setRows([]);
						setNote("Clave quitada de esta tablet. Las copias siguen en la nube, cerradas.");
					},
					children: "Quitar la clave de esta tablet"
				}),
				rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex h-12 items-center justify-between rounded-2xl border border-line px-3 text-left text-sm",
					onClick: () => void pull(row.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(row.created_at).toLocaleString("es-ES") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: "Traer"
					})]
				}, row.id))
			] }),
			note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-accent",
				children: note
			})
		]
	});
}
function BackupPanel({ save, copies, restoreId, onSave, onRestore, onDelete, onAsk, onImported }) {
	const fileRef = (0, import_react.useRef)(null);
	function download(data) {
		const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace(":", "");
		link.href = url;
		link.download = `pan-y-sal-${stamp}.json`;
		link.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-2 grid gap-2 border-t border-line pt-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg text-paper",
				children: "Copias de seguridad"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Se guarda sola al cambiar la partida. Cada 10 minutos queda una copia aparte, hasta 16. La manual no se pisa. Incluye teléfonos: no la reenvíes."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 rounded-full border border-accent text-sm text-accent",
					onClick: onSave,
					children: "Guardar copia"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 rounded-full border border-line text-sm",
					onClick: () => download(save),
					children: "Descargar"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 rounded-full border border-line text-sm",
				onClick: () => fileRef.current?.click(),
				children: "Restaurar un archivo"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileRef,
				type: "file",
				accept: "application/json,.json",
				className: "hidden",
				onChange: (event) => {
					const file = event.target.files?.[0];
					event.target.value = "";
					if (!file) return;
					file.text().then(onImported);
				}
			}),
			copies.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Todavía no hay copias."
			}),
			copies.map((copy) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 rounded-2xl border border-line bg-surface px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-paper",
					children: [
						new Date(copy.at).toLocaleString("es-ES"),
						" · ",
						copy.players,
						" jugadores · ",
						copy.auto ? "Automática" : "Manual"
					]
				}), restoreId === copy.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-line text-sm",
						onClick: () => onAsk(null),
						children: "Cancelar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full bg-accent text-sm font-semibold text-ink",
						onClick: () => onRestore(copy.id),
						children: "Sí, restaurar"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-full border border-line text-sm",
							onClick: () => onAsk(copy.id),
							children: "Restaurar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-full border border-line text-sm",
							onClick: () => download(copy.save),
							children: "Bajar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 text-sm text-muted",
							onClick: () => onDelete(copy.id),
							children: "Borrar"
						})
					]
				})]
			}, copy.id))
		]
	});
}
function JoinCard({ name, phone, consentPlay, consentClub, onName, onPhone, onConsentPlay, onConsentClub, onJoin, onCancel, notice }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3 rounded-2xl border border-accent bg-surface p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-wide text-accent uppercase",
				children: "Alta en el club"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "El Pan y la Sal pide el nombre y el teléfono para esta partida y para el club. Se quedan en esta tablet. No se marcan solos."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				htmlFor: "nombre",
				children: ["Nombre", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "nombre",
					value: name,
					maxLength: 24,
					onChange: (e) => onName(e.target.value),
					placeholder: "Cómo te llaman en barra",
					className: "h-12 rounded-2xl border border-line bg-bg px-3 text-paper outline-none"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				htmlFor: "telefono",
				children: ["Teléfono", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "telefono",
					value: phone,
					inputMode: "tel",
					autoComplete: "tel",
					maxLength: 16,
					onChange: (e) => onPhone(e.target.value),
					placeholder: "600 000 000",
					className: "h-12 rounded-2xl border border-line bg-bg px-3 text-paper outline-none"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1 size-5 accent-[#f0c14b]",
					checked: consentPlay,
					onChange: (e) => onConsentPlay(e.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Acepto que usen mi nombre y mi teléfono para esta partida." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1 size-5 accent-[#f0c14b]",
					checked: consentClub,
					onChange: (e) => onConsentClub(e.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entro en el club y acepto que guarden mi teléfono para futuras campañas del local." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: "Si no aceptas, no juegas. Puedes revocarlo después: se borra el teléfono y sales del club."
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-accent",
				children: notice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-12 rounded-2xl bg-accent font-semibold text-ink",
				onClick: onJoin,
				children: "Entrar"
			}),
			onCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 text-sm text-muted",
				onClick: onCancel,
				children: "Cancelar"
			})
		]
	});
}
function ClubList({ save, onRevoke, onCopied }) {
	const members = save.profiles.filter((p) => p.club && p.phone && p.revokedAt == null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg text-paper",
				children: "Clientes del club"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Solo quien aceptó y no ha revocado. El teléfono no sale de esta tablet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 rounded-full border border-line text-sm",
				onClick: () => {
					navigator.clipboard.writeText(clubExport(save)).then(onCopied);
				},
				children: "Copiar lista"
			}),
			members.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Aún no hay altas."
			}),
			members.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-paper",
					children: member.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-xs text-muted",
					children: member.phone
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 shrink-0 text-sm text-accent",
					onClick: () => onRevoke(member.name),
					children: "Revocar"
				})]
			}, member.name))
		]
	});
}
function euro(n) {
	return n.toLocaleString("es-ES", {
		style: "currency",
		currency: "EUR"
	});
}
function RankRow({ place, name, points, prize, active, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-3 py-2 text-left " + (active ? "border-accent bg-surface" : "border-line bg-surface"),
		onClick: onOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "block",
				children: [
					place,
					". ",
					name
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-xs text-muted",
				children: prize
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "shrink-0 text-accent",
			children: [formatPts(points), " pts"]
		})]
	});
}
function BuyTurn({ name, price, turns, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "flex h-14 items-center justify-between rounded-2xl border border-line bg-surface px-3 text-left",
		onClick,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-accent",
			children: [
				euro(price),
				" · +",
				turns
			]
		})]
	});
}
function PrizeTable({ house, onPrize }) {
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
					children: EVENT_PRIZES.map((prize) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex w-full items-baseline justify-between gap-3 border-b border-line py-2 text-left",
						onClick: () => onPrize(String(prize.quantity), prize.title),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							prize.quantity,
							"× ",
							prize.title
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 tabular-nums text-accent",
							children: euro(prize.unitCostEur)
						})]
					}) }, prize.id))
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
