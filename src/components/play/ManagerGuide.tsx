import { useMemo, useState } from "react";
import { EVENT_PRIZES, MILESTONES, PRIZE_DRAW, WHEEL_FACE, formatPts, payout, SCORE_BASE, SYMBOLS, catalogCost } from "@/lib/play/content";
import { ledger, managerReport } from "@/lib/play/report";
import { formatPlayDate, hoursStatus, type House, type PlayWindow, type SaleKind, type SaveState } from "@/lib/play/logic";

const CHAPTERS = [
  { id: "01", title: "Jugador" },
  { id: "02", title: "Barra" },
  { id: "03", title: "Reglas" },
  { id: "04", title: "Margen" },
  { id: "05", title: "Checklist" },
] as const;

export function ManagerGuide({
  save,
  onHouse,
  onGrant,
  onClose,
  onReopen,
}: {
  save: SaveState;
  onHouse: (patch: Partial<House>) => void;
  onGrant: (kind: SaleKind) => void;
  onClose: () => void;
  onReopen: () => void;
}) {
  const [chapter, setChapter] = useState<(typeof CHAPTERS)[number]["id"]>("01");
  const [copied, setCopied] = useState(false);
  const [closeAsk, setCloseAsk] = useState(false);
  const house = save.house;
  const money = useMemo(() => ledger(house, save.profiles.length), [house, save.profiles.length]);
  const gate = useMemo(() => hoursStatus(house), [house]);
  const active = save.profiles.find((p) => p.name === save.activeName);

  function setWindow(id: string, patch: Partial<PlayWindow>) {
    onHouse({
      windows: house.windows.map((window) => (window.id === id ? { ...window, ...patch } : window)),
    });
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
    const day = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `informe-pan-y-sal-${day}.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div id="informe" className="grid gap-3 bg-console p-3 text-paper">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="h-11 rounded-full border border-line px-3 text-sm" onClick={() => void copyReport()}>
          {copied ? "Copiado" : "Copiar texto"}
        </button>
        <button type="button" className="h-11 rounded-full border border-line px-3 text-sm" onClick={download}>
          Descargar .md
        </button>
        <button type="button" className="h-11 rounded-full bg-accent px-3 text-sm font-semibold text-ink" onClick={() => window.print()}>
          Imprimir / PDF
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto">
        {CHAPTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              "h-11 shrink-0 border-b-2 px-2 text-sm " +
              (chapter === item.id ? "border-accent text-paper" : "border-transparent text-muted")
            }
            onClick={() => setChapter(item.id)}
          >
            {item.id}. {item.title}
          </button>
        ))}
      </div>

      {chapter === "01" && (
        <section className="grid gap-2 text-sm leading-relaxed">
          <h3 className="text-lg">01. Experiencia del jugador</h3>
          <p>Tablet del local. Alta con nombre. Hasta {house.perPhone} fichas por teléfono en el modelo del Club; aquí cada nombre es una ficha de este aparato.</p>
          <p>Empieza con 0 turnos. La barra anota la consumición: 1 crédito = 1 turno, según la tarifa (burger, copa o cerveza).</p>
          <p>Rodillos: 1 turno por tirada. Quiz, memory, reflejos, ruleta y rasca: 1 turno al entrar. Si sales antes de acabar, no se devuelve.</p>
          <p>Fijar: hasta 2 columnas, y se ve en oro. Tras tres iguales, Fijar se bloquea hasta la tirada siguiente.</p>
          <p>Baja del Club: {house.whatsapp || "WhatsApp sin configurar"} · {house.email || "correo sin configurar"}.</p>
          <p>
            Horario: {gate.headline}. {gate.detail}.
            {house.hoursOn ? " Fuera de franja no hay tirada. La barra sigue cargando turnos." : " El límite está apagado."}
          </p>
        </section>
      )}

      {chapter === "02" && (
        <section className="grid gap-2 text-sm">
          <h3 className="text-lg">02. Barra</h3>
          <p>Jugador activo: {active ? `${active.name} · ${active.credits} turnos` : "ninguno. Que entre en la máquina antes de cargar."}</p>
          <div className="grid gap-2">
            <Grant
              title="Burger"
              detail={`${euro(house.burger)} · +${house.burgerTurns} turnos`}
              onClick={() => onGrant("burger")}
            />
            <Grant
              title="Copa"
              detail={`${euro(house.copa)} · +${house.copaTurns} turnos`}
              onClick={() => onGrant("copa")}
            />
            <Grant
              title="Cerveza / refresco"
              detail={`${euro(house.cerveza)} · +${house.beerTurns} turnos`}
              onClick={() => onGrant("cerveza")}
            />
            <Grant title="Cortesía" detail="0 € · +1 turno, fuera de caja" onClick={() => onGrant("cortesia")} />
          </div>
          <p className="text-muted">La cortesía no suma caja. Burger, copa y cerveza sí, al precio de la tarifa. Los juegos del final se permiten en la pestaña Permisos.</p>
        </section>
      )}

      {chapter === "03" && (
        <section className="grid gap-2 text-sm">
          <h3 className="text-lg">03. Reglas</h3>
          <p>Tabla fija, base {SCORE_BASE}, sin bote. Paga la línea central. Nada el 40%. Super el 5%: 3× Pan y Sal, {formatPts(1500)} puntos.</p>
          <ul className="grid gap-1 tabular-nums">
            {SYMBOLS.map((s) => (
              <li key={s.id}>
                3× {s.name} {formatPts(payout(s.multiplier3))}
                {s.multiplier2 ? ` · par ${formatPts(payout(s.multiplier2))}` : ""}
              </li>
            ))}
          </ul>
          <p>
            Bolsa: {catalogCost().quantity} premios · PVP{" "}
            {catalogCost().pvp.toLocaleString("es-ES", { style: "currency", currency: "EUR" })}
          </p>
          <ul className="grid gap-1 tabular-nums">
            {EVENT_PRIZES.map((prize) => (
              <li key={prize.id}>
                {prize.quantity}× {prize.title} · {euro(prize.unitCostEur)}
              </li>
            ))}
          </ul>
          <ul className="grid gap-1">
            {MILESTONES.map((m) => (
              <li key={m.id}>{m.at} pts · {m.title}</li>
            ))}
          </ul>
          <p>En la frontera de un premio, queda delante quien llegó antes.</p>
          <div className="grid gap-2">
            <h3 className="text-lg">Tabla del resto de juegos</h3>
            <ul className="grid gap-1 tabular-nums">
              {PRIZE_DRAW.map((prize) => (
                <li key={prize.id}>
                  {prize.label} · {prize.weight}% · {prize.points > 0 ? `${formatPts(prize.points)} pts` : "nada"}
                </li>
              ))}
            </ul>
            <h3 className="text-lg">Ruleta</h3>
            <p className="text-muted">Ocho porciones iguales, alternando premio y pérdida.</p>
            <ul className="grid gap-1 tabular-nums">
              {WHEEL_FACE.map((slice) => (
                <li key={slice.id}>
                  {slice.label} · {slice.loseTurn ? "−1 turno" : slice.points > 0 ? `+${formatPts(slice.points)}` : slice.points < 0 ? `${slice.points}` : "nada"}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {chapter === "04" && (
        <section className="grid gap-2 text-sm">
          <h3 className="text-lg">04. Margen</h3>
          <p className="text-muted">
            {money.source === "caja" ? "Caja de este aparato." : `Simulación sobre ${money.players} plazas, como en el panel original.`}
            {" "}Coste real = efectivo a la cara + PVP de casa × COGS. ROI = beneficio / ese coste.
          </p>
          <div className="grid grid-cols-3 gap-2">
            <Price label="Hamburguesa €" value={house.burger} onChange={(burger) => onHouse({ burger })} />
            <Price label="Copa €" value={house.copa} onChange={(copa) => onHouse({ copa })} />
            <Price label="Refresco €" value={house.cerveza} onChange={(cerveza) => onHouse({ cerveza })} />
            <Price label="Turnos burger" value={house.burgerTurns} onChange={(burgerTurns) => onHouse({ burgerTurns })} />
            <Price label="Turnos copa" value={house.copaTurns} onChange={(copaTurns) => onHouse({ copaTurns })} />
            <Price label="Turnos cerveza" value={house.beerTurns} onChange={(beerTurns) => onHouse({ beerTurns })} />
            <Price label="Margen %" value={house.marginPct} onChange={(marginPct) => onHouse({ marginPct })} />
            <Price label="COGS casa %" value={house.cogsPct} onChange={(cogsPct) => onHouse({ cogsPct })} />
            <Price label="Aforo" value={house.capacity} onChange={(capacity) => onHouse({ capacity })} />
          </div>
          <dl className="grid grid-cols-2 gap-y-1 tabular-nums">
            <dt>Ingreso</dt><dd className="text-right">{euro(money.income)}</dd>
            <dt>Turnos de caja</dt><dd className="text-right">{money.credits}</dd>
            <dt>Coste real premios</dt><dd className="text-right">{euro(money.prizeCost)}</dd>
            <dt>Beneficio neto</dt><dd className="text-right">{euro(money.net)}</dd>
            <dt>ROI premios</dt><dd className="text-right">{money.roi} %</dd>
            <dt>Equilibrio</dt><dd className="text-right">{euro(money.breakEven)} / jugador</dd>
          </dl>
        </section>
      )}

      {chapter === "05" && (
        <section className="grid gap-2 text-sm leading-relaxed">
          <h3 className="text-lg">05. Checklist</h3>
          <p>Antes: PIN, precios, aforo, franjas de juego, WhatsApp y correo de baja, premios.</p>
          <p>En servicio: validar el turno delante del cliente. No apuntar una cortesía como venta.</p>
          <p>Al cerrar: el reparto queda fijado por puntos. Quien llegó antes desempata.</p>
          {save.closedAt ? (
            <div className="grid gap-2 border border-line bg-console-2 p-3">
              <p>Reparto cerrado. Ya no se juega hasta reabrir.</p>
              <ul className="grid gap-1">
                {save.awards.map((award, index) => (
                  <li key={award.name}>
                    {index + 1}. {award.name} · {formatPts(award.points)} · {award.prize}
                  </li>
                ))}
                {save.awards.length === 0 && <li>No había jugadores.</li>}
              </ul>
              <button type="button" className="h-11 border border-line text-sm" onClick={onReopen}>
                Reabrir la mesa
              </button>
            </div>
          ) : closeAsk ? (
            <div className="grid gap-2 border border-line bg-console-2 p-3">
              <p>Se reparte la bolsa según los puntos de ahora. Después no entran más puntos hasta reabrir.</p>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="h-11 border border-line text-sm" onClick={() => setCloseAsk(false)}>
                  Cancelar
                </button>
                <button
                  type="button"
                  className="h-11 bg-accent font-semibold text-ink"
                  onClick={() => {
                    setCloseAsk(false);
                    onClose();
                  }}
                >
                  Repartir
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="h-11 border border-accent text-sm text-accent" onClick={() => setCloseAsk(true)}>
              Cerrar y repartir
            </button>
          )}
          <div className="grid gap-2 border border-line bg-console-2 p-3">
            <div className="flex items-center justify-between gap-3">
              <p>Horario de juego</p>
              <button
                type="button"
                className={"h-11 rounded-full border px-3 text-sm " + (house.hoursOn ? "border-accent text-accent" : "border-line text-muted")}
                onClick={() => onHouse({ hoursOn: !house.hoursOn })}
              >
                {house.hoursOn ? "Franjas activas" : "Sin límite"}
              </button>
            </div>
            <p className="text-muted">
              {gate.headline}. {gate.detail}.
            </p>
            <label className="grid gap-1 text-muted">
              Día
              <input
                type="date"
                className="h-11 border border-line bg-console px-2 text-paper"
                value={house.playDate}
                onChange={(e) => onHouse({ playDate: e.target.value })}
              />
            </label>
            {house.playDate && (
              <button type="button" className="h-11 text-left text-sm text-muted" onClick={() => onHouse({ playDate: "" })}>
                Quitar el día ({formatPlayDate(house.playDate)}) y valer todos los días
              </button>
            )}
            {house.windows.map((window) => (
              <div key={window.id} className="grid gap-2 border border-line p-2">
                <div className="flex gap-2">
                  <input
                    className="h-11 min-w-0 flex-1 border border-line bg-console px-2 text-paper"
                    value={window.label}
                    maxLength={24}
                    aria-label="Nombre de la franja"
                    onChange={(e) => setWindow(window.id, { label: e.target.value })}
                  />
                  <button
                    type="button"
                    className="h-11 shrink-0 border border-line px-3 text-sm"
                    onClick={() => onHouse({ windows: house.windows.filter((item) => item.id !== window.id) })}
                  >
                    Quitar
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="grid gap-1 text-xs text-muted">
                    Desde
                    <input
                      type="time"
                      className="h-11 border border-line bg-console px-2 text-base text-paper"
                      value={window.start}
                      onChange={(e) => setWindow(window.id, { start: e.target.value.slice(0, 5) })}
                    />
                  </label>
                  <label className="grid gap-1 text-xs text-muted">
                    Hasta
                    <input
                      type="time"
                      className="h-11 border border-line bg-console px-2 text-base text-paper"
                      value={window.end}
                      onChange={(e) => setWindow(window.id, { end: e.target.value.slice(0, 5) })}
                    />
                  </label>
                </div>
              </div>
            ))}
            {house.windows.length < 6 && (
              <button
                type="button"
                className="h-11 border border-line text-sm"
                onClick={() =>
                  onHouse({
                    windows: [
                      ...house.windows,
                      { id: `franja-${Date.now()}`, label: "Franja", start: "18:00", end: "20:00" },
                    ],
                  })
                }
              >
                Añadir franja
              </button>
            )}
            <p className="text-muted">Si «hasta» es anterior a «desde», la franja cruza la medianoche. El cierre no entra en el minuto final.</p>
          </div>
          <label className="grid gap-1 text-muted">
            WhatsApp de baja
            <input className="h-11 border border-line bg-console-2 px-2 text-paper" value={house.whatsapp} onChange={(e) => onHouse({ whatsapp: e.target.value })} />
          </label>
          <label className="grid gap-1 text-muted">
            Correo de baja
            <input className="h-11 border border-line bg-console-2 px-2 text-paper" value={house.email} onChange={(e) => onHouse({ email: e.target.value })} />
          </label>
        </section>
      )}
    </div>
  );
}

function euro(n: number): string {
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

function Grant({ title, detail, onClick }: { title: string; detail: string; onClick: () => void }) {
  return (
    <button type="button" className="flex h-14 items-center justify-between border border-line bg-console-2 px-3 text-left" onClick={onClick}>
      <span>{title}</span>
      <span className="text-accent">{detail}</span>
    </button>
  );
}

function Price({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return (
    <label className="grid gap-1 text-xs text-muted">
      {label}
      <input
        inputMode="decimal"
        className="h-11 border border-line bg-console-2 px-2 text-base text-paper tabular-nums"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
      />
    </label>
  );
}
