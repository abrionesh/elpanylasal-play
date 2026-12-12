import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Gift,
  ShieldCheck,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ManagerGuide } from "@/components/play/ManagerGuide";
import { EVENT_PRIZES, EXTRA_GAMES, GAMES, MILESTONES, SCORE_BASE, SYMBOLS, catalogCost, formatPts, payout, type GameId } from "@/lib/play/content";
import {
  activeProfile,
  allCoupons,
  bankPoints,
  closeRanking,
  EMPTY_SAVE,
  grantTurn,
  hoursStatus,
  formatPlayDate,
  loadSave,
  patchHouse,
  playSpin,
  projectedPrize,
  ranked,
  redeemCoupon,
  registerPlayer,
  reopenRanking,
  resetDemo,
  revokePlayer,
  settleWheel,
  spendTurn,
  writeSave,
  clubExport,
  mayPlay,
  type House,
  type SaleKind,
  type SaveState,
} from "@/lib/play/logic";
import { tone, unlockAudio } from "@/lib/play/sound";
import { MemoryGame, QuizGame, ReflexGame, ScratchGame, SlotGame, WheelGame } from "./games";

type View = "home" | "about" | "ranking" | "ficha" | "coupons" | "staff" | "tabla" | GameId;

export function PlayApp() {
  const [save, setSave] = useState<SaveState>(EMPTY_SAVE);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>("home");
  const [draft, setDraft] = useState("");
  const [phone, setPhone] = useState("");
  const [consentPlay, setConsentPlay] = useState(false);
  const [consentClub, setConsentClub] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [revokeAsk, setRevokeAsk] = useState(false);
  const [notice, setNotice] = useState("");
  const [staffOpen, setStaffOpen] = useState(false);
  const [pinDraft, setPinDraft] = useState("");
  const [pinError, setPinError] = useState("");
  const [staffTab, setStaffTab] = useState<"club" | "permisos" | "guia" | "canje">("permisos");
  const [switchOpen, setSwitchOpen] = useState(false);
  const [resetAsk, setResetAsk] = useState(false);
  const [resetNote, setResetNote] = useState("");
  const [now, setNow] = useState(() => new Date());
  const [flash, setFlash] = useState<{ amount: string; title: string; kicker: string; key: number } | null>(null);
  const [installEvent, setInstallEvent] = useState<Event & { prompt: () => Promise<void> } | null>(null);
  const flashTimer = useRef(0);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as Event & { prompt: () => Promise<void> });
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  useEffect(() => {
    const loaded = loadSave();
    setSave(loaded);
    setDraft(loaded.activeName);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeSave(save);
  }, [save, ready]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const profile = activeProfile(save);
  const board = useMemo(() => ranked(save), [save]);
  const standings = useMemo(
    () =>
      save.closedAt
        ? save.awards.map((award) => ({ name: award.name, points: award.points, prize: award.prize }))
        : board.map((row, index) => ({ name: row.name, points: row.points, prize: projectedPrize(index + 1) })),
    [save.closedAt, save.awards, board],
  );
  const coupons = profile?.coupons ?? [];
  const place = profile ? standings.findIndex((row) => row.name === profile.name) + 1 : 0;
  const gate = useMemo(() => hoursStatus(save.house, now), [save.house, now]);

  const commit = useCallback((next: SaveState) => setSave(next), []);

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

  function revoke(name: string) {
    commit(revokePlayer(save, name));
    setRevokeAsk(false);
    setJoinOpen(false);
    setConsentPlay(false);
    setConsentClub(false);
    setPhone("");
    setNotice("Revocado. El teléfono se ha borrado y ya no está en el club.");
  }

  function openFicha(name: string) {
    commit({ ...save, activeName: name });
    setDraft(name);
    setSwitchOpen(false);
    setNotice("");
    setView("ficha");
  }

  function buy(kind: Exclude<SaleKind, "cortesia">) {
    if (!profile) return;
    const before = profile.credits;
    const next = grantTurn(save, kind, profile.name);
    const after = next.profiles.find((row) => row.name === profile.name)?.credits ?? before;
    commit(next);
    const label = kind === "burger" ? "Burger" : kind === "copa" ? "Copa" : "Cerveza";
    setNotice(`+${after - before} turnos · ${label}`);
  }

  function openGame(id: GameId) {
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

  function showPrize(amount: string, title: string, kicker: string) {
    window.clearTimeout(flashTimer.current);
    setFlash({ amount, title, kicker, key: Date.now() });
    if (kicker === "En la bolsa" && save.soundOn) tone(740, 90, 0.05);
    flashTimer.current = window.setTimeout(() => setFlash(null), 2400);
  }

  function showBag(next: SaveState, gained: number) {
    const place = ranked(next).findIndex((row) => row.name === next.activeName) + 1;
    const title = next.closedAt
      ? (next.awards.find((award) => award.name === next.activeName)?.prize ?? "Fuera de la bolsa")
      : projectedPrize(place);
    const item = EVENT_PRIZES.find((prize) => prize.title === title);
    const kicker = `Puesto ${place || "—"} · +${formatPts(gained)} pts`;
    if (!item) {
      showPrize("0", "Fuera de la bolsa", kicker);
      return;
    }
    showPrize(String(item.quantity), item.title, kicker);
  }

  function finishSession(points: number) {
    const next = bankPoints(save, points);
    setSave(next);
    if (save.soundOn) tone(620, 140);
    setNotice(points > 0 ? `+${points} puntos de cortesía` : "Sin puntos esta vez");
    if (points > 0) showBag(next, points);
  }

  function finishWheel(points: number, _label: string, loseTurn?: boolean) {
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
    commit(resetDemo(save));
    setDraft("");
    setSwitchOpen(false);
    setResetAsk(false);
    setNotice("");
    setResetNote("Demo vacía. El PIN y las tarifas siguen.");
  }

  function enterStaff() {
    if (!save.staffPin) {
      if (!/^\d{4}$/.test(pinDraft)) {
        setPinError("Elige un PIN de 4 cifras. No viene puesto de fábrica.");
        return;
      }
      commit({ ...save, staffPin: pinDraft });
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

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col overflow-x-clip px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))] md:px-8">
      <header className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.16em] text-accent uppercase">ConfIA360 Play</p>
          <h1 className="text-xl leading-none text-paper">El Pan y la Sal</h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label={save.soundOn ? "Silenciar" : "Activar sonido"}
          className="grid size-11 place-items-center rounded-full border border-line text-paper"
          onClick={() => {
            unlockAudio();
            commit({ ...save, soundOn: !save.soundOn });
          }}
        >
          {save.soundOn ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
        </button>
        {installEvent && (
          <button
            type="button"
            className="h-11 rounded-full border border-accent px-3 text-sm text-accent"
            onClick={() => {
              void installEvent.prompt();
              setInstallEvent(null);
            }}
          >
            Instalar
          </button>
        )}
        </div>
      </header>

      <div className={view === "home" ? "w-full" : "mx-auto w-full max-w-lg"}>
      {view !== "home" && (
        <button
          type="button"
          className="mb-4 inline-flex h-11 items-center gap-2 text-sm text-muted"
          onClick={() => {
            setView("home");
            if (view === "staff") setStaffOpen(false);
          }}
        >
          <ArrowLeft className="size-4" />
          Volver
        </button>
      )}
      {view !== "home" && notice && <p className="mb-3 text-sm text-accent">{notice}</p>}

      {view === "home" && (
        <div className="grid gap-6 md:grid-cols-[minmax(0,32rem)_minmax(16rem,1fr)] md:items-start">
          <div className="grid gap-3">
          {mayPlay(profile) && !joinOpen ? (
            <section className="grid gap-2">
              <button
                type="button"
                className="flex h-12 items-center justify-between rounded-2xl border border-accent bg-surface px-3"
                onClick={() => setSwitchOpen((open) => !open)}
                aria-expanded={switchOpen}
              >
                <span>Jugador · {profile?.name}</span>
                <span className="font-semibold text-accent">{switchOpen ? "Cerrar" : "Cambiar"}</span>
              </button>
              {switchOpen && (
                <div className="grid gap-2">
                  {save.profiles.filter((row) => row.club).map((row) => (
                    <button
                      key={row.name}
                      type="button"
                      className="flex h-12 items-center justify-between rounded-2xl border border-line px-3 text-left"
                      onClick={() => {
                        commit({ ...save, activeName: row.name });
                        setDraft(row.name);
                        setSwitchOpen(false);
                      }}
                    >
                      <span>{row.name}</span>
                      <span className="text-muted">{row.credits} turnos</span>
                    </button>
                  ))}
                  <button type="button" className="h-12 rounded-2xl border border-line text-sm" onClick={() => { setJoinOpen(true); setDraft(""); setSwitchOpen(false); }}>
                    Otro cliente
                  </button>
                  {!revokeAsk ? (
                    <button type="button" className="h-11 text-left text-sm text-muted" onClick={() => setRevokeAsk(true)}>
                      Revocar datos y salir del club
                    </button>
                  ) : (
                    <button type="button" className="h-12 rounded-2xl border border-accent text-sm text-accent" onClick={() => profile && revoke(profile.name)}>
                      Sí, borrar teléfono y salir del club
                    </button>
                  )}
                </div>
              )}
            </section>
          ) : (
            <JoinCard
              name={draft}
              phone={phone}
              consentPlay={consentPlay}
              consentClub={consentClub}
              onName={setDraft}
              onPhone={setPhone}
              onConsentPlay={setConsentPlay}
              onConsentClub={setConsentClub}
              onJoin={join}
              onCancel={mayPlay(profile) ? () => setJoinOpen(false) : undefined}
              notice={notice}
            />
          )}

          {gate.limited && (
            <p className={"rounded-2xl border px-3 py-2 text-sm " + (gate.open ? "border-line text-paper" : "border-accent text-accent")}>
              {gate.headline}. {gate.detail}.
            </p>
          )}
          {mayPlay(profile) && !joinOpen && notice && <p className="text-sm text-accent">{notice}</p>}

          <SlotGame
            sound={save.soundOn}
            locked={!mayPlay(profile)}
            closed={!gate.open || save.closedAt != null}
            blockedLabel={save.closedAt ? "Reparto cerrado" : undefined}
            eventLabel={save.house.playDate ? `Evento ${formatPlayDate(save.house.playDate)}` : "Evento del local"}
            name={profile?.name ?? ""}
            code={profile?.code ?? "JUG----"}
            points={profile?.points ?? 0}
            credits={profile?.credits ?? 0}
            turns={profile?.turns ?? 0}
            rank={place}
            total={board.length}
            prize={place ? (standings[place - 1]?.prize ?? "Fuera de la bolsa") : "Entra para optar"}
            onSpin={(points) => {
              const next = playSpin(save, points);
              if (next === save) return;
              commit(next);
              if (points > 0) showBag(next, points);
            }}
            onTable={() => setView("tabla")}
            onBuy={() => {
              if (!ensureName()) return;
              setNotice("");
              setView("ficha");
            }}
          />

          </div>
          <div className="grid content-start gap-3">
          {save.closedAt != null && (
            <p className="rounded-2xl border border-accent px-3 py-2 text-sm text-accent">
              Reparto cerrado. Los premios siguen el orden de puntos.
            </p>
          )}

          <section className="grid gap-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-paper">Ranking</h2>
              {standings.length > 5 && (
                <button type="button" className="h-11 text-sm text-accent" onClick={() => setView("ranking")}>
                  Ver todos
                </button>
              )}
            </div>
            {standings.length === 0 && <p className="text-sm text-muted">Aún no hay puntuación. Entra y juega.</p>}
            {standings.slice(0, 5).map((row, i) => (
              <RankRow
                key={row.name}
                place={i + 1}
                name={row.name}
                points={row.points}
                prize={row.prize}
                active={row.name === profile?.name}
                onOpen={() => openFicha(row.name)}
              />
            ))}
          </section>

          {GAMES.some((game) => game.id !== "slot" && save.house.gamesOn.includes(game.id)) && (
            <section className="grid grid-cols-2 gap-2">
              <h2 className="col-span-2 text-lg text-paper">Más juegos</h2>
              {GAMES.filter((game) => game.id !== "slot" && save.house.gamesOn.includes(game.id)).map((game) => (
                <button
                  key={game.id}
                  type="button"
                  className="min-h-16 rounded-2xl border border-line bg-surface px-3 py-2 text-left"
                  onClick={() => openGame(game.id)}
                >
                  <span className="block text-sm text-paper">{game.name}</span>
                  <span className="block text-xs text-muted">{game.kicker} · 1 turno</span>
                </button>
              ))}
            </section>
          )}

          <nav className="grid grid-cols-3 gap-2">
            <button type="button" className="flex h-12 items-center justify-center gap-1 rounded-full border border-line text-sm" onClick={() => setView("ranking")}>
              <Trophy className="size-4" /> Ranking
            </button>
            <button type="button" className="flex h-12 items-center justify-center gap-1 rounded-full border border-line text-sm" onClick={() => setView("coupons")}>
              <Gift className="size-4" /> Vales
            </button>
            <button type="button" className="flex h-12 items-center justify-center gap-1 rounded-full border border-line text-sm" onClick={() => setView("about")}>
              <Sparkles className="size-4" /> Gratis
            </button>
          </nav>

          <button
            type="button"
            className="h-11 text-sm text-muted"
            onClick={() => {
              setStaffOpen(false);
              setPinError("");
              setView("staff");
            }}
          >
            <ShieldCheck className="mr-1 inline size-4" />
            Barra y guía
          </button>
          </div>
        </div>
      )}

      {view === "quiz" && <QuizGame sound={save.soundOn} onDone={finishSession} onExit={() => setView("home")} />}
      {view === "memory" && <MemoryGame onDone={finishSession} onExit={() => setView("home")} />}
      {view === "reflex" && <ReflexGame onDone={finishSession} onExit={() => setView("home")} />}
      {view === "wheel" && (
        <WheelGame sound={save.soundOn} onDone={finishWheel} onExit={() => setView("home")} />
      )}
      {view === "scratch" && <ScratchGame onDone={finishSession} onExit={() => setView("home")} />}

      {view === "ranking" && (
        <section className="grid gap-2">
          <h2 className="font-display text-2xl">Ranking</h2>
          <p className="text-sm text-muted">
            {save.closedAt ? "Reparto cerrado por puntuación." : "Puntos de este aparato. Toca un nombre para abrir su ficha y comprar turnos."}
          </p>
          {standings.length === 0 && <p className="text-sm text-muted">Aún no hay nombres.</p>}
          {standings.map((row, i) => (
            <RankRow
              key={row.name}
              place={i + 1}
              name={row.name}
              points={row.points}
              prize={row.prize}
              active={row.name === profile?.name}
              onOpen={() => openFicha(row.name)}
            />
          ))}
        </section>
      )}

      {view === "ficha" && profile && (
        <section className="grid gap-3">
          <h2 className="font-display text-2xl">{profile.name}</h2>
          <p className="font-mono text-sm text-muted">{profile.code}{profile.phone ? ` · ${profile.phone}` : ""}</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-accent/60 bg-surface px-3 py-2">
              <p className="text-xs text-accent">Puntos</p>
              <p className="text-2xl font-semibold text-accent">{formatPts(profile.points)}</p>
              <p className="text-xs text-muted">Puesto {place || "—"} · {place ? (standings[place - 1]?.prize ?? "Fuera de la bolsa") : "Sin puesto"}</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface px-3 py-2">
              <p className="text-xs text-muted">Turnos</p>
              <p className="text-2xl font-semibold">{profile.credits}</p>
              <p className="text-xs text-muted">{profile.turns} tiradas</p>
            </div>
          </div>
          <div>
            <h3 className="text-lg text-paper">Comprar turnos</h3>
            <p className="mt-1 text-sm text-muted">
              Elige la consumición. Los turnos entran al momento y la venta queda en la caja de este aparato. No hay cobro con tarjeta.
            </p>
          </div>
          <div className="grid gap-2">
            <BuyTurn name="Burger" price={save.house.burger} turns={save.house.burgerTurns} onClick={() => buy("burger")} />
            <BuyTurn name="Copa" price={save.house.copa} turns={save.house.copaTurns} onClick={() => buy("copa")} />
            <BuyTurn name="Cerveza / refresco" price={save.house.cerveza} turns={save.house.beerTurns} onClick={() => buy("cerveza")} />
          </div>
          {notice && <p className="text-sm text-accent">{notice}</p>}
          {!revokeAsk ? (
            <button type="button" className="h-11 text-left text-sm text-muted" onClick={() => setRevokeAsk(true)}>
              Revocar datos y salir del club
            </button>
          ) : (
            <button type="button" className="h-12 rounded-2xl border border-accent text-sm text-accent" onClick={() => revoke(profile.name)}>
              Sí, borrar teléfono y salir del club
            </button>
          )}
          <button type="button" className="h-12 rounded-full bg-accent font-semibold text-ink" onClick={() => setView("home")}>
            Volver a jugar
          </button>
        </section>
      )}

      {view === "coupons" && (
        <section className="grid gap-3">
          <h2 className="font-display text-2xl">Vales de cortesía</h2>
          <p className="text-sm text-muted">No son dinero. Se enseñan en barra y se marcan una vez.</p>
          {coupons.length === 0 && <p className="text-sm text-muted">Sigue jugando. La primera cortesía llega a 500 puntos.</p>}
          {coupons.map((coupon) => (
            <article key={coupon.id} className="rounded-card border border-line bg-paper p-4 text-ink">
              <p className="text-xs tracking-wide uppercase">{coupon.redeemedAt ? "Canjeado" : "Pendiente"}</p>
              <h3 className="font-display text-2xl">{coupon.title}</h3>
              <p className="mt-1 font-mono text-sm">{coupon.code}</p>
              <p className="mt-2 text-sm">{coupon.note}</p>
            </article>
          ))}
        </section>
      )}

      {view === "tabla" && <PrizeTable house={save.house} onPrize={(amount, title) => showPrize(amount, title, "En la bolsa")} />}

      {view === "about" && (
        <section className="grid gap-3 text-sm leading-relaxed text-muted">
          <h2 className="font-display text-2xl text-paper">Por qué es gratuita</h2>
          <p>
            Juegas sin tarjeta y sin apostar. Los puntos no son dinero. La barra anota la consumición
            (burger, copa o cerveza) y carga los turnos en este aparato. Las cortesías de puntos
            salen de la casa y solo si el local las acepta.
          </p>
          <p>
            Esta publicación no sustituye el piloto privado del evento: allí el resultado lo decide el
            servidor, hay cupo, varias tablets y canje entre dispositivos. Eso necesita el backend del local
            y no puede publicarse aquí como torneo en vivo gratuito.
          </p>
          <p>Lo que sí guardamos se queda en este aparato. Nadie más ve tu nombre.</p>
          <ul className="grid gap-1">
            {MILESTONES.map((m) => (
              <li key={m.id}>
                {m.at.toLocaleString("es-ES")} pts · {m.title}
              </li>
            ))}
          </ul>
        </section>
      )}

      {view === "staff" && (
        <section className="grid gap-3">
          <h2 className="font-display text-2xl">Barra</h2>
          {!staffOpen && (
            <>
              <p className="text-sm text-muted">
                {save.staffPin
                  ? "PIN de este dispositivo. No está publicado."
                  : "Primera vez: crea un PIN de 4 cifras. No hay uno por defecto."}
              </p>
              <input
                inputMode="numeric"
                maxLength={4}
                value={pinDraft}
                onChange={(e) => setPinDraft(e.target.value.replace(/\D/g, "").slice(0, 4))}
                className="h-12 rounded-2xl border border-line bg-surface px-3 tracking-[0.4em] text-paper"
                aria-label="PIN de barra"
              />
              {pinError && <p className="text-sm text-accent-soft">{pinError}</p>}
              <button type="button" className="h-12 rounded-full bg-accent font-semibold text-ink" onClick={enterStaff}>
                {save.staffPin ? "Abrir canje" : "Guardar PIN"}
              </button>
            </>
          )}
          {staffOpen && (
            <>
              <div className="grid grid-cols-4 gap-2">
                <button type="button" className={"h-11 rounded-full border text-sm " + (staffTab === "club" ? "border-accent text-accent" : "border-line")} onClick={() => setStaffTab("club")}>
                  Club
                </button>
                <button type="button" className={"h-11 rounded-full border text-sm " + (staffTab === "permisos" ? "border-accent text-accent" : "border-line")} onClick={() => setStaffTab("permisos")}>
                  Juegos
                </button>
                <button type="button" className={"h-11 rounded-full border text-sm " + (staffTab === "guia" ? "border-accent text-accent" : "border-line")} onClick={() => setStaffTab("guia")}>
                  Guía
                </button>
                <button type="button" className={"h-11 rounded-full border text-sm " + (staffTab === "canje" ? "border-accent text-accent" : "border-line")} onClick={() => setStaffTab("canje")}>
                  Canje
                </button>
              </div>
              {staffTab === "club" && <ClubList save={save} onRevoke={revoke} onCopied={() => setNotice("Lista del club copiada.")} />}
              {staffTab === "permisos" && (
                <section className="grid gap-2">
                  <h3 className="text-lg text-paper">Permisos de juegos</h3>
                  <p className="text-sm text-muted">Los rodillos siempre están. Lo que actives aparece al final de la pantalla y gasta 1 turno.</p>
                  <div className="flex h-14 items-center justify-between rounded-2xl border border-line bg-surface px-3">
                    <span>Rodillos</span>
                    <span className="text-sm text-muted">Siempre</span>
                  </div>
                  {GAMES.filter((game) => game.id !== "slot").map((game) => {
                    const on = save.house.gamesOn.includes(game.id);
                    return (
                      <button
                        key={game.id}
                        type="button"
                        aria-pressed={on}
                        className={"flex h-14 items-center justify-between rounded-2xl border px-3 text-left " + (on ? "border-accent bg-surface" : "border-line")}
                        onClick={() =>
                          commit(
                            patchHouse(save, {
                              gamesOn: on
                                ? save.house.gamesOn.filter((id) => id !== game.id)
                                : [...save.house.gamesOn, game.id],
                            }),
                          )
                        }
                      >
                        <span>
                          <span className="block text-paper">{game.name}</span>
                          <span className="block text-xs text-muted">{game.kicker}</span>
                        </span>
                        <span className={on ? "text-sm text-accent" : "text-sm text-muted"}>{on ? "Permitido" : "Apagado"}</span>
                      </button>
                    );
                  })}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      className="h-11 rounded-full border border-line text-sm"
                      onClick={() => commit(patchHouse(save, { gamesOn: [...EXTRA_GAMES] }))}
                    >
                      Permitir todos
                    </button>
                    <button
                      type="button"
                      className="h-11 rounded-full border border-line text-sm"
                      onClick={() => commit(patchHouse(save, { gamesOn: [] }))}
                    >
                      Quitar todos
                    </button>
                  </div>
                </section>
              )}
              {staffTab === "guia" && (
                <ManagerGuide
                  save={save}
                  onHouse={(patch) => commit(patchHouse(save, patch))}
                  onGrant={(kind) => commit(grantTurn(save, kind))}
                  onClose={() => commit(closeRanking(save))}
                  onReopen={() => commit(reopenRanking(save))}
                />
              )}
              {staffTab === "canje" && allCoupons(save).length === 0 && (
                <p className="text-sm text-muted">No hay vales todavía.</p>
              )}
              {staffTab === "canje" &&
                allCoupons(save).map((coupon) => (
                  <article key={coupon.id} className="rounded-2xl border border-line bg-surface p-3">
                    <p className="text-sm text-muted">{coupon.owner}</p>
                    <p className="text-xl">{coupon.title}</p>
                    <p className="font-mono text-sm">{coupon.code}</p>
                    <button
                      type="button"
                      disabled={Boolean(coupon.redeemedAt)}
                      className="mt-2 h-11 rounded-full border border-line px-4 text-sm disabled:opacity-40"
                      onClick={() => commit(redeemCoupon(save, coupon.id))}
                    >
                      {coupon.redeemedAt ? "Ya canjeado" : "Marcar canjeado"}
                    </button>
                  </article>
                ))}
              <div className="mt-2 border-t border-line pt-3">
                {resetAsk ? (
                  <div className="grid gap-2">
                    <p className="text-sm text-muted">
                      Se borran nombres, puntos, turnos, vales y la caja anotada. El PIN y las tarifas se quedan.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" className="h-11 rounded-full border border-line text-sm" onClick={() => setResetAsk(false)}>
                        Cancelar
                      </button>
                      <button type="button" className="h-11 rounded-full bg-accent font-semibold text-ink" onClick={wipeDemo}>
                        Sí, vaciar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button type="button" className="h-11 text-sm text-muted" onClick={() => { setResetNote(""); setResetAsk(true); }}>
                    Vaciar demo
                  </button>
                )}
                {resetNote && <p className="mt-2 text-sm text-accent">{resetNote}</p>}
              </div>
            </>
          )}
        </section>
      )}
      </div>
      {flash && (
        <div key={flash.key} className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-bg/75 px-6" role="status">
          <div className="prize-fx-card relative w-full max-w-xs overflow-hidden rounded-3xl border border-accent bg-surface px-6 py-7 text-center">
            <span className="prize-fx-scan" aria-hidden />
            <p className="text-xs tracking-[0.22em] text-accent uppercase">{flash.kicker}</p>
            <p className="prize-fx-num mt-2 font-display text-6xl text-paper tabular-nums">{flash.amount}</p>
            <p className="mt-2 text-base text-paper">{flash.title}</p>
          </div>
        </div>
      )}
    </main>
  );
}

