import { useEffect, useRef, useState } from "react";
import { ChevronDown, Lock, LockOpen } from "lucide-react";
import { formatPts, payout, PRIZE_DRAW, SYMBOL_MAP, SYMBOLS, WHEEL_FACE, type QuizQuestion, type SymbolId } from "@/lib/play/content";
import { drawPrize, pickQuiz, pickSymbol, scoreLine, shuffle, SPIN_COST } from "@/lib/play/logic";
import { fanfare, tone } from "@/lib/play/sound";

type Grid = [SymbolId, SymbolId, SymbolId];

const START: [Grid, Grid, Grid] = [
  ["cana", "tapa", "loteria"],
  ["euro", "pan_sal", "loteria"],
  ["cena", "pan_sal", "euro"],
];

function SymbolFace({ id }: { id: SymbolId }) {
  const def = SYMBOL_MAP[id];
  return <img src={def.src} alt={def.name} className="aspect-square w-full rounded-2xl border border-line object-cover" />;
}

export function SlotGame({
  sound,
  locked,
  closed,
  eventLabel,
  name,
  code,
  points,
  credits,
  turns,
  rank,
  total,
  prize,
  onSpin,
  onTable,
  onBuy,
  blockedLabel,
}: {
  sound: boolean;
  locked: boolean;
  closed: boolean;
  eventLabel: string;
  name: string;
  code: string;
  points: number;
  credits: number;
  turns: number;
  rank: number;
  total: number;
  prize: string;
  onSpin: (points: number) => void;
  onTable: () => void;
  onBuy: () => void;
  blockedLabel?: string;
}) {
  const [cols, setCols] = useState<[Grid, Grid, Grid]>(START);
  const [held, setHeld] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [spinning, setSpinning] = useState(false);
  const [holdLocked, setHoldLocked] = useState(false);
  const [burst, setBurst] = useState("");
  const [payOpen, setPayOpen] = useState(false);
  const [label, setLabel] = useState("Toca «Fijar» en hasta 2 columnas");
  const busy = useRef(false);
  const noTurns = credits < SPIN_COST;

  function toggle(index: 0 | 1 | 2) {
    if (spinning || holdLocked) return;
    setHeld((current) => {
      const next = [...current] as [boolean, boolean, boolean];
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
    const nada: [SymbolId, SymbolId, SymbolId] = ["cana", "tapa", "loteria"];
    const target = [0, 1, 2].map((index) => prize.symbol ?? nada[index]) as [SymbolId, SymbolId, SymbolId];
    const keep = [0, 1, 2].map((index) => held[index] && cols[index][1] === target[index]);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    const duration = reduce ? 80 : 900;
    const final = [0, 1, 2].map((index) =>
      keep[index] ? cols[index] : ([pickSymbol(), target[index], pickSymbol()] as Grid),
    ) as [Grid, Grid, Grid];
    let raf = 0;
    const frame = (now: number) => {
      if (now - started < duration) {
        setCols(
          (current) =>
            current.map((col, index) => (keep[index] ? col : ([pickSymbol(), pickSymbol(), pickSymbol()] as Grid))) as [
              Grid,
              Grid,
              Grid,
            ],
        );
        raf = requestAnimationFrame(frame);
        return;
      }
      cancelAnimationFrame(raf);
      const line: [SymbolId, SymbolId, SymbolId] = [final[0][1], final[1][1], final[2][1]];
      const scored = scoreLine(line);
      const win = prize.points > 0;
      setCols(final);
      setSpinning(false);
      setLabel(win ? `${scored.label} · +${formatPts(prize.points)}` : "Sin premio en la línea");
      if (prize.id === "super") {
        setHeld([false, false, false]);
        setHoldLocked(true);
        setBurst(`${scored.label} · ${formatPts(prize.points)} pts`);
        if (sound) fanfare();
      } else if (win) {
        setHeld([false, false, false]);
        setHoldLocked(true);
        if (sound) tone(520, 140);
      } else if (sound) tone(280, 120);
      onSpin(prize.points);
      busy.current = false;
    };
    raf = requestAnimationFrame(frame);
  }

  const initials = (name || "Aa").slice(0, 2);

  return (
    <section className="grid gap-2">
      <GameHelp id="slot" />
      <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2 text-sm">
        <span className="text-muted">{eventLabel}</span>
        <span className="font-semibold text-accent">1 crédito = 1 turno</span>
      </div>
      <div className="rounded-2xl border border-line bg-surface px-3 py-2 text-sm">
        <p className="text-paper">
          Puesto #{total ? rank : 0}/{total || 0}
          <span className="text-muted"> · Premio de puesto: </span>
          <span className="text-accent">{prize}</span>
        </p>
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2">
        <p className="text-sm text-paper">
          <span className="mr-2 inline-grid size-8 place-items-center rounded-full border border-line text-xs">{initials}</span>
          {code} · <span className="text-accent">{points} pts</span>
        </p>
        <p className="text-sm text-muted">
          Turnos {credits} · tiradas {turns}
        </p>
      </div>
      <button
        type="button"
        className="flex w-full items-center gap-3 rounded-2xl border border-accent/50 bg-surface px-3 py-2 text-left"
        aria-expanded={payOpen}
        onClick={() => setPayOpen((open) => !open)}
      >
        <img src="/symbols/pan.jpg" alt="" className="size-12 rounded-xl object-cover" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-accent">Premio fijo</p>
          <p className="truncate text-xs text-muted">3× El Pan y la Sal · toca y mira el resto</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold text-accent">{formatPts(payout(SYMBOL_MAP.pan_sal.multiplier3))}</p>
          <p className="text-xs text-accent">{payOpen ? "cerrar" : "puntos"}</p>
        </div>
      </button>
      {payOpen && (
        <ul className="grid gap-1 rounded-2xl border border-line bg-surface px-3 py-2 text-sm">
          {PRIZE_DRAW.map((prize) => (
            <li key={prize.id} className="flex items-center justify-between gap-3 border-b border-line py-2 last:border-b-0">
              <span>{prize.label}</span>
              <span className="tabular-nums text-accent">{prize.points > 0 ? formatPts(prize.points) : "nada"}</span>
            </li>
          ))}
          <li className="pt-1 text-xs text-muted">Los puntos se acumulan. El super es 3× Pan y Sal.</li>
        </ul>
      )}
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-2xl border border-line bg-surface px-3 py-2 text-left"
        onClick={onTable}
      >
        <p className="text-sm">
          <span className="text-paper">{eventLabel}</span>
          <span className="mt-0.5 block text-xs text-muted">Tabla de premios y turnos</span>
        </p>
        <p className="text-right text-prize">
          <span className="block text-xl font-semibold">40/40</span>
          <span className="text-xs">ver bolsa</span>
        </p>
      </button>
      <div className="rounded-3xl border border-line bg-bg p-2">
        <p className="mb-2 flex items-center gap-2 px-1 text-xs text-muted">
          <Lock className="size-3" />
          {holdLocked ? "Fijar bloqueado tras tres iguales" : label}
          <span className="ml-auto text-paper">Puntuación igualada</span>
        </p>
        <div className="relative">
          <span className="absolute top-1/2 left-0 z-10 h-5 w-2 -translate-y-1/2 rounded-r bg-accent" />
          <span className="absolute top-1/2 right-0 z-10 h-5 w-2 -translate-y-1/2 rounded-l bg-accent" />
          <div className="grid grid-cols-3 gap-2 px-2">
            {cols.map((col, i) => (
              <div key={i} className={"relative grid gap-2 rounded-2xl p-1 " + (held[i] ? "bg-accent/15 ring-2 ring-accent" : "")}>
                {held[i] && (
                  <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-accent px-2 text-[10px] font-semibold tracking-wide text-ink">
                    FIJADA
                  </span>
                )}
                {col.map((id, row) => (
                  <div key={`${i}-${row}`} className={(row === 1 ? "rounded-2xl ring-2 ring-accent " : "") + (burst && row === 1 ? "reel-hit" : "")}>
                    <SymbolFace id={id} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        {burst && (
          <p className="reel-hit mt-3 text-center text-lg font-semibold text-accent" role="status">
            {burst}
          </p>
        )}
        <div className="mt-2 grid grid-cols-3 gap-2">
          {held.map((on, i) => (
            <button
              key={i}
              type="button"
              disabled={holdLocked || spinning}
              aria-pressed={on}
              className={
                "flex h-12 items-center justify-center gap-1 rounded-2xl border text-sm font-semibold disabled:opacity-40 " +
                (on ? "border-accent bg-accent text-ink" : "border-line bg-surface text-paper")
              }
              onClick={() => toggle(i as 0 | 1 | 2)}
            >
              {on ? <Lock className="size-4" /> : <LockOpen className="size-4" />}
              {on ? "Fijada" : "Fijar"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl border border-line bg-surface px-3 py-2">
          <p className="text-xs text-muted">Créditos</p>
          <p className="text-2xl font-semibold">{credits}</p>
        </div>
        <div className="rounded-2xl border border-accent/60 bg-surface px-3 py-2">
          <p className="text-xs text-accent">Puntos ranking</p>
          <p className="text-2xl font-semibold text-accent">{points}</p>
        </div>
      </div>
      <button
        type="button"
        className="h-12 rounded-full bg-accent font-semibold text-ink disabled:opacity-40"
        onClick={spin}
        disabled={spinning || locked || closed || noTurns}
      >
        {closed ? blockedLabel || "Fuera de horario" : locked ? "Entra con tu nombre" : noTurns ? "Sin turnos · compra abajo" : "Tirar · 1 turno"}
      </button>
      <button type="button" className="h-12 rounded-full border border-accent font-semibold text-accent" onClick={onBuy}>
        Comprar turnos
      </button>
      <p className="text-center text-xs text-muted">Sin apuesta. El turno lo valida la barra. Los puntos no son dinero.</p>
    </section>
  );
}

export function QuizGame({ sound, onDone, onExit }: { sound: boolean; onDone: (points: number) => void; onExit: () => void }) {
  const [questions] = useState<QuizQuestion[]>(() => pickQuiz(5));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const askedAt = useRef(typeof performance === "undefined" ? 0 : performance.now());
  const question = questions[index];

  function choose(option: number) {
    if (picked != null || !question || finished) return;
    const seconds = (performance.now() - askedAt.current) / 1000;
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

  if (!question) return <p className="text-paper">Quiz cerrado · {score} puntos</p>;

  return (
    <section className="grid gap-3">
      <GameHelp id="quiz" />
      <p className="text-sm text-muted">
        Pregunta {index + 1} de {questions.length}
      </p>
      <h2 className="text-xl text-paper">{question.prompt}</h2>
      <div className="grid gap-2">
        {question.options.map((option, optionIndex) => {
          const revealed = picked != null;
          const correct = optionIndex === question.answer;
          const chosen = picked === optionIndex;
          return (
            <button
              key={option}
              type="button"
              disabled={revealed}
              className={
                "min-h-12 rounded-2xl border px-3 text-left " +
                (revealed && correct
                  ? "border-accent bg-accent text-ink"
                  : revealed && chosen
                    ? "border-line opacity-50"
                    : "border-line bg-surface text-paper")
              }
              onClick={() => choose(optionIndex)}
            >
              {option}
            </button>
          );
        })}
      </div>
      {finished && <LeaveButton onExit={onExit} />}
    </section>
  );
}

export function MemoryGame({ onDone, onExit }: { onDone: (points: number) => void; onExit: () => void }) {
  const deck = useRef(shuffle([...SYMBOLS.slice(0, 4), ...SYMBOLS.slice(0, 4)].map((symbol) => symbol.id)));
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<SymbolId[]>([]);
  const [ended, setEnded] = useState(false);
  const lock = useRef(false);
  const finished = useRef(false);

  function flip(index: number) {
    if (lock.current || finished.current || open.includes(index) || matched.includes(deck.current[index]!)) return;
    const next = [...open, index];
    setOpen(next);
    if (next.length < 2) return;
    const [a, b] = next;
    if (deck.current[a!] === deck.current[b!]) {
      const id = deck.current[a!]!;
      const found = [...matched, id];
      setMatched(found);
      setOpen([]);
      if (found.length === 4 && !finished.current) {
        finished.current = true;
        setEnded(true);
        window.setTimeout(() => onDone(drawPrize().points), 400);
      }
      return;
    }
    lock.current = true;
    window.setTimeout(() => {
      setOpen([]);
      lock.current = false;
    }, 700);
  }

  return (
    <section className="grid gap-3">
      <GameHelp id="memory" />
      <p className="text-sm text-muted">Encuentra las cuatro parejas</p>
      <div className="grid grid-cols-4 gap-2">
        {deck.current.map((id, index) => {
          const shown = open.includes(index) || matched.includes(id);
          return (
            <button key={index} type="button" className="aspect-square" onClick={() => flip(index)} aria-label={shown ? SYMBOL_MAP[id].name : "Carta boca abajo"}>
              {shown ? (
                <SymbolFace id={id} />
              ) : (
                <span className="grid h-full place-items-center rounded-2xl border border-line bg-surface text-accent">?</span>
              )}
            </button>
          );
        })}
      </div>
      {ended && <LeaveButton onExit={onExit} />}
    </section>
  );
}

export function ReflexGame({ onDone, onExit }: { onDone: (points: number) => void; onExit: () => void }) {
  const [left, setLeft] = useState(14);
  const [fresh, setFresh] = useState(true);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [ended, setEnded] = useState(false);
  const scoreRef = useRef(0);
  const claimed = useRef(-1);
  const finish = useRef(onDone);
  finish.current = onDone;

  useEffect(() => {
    const end = window.setTimeout(() => {
      setEnded(true);
      finish.current(drawPrize().points);
    }, 14000);
    const clock = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    const swap = window.setInterval(() => {
      setFresh(Math.random() > 0.35);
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

  return (
    <section className="grid gap-3">
      <GameHelp id="reflex" />
      <p className="text-sm text-muted">
        {left} s · toca lo fresco
      </p>
      <button
        type="button"
        className={"h-40 rounded-3xl text-2xl font-semibold " + (fresh ? "bg-accent text-ink" : "bg-surface text-paper")}
        onClick={tap}
      >
        {fresh ? "Fresco" : "Quemado"}
      </button>
      {ended && <LeaveButton onExit={onExit} />}
    </section>
  );
}

export function WheelGame({
  onDone,
  onExit,
  sound,
}: {
  onDone: (points: number, label: string, loseTurn?: boolean) => void;
  onExit: () => void;
  sound: boolean;
}) {
  const slices = WHEEL_FACE;
  const n = slices.length;
  const sliceAngle = 360 / n;
  const [deg, setDeg] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  function later(ms: number, run: () => void) {
    timers.current.push(window.setTimeout(run, ms));
  }

  function spin() {
    if (spinning || landed != null) return;
    setSpinning(true);
    const index = Math.floor(Math.random() * n);
    setDeg(360 * (reduceMotion ? 0 : 5) - (index + 0.5) * sliceAngle);
    if (sound && !reduceMotion) {
      let elapsed = 0;
      let gap = 70;
      const tick = () => {
        if (elapsed >= 2900) return;
        tone(elapsed < 1600 ? 880 : 620, 28, 0.03);
        elapsed += gap;
        gap = Math.min(280, gap * 1.16);
        later(gap, tick);
      };
      later(40, tick);
    }
    later(reduceMotion ? 40 : 3200, () => {
      const slice = slices[index]!;
      setLanded(index);
      setSpinning(false);
      if (sound) {
        if (slice.id === "super") fanfare();
        else if (slice.points > 0) tone(520, 140);
        else tone(150, 260, 0.05);
      }
      later(1400, () => onDone(slice.points, slice.label, slice.loseTurn));
    });
  }

  const result = landed == null ? null : slices[landed]!;
  const resultText = !result
    ? "Ocho porciones iguales. Premio y pérdida, uno y uno."
    : result.loseTurn
      ? "−1 turno"
      : result.points > 0
        ? `${result.label} · +${formatPts(result.points)}`
        : result.points < 0
          ? `${result.points} puntos`
          : "Nada";

  return (
    <section className="grid w-full justify-items-center gap-4">
      <GameHelp id="wheel" />
      <p className="text-center text-sm text-muted" role="status">
        {spinning ? "La flecha marca la casilla." : resultText}
      </p>
      <div className={"relative aspect-square w-[min(18rem,78vw)] md:w-80 " + (result ? (result.points > 0 ? "wheel-win" : "wheel-miss") : "")}>
        <div
          className="absolute top-0 left-1/2 z-10 -translate-x-1/2"
          aria-hidden
          style={{
            width: 0,
            height: 0,
            borderLeft: "12px solid transparent",
            borderRight: "12px solid transparent",
            borderTop: "20px solid var(--color-accent)",
          }}
        />
        <svg viewBox="0 0 280 280" className="size-full" aria-hidden>
          <g
            style={{
              transform: `rotate(${deg}deg)`,
              transformOrigin: "140px 140px",
              transition: reduceMotion ? "none" : "transform 3.2s cubic-bezier(0.12, 0.7, 0.08, 1)",
            }}
          >
            {slices.map((slice, index) => {
              const start = index * sliceAngle;
              const mid = -Math.PI / 2 + ((start + sliceAngle / 2) * Math.PI) / 180;
              const lx = 140 + Math.cos(mid) * 78;
              const ly = 140 + Math.sin(mid) * 78;
              const win = slice.points > 0;
              const hit = landed === index;
              return (
                <g key={slice.id}>
                  <path
                    d={wheelSlice(start, sliceAngle, 126, 140, 140)}
                    fill={wheelFill(index, slice.id === "super")}
                    stroke={hit ? "#fff6d8" : "#1a1612"}
                    strokeWidth={hit ? 4 : 2}
                  />
                  <text x={lx} y={ly} textAnchor="middle" fill={win ? "#1a1612" : "#f4efe6"} fontSize="13" fontWeight="700">
                    <tspan x={lx} dy="-6">{slice.label}</tspan>
                    <tspan x={lx} dy="15">
                      {slice.loseTurn ? "−1" : slice.points > 0 ? `+${formatPts(slice.points)}` : slice.points < 0 ? `${slice.points}` : "0"}
                    </tspan>
                  </text>
                </g>
              );
            })}
          </g>
          <circle cx="140" cy="140" r="28" fill="#1a1612" stroke="#f0c14b" strokeWidth="4" />
        </svg>
      </div>
      <ul className="grid w-full grid-cols-2 gap-2 text-sm">
        {slices.map((slice, index) => (
          <li
            key={slice.id}
            className={
              "flex h-11 items-center justify-between rounded-2xl border px-3 " +
              (landed === index ? "border-accent bg-surface text-accent" : "border-line text-paper")
            }
          >
            <span>{slice.label}</span>
            <span className="tabular-nums">
              {slice.loseTurn ? "−1 turno" : slice.points > 0 ? `+${formatPts(slice.points)}` : slice.points < 0 ? `${slice.points}` : "nada"}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="h-12 rounded-full bg-accent px-6 font-semibold text-ink disabled:opacity-40"
        onClick={landed != null ? onExit : spin}
        disabled={spinning}
      >
        {spinning ? "Girando…" : landed != null ? "Salir" : "Girar"}
      </button>
    </section>
  );
}

function wheelSlice(startDeg: number, sweepDeg: number, radius: number, cx: number, cy: number): string {
  const start = ((-90 + startDeg) * Math.PI) / 180;
  const end = ((-90 + startDeg + sweepDeg) * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(start);
  const y1 = cy + radius * Math.sin(start);
  const x2 = cx + radius * Math.cos(end);
  const y2 = cy + radius * Math.sin(end);
  const large = sweepDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`;
}

function wheelFill(index: number, superSlice: boolean): string {
  if (superSlice) return "#f0c14b";
  return index % 2 === 0 ? "#f4efe6" : "#3a2a24";
}

const HELP: Record<"slot" | "quiz" | "memory" | "reflex" | "wheel" | "scratch", { steps: string; rules: string }> = {
  slot: {
    steps: "Toca Girar. Solo cuenta la línea del centro. Antes de girar puedes fijar hasta dos columnas para que no se muevan. Después de tres iguales, fijar se bloquea.",
    rules: "Cada tirada gasta 1 turno. Paga la línea del centro. Tres Pan y Sal son el super, 1.500 puntos. También pueden salir Efectivo, Cena o Lotería. Los puntos se acumulan.",
  },
  quiz: {
    steps: "Lee la pregunta y toca una respuesta. Son 5 preguntas.",
    rules: "Entrar gasta 1 turno. Si sales antes de acabar, no se devuelve. Al terminar puedes sumar puntos.",
  },
  memory: {
    steps: "Toca una carta y luego otra. Si son la misma, se quedan destapadas. Hay que encontrar las cuatro parejas.",
    rules: "Entrar gasta 1 turno. Si sales antes, no se devuelve. Al encontrar las cuatro parejas puedes sumar puntos.",
  },
  reflex: {
    steps: "Durante 14 segundos aparece Fresco o Quemado. Toca solo Fresco. Un toque por cada aparición.",
    rules: "Entrar gasta 1 turno. Si sales antes, no se devuelve. Al acabar el tiempo puedes sumar puntos.",
  },
  wheel: {
    steps: "Toca Girar. La flecha de arriba no se mueve. La casilla que queda debajo es el resultado.",
    rules: "Se alternan premio y pérdida. Puedes llevarte el super de 1.500, una caña de 400, un café de 250 o un pan de 150. También puedes no ganar, perder puntos o perder un turno. Los puntos no bajan de 0.",
  },
  scratch: {
    steps: "Arrastra el dedo por la tarjeta hasta descubrir lo que hay debajo.",
    rules: "Entrar gasta 1 turno. Debajo hay puntos de cortesía, no dinero.",
  },
};

function GameHelp({ id }: { id: keyof typeof HELP }) {
  const copy = HELP[id];
  const panelId = `ayuda-${id}`;
  const hint = copy.steps.split(". ")[0] ?? copy.steps;
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceNote, setVoiceNote] = useState("");

  useEffect(() => {
    if (!open) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
    }
  }, [open]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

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
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utter);
  }

  return (
    <div className={"w-full overflow-hidden rounded-2xl border bg-surface text-sm " + (open ? "border-accent/70" : "border-line")}>
      <button
        type="button"
        className="flex min-h-14 w-full items-center gap-3 px-3 text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-sm text-accent" aria-hidden>
          ?
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-paper">Ayuda</span>
          {!open && <span className="block truncate text-xs text-muted">{hint}</span>}
        </span>
        <ChevronDown className={"size-4 shrink-0 text-accent transition-transform " + (open ? "rotate-180" : "")} aria-hidden />
      </button>
      <div id={panelId} className="help-panel" data-open={open} aria-hidden={!open} inert={!open}>
        <div>
          <div className="grid gap-3 border-t border-line px-3 py-3">
            <p>
              <span className="block text-xs tracking-[0.14em] text-accent uppercase">Qué hay que hacer</span>
              <span className="mt-1 block leading-relaxed">{copy.steps}</span>
            </p>
            <p>
              <span className="block text-xs tracking-[0.14em] text-accent uppercase">Normas</span>
              <span className="mt-1 block leading-relaxed text-muted">{copy.rules}</span>
            </p>
            <button type="button" className="h-11 rounded-full border border-line text-paper" onClick={speak}>
              {speaking ? "Parar voz" : "Oír ayuda"}
            </button>
            {voiceNote && <p className="text-xs text-muted">{voiceNote}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScratchGame({ onDone, onExit }: { onDone: (points: number) => void; onExit: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prize = useRef(drawPrize());
  const done = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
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

  function scratch(clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || done.current) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 16) if (data[i] === 0) clear += 1;
    if (clear / (data.length / 16) > 0.42) {
      done.current = true;
      setRevealed(true);
      onDone(prize.current.points);
    }
  }

  return (
    <section className="grid gap-3">
      <GameHelp id="scratch" />
      <p className="text-sm text-muted">Debajo hay puntos de cortesía, no dinero.</p>
      <div className="relative h-36 overflow-hidden rounded-2xl border border-line bg-surface">
        <p className="absolute inset-0 grid place-items-center font-display text-3xl text-paper">
          {prize.current.points > 0 ? `+${formatPts(prize.current.points)}` : "Nada"}
        </p>
        <canvas
          ref={canvasRef}
          width={320}
          height={144}
          className="absolute inset-0 h-full w-full touch-none"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            scratch(event.clientX, event.clientY);
          }}
          onPointerMove={(event) => {
            if (event.buttons > 0) scratch(event.clientX, event.clientY);
          }}
        />
      </div>
      {revealed && <LeaveButton onExit={onExit} />}
    </section>
  );
}

function LeaveButton({ onExit }: { onExit: () => void }) {
  return (
    <button type="button" className="h-12 rounded-full bg-accent font-semibold text-ink" onClick={onExit}>
      Salir
    </button>
  );
}
