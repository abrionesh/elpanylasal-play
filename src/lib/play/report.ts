import { catalogCost, EVENT_PRIZES, EXTRA_GAMES, formatPts, GAMES, MILESTONES, payout, PRIZE_DRAW, SCORE_BASE, SYMBOLS, WHEEL_FACE } from "./content";
import type { House, SaveState } from "./logic";
import { projectedPrize, ranked, formatSchedule, hoursStatus } from "./logic";

/** Medias del panel original cuando aún no hay caja: 0,4 burger, 0,6 copa, 1,2 cerveza. */
const SIM = { burger: 0.4, copa: 0.6, cerveza: 1.2, returnRate: 0.45, visitMargin: 18 };

export interface Ledger {
  source: "caja" | "simulacion";
  income: number;
  credits: number;
  players: number;
  grossMargin: number;
  prizePvp: number;
  prizeCost: number;
  cashCost: number;
  housePvp: number;
  net: number;
  roi: number;
  salesRoi: number;
  breakEven: number;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function ledger(house: House, players: number): Ledger {
  const recordedIncome =
    house.soldBurger * house.burger + house.soldCopa * house.copa + house.soldBeer * house.cerveza;
  const credits =
    house.soldBurger * house.burgerTurns + house.soldCopa * house.copaTurns + house.soldBeer * house.beerTurns;
  const catalog = catalogCost();
  const prizeCost = round2(catalog.cash + catalog.house * (house.cogsPct / 100));
  const recorded = recordedIncome > 0;
  const headcount = recorded ? Math.max(players, 1) : Math.max(players, house.capacity, 1);
  const sales = recorded
    ? recordedIncome
    : headcount * (SIM.burger * house.burger + SIM.copa * house.copa + SIM.cerveza * house.cerveza);
  const marginRatio = Math.max(0.05, house.marginPct / 100);
  const returnQty = EVENT_PRIZES.filter((prize) => prize.rewardType === "return").reduce(
    (sum, prize) => sum + prize.quantity,
    0,
  );
  const returnMargin = recorded ? 0 : Math.round(returnQty * SIM.returnRate) * SIM.visitMargin;
  const returnSales = recorded ? 0 : returnMargin / marginRatio;
  const totalSales = sales + returnSales;
  const gross = sales * marginRatio + returnMargin;
  const net = gross - prizeCost;
  const roi = prizeCost > 0 ? Math.round((net / prizeCost) * 100) : 0;
  const salesRoi = totalSales > 0 ? Math.round((net / totalSales) * 1000) / 10 : 0;
  const breakEven =
    headcount > 0 ? round2(Math.max(0, prizeCost - returnMargin) / marginRatio / headcount) : 0;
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
    breakEven,
  };
}

function euro(n: number): string {
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

export function managerReport(save: SaveState, now = new Date()): string {
  const house = save.house;
  const money = ledger(house, save.profiles.length);
  const mesa = ranked(save);
  const catalog = catalogCost();
  const lines = [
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
    `| Hamburguesa | ${euro(house.burger)} | +${house.burgerTurns} |`,
    `| Copa | ${euro(house.copa)} | +${house.copaTurns} |`,
    `| Refresco | ${euro(house.cerveza)} | +${house.beerTurns} |`,
    `| Cortesía | ${euro(0)} | +1, fuera de caja |`,
    ``,
    `1 crédito = 1 turno. Rodillos gasta 1 por tirada. Quiz, memory, reflejos, ruleta y rasca gastan 1 al entrar, y solo si la barra los tiene permitidos. Se empieza en 0. Esta copia no cobra con tarjeta: la barra anota la consumición.`,
    `Juegos al final: ${
      EXTRA_GAMES.filter((id) => house.gamesOn.includes(id))
        .map((id) => GAMES.find((game) => game.id === id)?.name)
        .filter(Boolean)
        .join(", ") || "ninguno"
    }.`,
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
    `La cortesía no entra en la caja. Hamburguesa, copa y refresco sí, al precio de la tarifa.`,
    ``,
    `## 03. Reglas y puntuación`,
    ``,
    `Tabla fija, sin bote creciente. Base igualada: ${SCORE_BASE} puntos. Paga la línea central. Sin combinación no hay puntos. Los puntos se acumulan, también por encima del premio de 3× Pan y Sal.`,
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
    `## Bolsa del evento (${catalog.quantity} premios · PVP ${euro(catalog.pvp)})`,
    ``,
    `| Premio | Tipo | Cantidad | PVP | Caduca |`,
    `| --- | --- | ---: | ---: | ---: |`,
    ...EVENT_PRIZES.map(
      (prize) =>
        `| ${prize.title} | ${prize.kind === "efectivo" ? "Efectivo" : "Casa"} | ${prize.quantity} | ${euro(prize.unitCostEur)} | ${prize.expiryDays} días |`,
    ),
    ``,
    `Efectivo y lotería a valor facial (${euro(catalog.cash)}). Premios de casa a PVP ${euro(catalog.house)}, coste real al ${house.cogsPct} % de ese PVP.`,
    ``,
    `## 04. Rentabilidad`,
    ``,
    money.source === "caja"
      ? `Escenario: caja real de este aparato.`
      : `Escenario: simulación sobre ${money.players} plazas (0,4 burger, 0,6 copa y 1,2 cerveza por persona) más el retorno de premios de casa.`,
    `Margen bruto de barra: ${house.marginPct} %.`,
    `Coste real de premios = efectivo a la cara + PVP de casa × ${house.cogsPct} %.`,
    `Beneficio neto = margen bruto − coste real.`,
    `ROI % = beneficio neto / coste real de premios.`,
    `Equilibrio = consumo medio por jugador que cubre ese coste.`,
    ``,
    `| Concepto | Cifra |`,
    `| --- | ---: |`,
    `| Hamburguesas anotadas | ${house.soldBurger} |`,
    `| Copas | ${house.soldCopa} |`,
    `| Refrescos | ${house.soldBeer} |`,
    `| Turnos de caja | ${money.credits} |`,
    `| Ingreso considerado | ${euro(money.income)} |`,
    `| PVP de la bolsa | ${euro(money.prizePvp)} |`,
    `| Coste real de premios | ${euro(money.prizeCost)} |`,
    `| Margen bruto | ${euro(money.grossMargin)} |`,
    `| Beneficio neto | ${euro(money.net)} |`,
    `| ROI sobre premios | ${money.roi} % |`,
    `| Rentabilidad sobre ventas | ${money.salesRoi.toFixed(1)} % |`,
    `| Equilibrio | ${euro(money.breakEven)} / jugador |`,
    ``,
    `## 05. Checklist del día`,
    ``,
    `- Antes de abrir: PIN de barra, tarifas, aforo, canales de baja y la bolsa de 40.`,
    `- En servicio: validar la consumición delante del cliente y no cargar cortesía como venta.`,
    `- Al cerrar: el reparto sigue el orden de puntos (quien llegó antes desempata) y queda congelado.`,
    ``,
    `## Mesa de este dispositivo`,
    ``,
    ...(save.closedAt
      ? [`Reparto cerrado.`, ...save.awards.map((award, i) => `${i + 1}. ${award.name} · ${award.points} pts · ${award.prize}`)]
      : mesa.length
        ? mesa.map(
            (p, i) =>
              `${i + 1}. ${p.name} · ${p.points} pts · ${projectedPrize(i + 1)} · ${p.credits} turnos · ${p.turns} tiradas`,
          )
        : [`Sin jugadores.`]),
    ``,
  ];
  return lines.join("\n");
}