function JoinCard({
  name,
  phone,
  consentPlay,
  consentClub,
  onName,
  onPhone,
  onConsentPlay,
  onConsentClub,
  onJoin,
  onCancel,
  notice,
}: {
  name: string;
  phone: string;
  consentPlay: boolean;
  consentClub: boolean;
  onName: (value: string) => void;
  onPhone: (value: string) => void;
  onConsentPlay: (value: boolean) => void;
  onConsentClub: (value: boolean) => void;
  onJoin: () => void;
  onCancel?: () => void;
  notice: string;
}) {
  return (
    <section className="grid gap-3 rounded-2xl border border-accent bg-surface p-3">
      <div>
        <p className="text-xs tracking-wide text-accent uppercase">Alta en el club</p>
        <p className="mt-1 text-sm text-muted">
          El Pan y la Sal pide el nombre y el teléfono para esta partida y para el club. Se quedan en esta tablet. No se marcan solos.
        </p>
      </div>
      <label className="grid gap-1 text-sm" htmlFor="nombre">
        Nombre
        <input
          id="nombre"
          value={name}
          maxLength={24}
          onChange={(e) => onName(e.target.value)}
          placeholder="Cómo te llaman en barra"
          className="h-12 rounded-2xl border border-line bg-bg px-3 text-paper outline-none"
        />
      </label>
      <label className="grid gap-1 text-sm" htmlFor="telefono">
        Teléfono
        <input
          id="telefono"
          value={phone}
          inputMode="tel"
          autoComplete="tel"
          maxLength={16}
          onChange={(e) => onPhone(e.target.value)}
          placeholder="600 000 000"
          className="h-12 rounded-2xl border border-line bg-bg px-3 text-paper outline-none"
        />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 size-5 accent-[#f0c14b]" checked={consentPlay} onChange={(e) => onConsentPlay(e.target.checked)} />
        <span>Acepto que usen mi nombre y mi teléfono para esta partida.</span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" className="mt-1 size-5 accent-[#f0c14b]" checked={consentClub} onChange={(e) => onConsentClub(e.target.checked)} />
        <span>Entro en el club y acepto que guarden mi teléfono para futuras campañas del local.</span>
      </label>
      <p className="text-xs text-muted">Si no aceptas, no juegas. Puedes revocarlo después: se borra el teléfono y sales del club.</p>
      {notice && <p className="text-sm text-accent">{notice}</p>}
      <button type="button" className="h-12 rounded-2xl bg-accent font-semibold text-ink" onClick={onJoin}>
        Entrar
      </button>
      {onCancel && (
        <button type="button" className="h-11 text-sm text-muted" onClick={onCancel}>
          Cancelar
        </button>
      )}
    </section>
  );
}

function ClubList({ save, onRevoke, onCopied }: { save: SaveState; onRevoke: (name: string) => void; onCopied: () => void }) {
  const members = save.profiles.filter((p) => p.club && p.phone && p.revokedAt == null);
  return (
    <section className="grid gap-2">
      <h3 className="text-lg text-paper">Clientes del club</h3>
      <p className="text-sm text-muted">Solo quien aceptó y no ha revocado. El teléfono no sale de esta tablet.</p>
      <button
        type="button"
        className="h-11 rounded-full border border-line text-sm"
        onClick={() => {
          void navigator.clipboard.writeText(clubExport(save)).then(onCopied);
        }}
      >
        Copiar lista
      </button>
      {members.length === 0 && <p className="text-sm text-muted">Aún no hay altas.</p>}
      {members.map((member) => (
        <div key={member.name} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-3 py-2">
          <span>
            <span className="block text-paper">{member.name}</span>
            <span className="block text-xs text-muted">{member.phone}</span>
          </span>
          <button type="button" className="h-11 shrink-0 text-sm text-accent" onClick={() => onRevoke(member.name)}>
            Revocar
          </button>
        </div>
      ))}
    </section>
  );
}

function euro(n: number): string {
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

function RankRow({
  place,
  name,
  points,
  prize,
  active,
  onOpen,
}: {
  place: number;
  name: string;
  points: number;
  prize: string;
  active: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={
        "flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-3 py-2 text-left " +
        (active ? "border-accent bg-surface" : "border-line bg-surface")
      }
      onClick={onOpen}
    >
      <span className="min-w-0">
        <span className="block">
          {place}. {name}
        </span>
        <span className="block truncate text-xs text-muted">{prize}</span>
      </span>
      <span className="shrink-0 text-accent">{formatPts(points)} pts</span>
    </button>
  );
}

function BuyTurn({ name, price, turns, onClick }: { name: string; price: number; turns: number; onClick: () => void }) {
  return (
    <button type="button" className="flex h-14 items-center justify-between rounded-2xl border border-line bg-surface px-3 text-left" onClick={onClick}>
      <span>{name}</span>
      <span className="text-accent">
        {euro(price)} · +{turns}
      </span>
    </button>
  );
}

function PrizeTable({ house, onPrize }: { house: House; onPrize: (amount: string, title: string) => void }) {
  const bag = catalogCost();
  return (
    <section className="grid gap-4 text-sm">
      <h2 className="font-display text-2xl">Tabla y turnos</h2>
      <p className="leading-relaxed text-muted">
        1 crédito = 1 turno. Se empieza en 0. La barra anota la consumición; esta copia no cobra con tarjeta.
      </p>
      <div className="grid gap-2">
        <Tariff name="Burger" price={house.burger} turns={house.burgerTurns} />
        <Tariff name="Copa" price={house.copa} turns={house.copaTurns} />
        <Tariff name="Cerveza / refresco" price={house.cerveza} turns={house.beerTurns} />
        <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-3">
          <span>Cortesía</span>
          <span className="text-muted">0 € · +1, fuera de caja</span>
        </div>
      </div>
      <div>
        <h3 className="text-lg text-paper">Puntuación · base {SCORE_BASE}</h3>
        <p className="mt-1 text-muted">Línea central. Sin bote y sin puntos si no hay premio.</p>
        <ul className="mt-2 grid gap-1 tabular-nums">
          {SYMBOLS.map((symbol) => (
            <li key={symbol.id} className="flex justify-between gap-3 border-b border-line py-2">
              <span>3× {symbol.name}</span>
              <span className="text-accent">
                {formatPts(payout(symbol.multiplier3))}
                {symbol.multiplier2 ? ` · par ${formatPts(payout(symbol.multiplier2))}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-lg text-paper">
          Bolsa del 12/12 · {bag.quantity} premios · {euro(bag.pvp)}
        </h3>
        <p className="mt-1 text-muted">
          El puesto de la mesa señala el premio. Efectivo {euro(bag.cash)} a la cara. Casa {euro(bag.house)} de PVP.
        </p>
        <ul className="mt-2 grid gap-1">
          {EVENT_PRIZES.map((prize) => (
            <li key={prize.id}>
              <button
                type="button"
                className="flex w-full items-baseline justify-between gap-3 border-b border-line py-2 text-left"
                onClick={() => onPrize(String(prize.quantity), prize.title)}
              >
                <span>
                  {prize.quantity}× {prize.title}
                </span>
                <span className="shrink-0 tabular-nums text-accent">{euro(prize.unitCostEur)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Tariff({ name, price, turns }: { name: string; price: number; turns: number }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-3 py-3">
      <span>{name}</span>
      <span className="text-accent">
        {euro(price)} · +{turns} {turns === 1 ? "turno" : "turnos"}
      </span>
    </div>
  );
}
