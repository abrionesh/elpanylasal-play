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
  deleteBackup,
  grantTurn,
  hoursStatus,
  formatPlayDate,
  loadSave,
  parseSave,
  patchHouse,
  playSpin,
  projectedPrize,
  ranked,
  redeemCoupon,
  registerPlayer,
  reopenRanking,
  resetDemo,
  revokePlayer,
  saveBackup,
  settleWheel,
  spendTurn,
  touchAutoBackup,
  writeSave,
  clubExport,
  customerLabel,
  mayPlay,
  type BackupCopy,
  type House,
  type SaleKind,
  type SaveState,
} from "@/lib/play/logic";
import { tone, unlockAudio } from "@/lib/play/sound";
import { getCloudBackup, listCloudBackups, putCloudBackup } from "@/lib/play/cloud.functions";
import { openBackup, sealBackup } from "@/lib/play/seal";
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
  const [backups, setBackups] = useState<BackupCopy[]>([]);
  const [restoreId, setRestoreId] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());
  const [flash, setFlash] = useState<{ amount: string; title: string; kicker: string; key: number } | null>(null);
  const [installEvent, setInstallEvent] = useState<Event & { prompt: () => Promise<void> } | null>(null);
  const flashTimer = useRef(0);
  const saveRef = useRef(save);
  saveRef.current = save;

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
    if (!ready) return;
    const next = touchAutoBackup(save);
    setBackups((current) =>
      current.length === next.length &&
      current.every((item, index) => item.id === next[index]?.id && item.at === next[index]?.at && item.players === next[index]?.players)
        ? current
        : next,
    );
  }, [ready, save]);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      void pushCloud(save, false);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [ready, save]);

  useEffect(() => {
    const flush = () => {
      touchAutoBackup(saveRef.current);
      void pushCloud(saveRef.current, true);
    };
    window.addEventListener("pagehide", flush);
    return () => window.removeEventListener("pagehide", flush);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const profile = activeProfile(save);
  const board = useMemo(() => ranked(save), [save]);
  const standings = useMemo(
    () =>
      save.closedAt
        ? save.awards.map((award) => ({
            name: award.name,
            points: award.points,
            prize: award.prize,
            customerNo: save.profiles.find((row) => row.name === award.name)?.customerNo ?? 0,
          }))
        : board.map((row, index) => ({
            name: row.name,
            points: row.points,
            prize: projectedPrize(index + 1),
            customerNo: row.customerNo,
          })),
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
    const joined = result.save.profiles.find((row) => row.name === result.save.activeName);
    setPhone("");
    setConsentPlay(false);
    setConsentClub(false);
    setJoinOpen(false);
    setRevokeAsk(false);
    setNotice(joined ? `Alta hecha. ${customerLabel(joined.customerNo)}.` : "");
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
    const label = kind === "burger" ? "Hamburguesa" : kind === "copa" ? "Copa" : "Refresco";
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
                <span>Cliente {profile?.customerNo} · {profile?.name}</span>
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
                      <span>Cliente {row.customerNo} · {row.name}</span>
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
            code={profile ? customerLabel(profile.customerNo) : "Sin alta"}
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
                customerNo={row.customerNo}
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
              customerNo={row.customerNo}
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
          <h2 className="font-display text-2xl">{customerLabel(profile.customerNo)}</h2>
          <p className="text-lg text-paper">{profile.name}</p>
          <p className="font-mono text-sm text-muted">{profile.phone}</p>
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
            <BuyTurn name="Hamburguesa" price={save.house.burger} turns={save.house.burgerTurns} onClick={() => buy("burger")} />
            <BuyTurn name="Copa" price={save.house.copa} turns={save.house.copaTurns} onClick={() => buy("copa")} />
            <BuyTurn name="Refresco" price={save.house.cerveza} turns={save.house.beerTurns} onClick={() => buy("cerveza")} />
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
                  <h3 className="text-lg text-paper">Precios</h3>
                  <p className="text-sm text-muted">Lo que cobra la barra por cada consumición. Los turnos que dan no cambian.</p>
                  <div className="grid grid-cols-3 gap-2">
                    <PriceField label="Hamburguesa €" value={save.house.burger} onChange={(burger) => commit(patchHouse(save, { burger }))} />
                    <PriceField label="Copa €" value={save.house.copa} onChange={(copa) => commit(patchHouse(save, { copa }))} />
                    <PriceField label="Refresco €" value={save.house.cerveza} onChange={(cerveza) => commit(patchHouse(save, { cerveza }))} />
                  </div>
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
              <BackupPanel
                save={save}
                copies={backups}
                restoreId={restoreId}
                onSave={() => {
                  setBackups(saveBackup(save));
                  setResetNote("Copia guardada en esta tablet.");
                }}
                onRestore={(id) => {
                  const copy = backups.find((item) => item.id === id);
                  if (!copy) return;
                  setBackups(saveBackup(save));
                  commit(copy.save);
                  setRestoreId(null);
                  setView("home");
                  setDraft(copy.save.activeName);
                  setResetNote("Copia restaurada. La partida anterior quedó guardada.");
                }}
                onDelete={(id) => {
                  setBackups(deleteBackup(id));
                  setRestoreId(null);
                }}
                onAsk={setRestoreId}
                onImported={(text) => {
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
                }}
              />
              <CloudBox
                save={save}
                onRestore={(next) => {
                  setBackups(saveBackup(save));
                  commit(next);
                  setView("home");
                  setDraft(next.activeName);
                  setResetNote("Copia de la nube restaurada. La partida anterior quedó guardada.");
                }}
              />
              <div className="mt-2 border-t border-line pt-3">
                {resetAsk ? (
                  <div className="grid gap-2">
                    <p className="text-sm text-muted">
                      Se borran nombres, teléfonos, el club, los puntos, los turnos, los vales y la caja. Hay que dar de alta otra vez. El PIN, las tarifas y los juegos permitidos se quedan.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" className="h-11 rounded-full border border-line text-sm" onClick={() => setResetAsk(false)}>
                        Cancelar
                      </button>
                      <button type="button" className="h-11 rounded-full bg-accent font-semibold text-ink" onClick={wipeDemo}>
                        Sí, borrar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button type="button" className="h-12 w-full rounded-2xl border border-accent text-sm text-accent" onClick={() => { setResetNote(""); setResetAsk(true); }}>
                    Eliminar jugadores y empezar de nuevo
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

const CLOUD_PASS = "confia360_cloud_pass";
const CLOUD_AT = "confia360_cloud_at";
const CLOUD_SIG = "confia360_cloud_sig";

function cloudSignature(save: SaveState): string {
  const points = save.profiles.reduce((sum, profile) => sum + profile.points + profile.credits, 0);
  return `${save.profiles.length}:${points}:${save.closedAt ?? 0}:${save.activeName}`;
}

async function pushCloud(save: SaveState, force: boolean): Promise<string | null> {
  try {
    const pass = localStorage.getItem(CLOUD_PASS);
    if (!pass) return null;
    const signature = cloudSignature(save);
    const lastAt = Number(localStorage.getItem(CLOUD_AT) || 0);
    if (signature === localStorage.getItem(CLOUD_SIG)) return null;
    if (!force && Date.now() - lastAt < 10 * 60 * 1000) return null;
    const sealed = await sealBackup(JSON.stringify(save), pass);
    await putCloudBackup({ data: { id: `n-${Date.now()}`, ...sealed } });
    localStorage.setItem(CLOUD_AT, String(Date.now()));
    localStorage.setItem(CLOUD_SIG, signature);
    return null;
  } catch {
    return "La nube no ha respondido. La copia de esta tablet sigue guardada.";
  }
}

function CloudBox({ save, onRestore }: { save: SaveState; onRestore: (next: SaveState) => void }) {
  const [pass, setPass] = useState("");
  const [active, setActive] = useState(false);
  const [rows, setRows] = useState<{ id: string; created_at: string }[]>([]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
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

  async function pull(id: string) {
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

  return (
    <section className="grid gap-2 rounded-2xl border border-line bg-surface px-3 py-3">
      <h3 className="text-lg text-paper">Nube</h3>
      <p className="text-sm text-muted">
        La partida se sube cerrada. En la nube no se leen los nombres ni los teléfonos. La clave se queda en esta tablet.
      </p>
      {!active ? (
        <>
          <input
            type="password"
            value={pass}
            autoComplete="new-password"
            placeholder="Clave de la nube, 8 caracteres"
            className="h-12 rounded-2xl border border-line bg-bg px-3 text-paper outline-none"
            onChange={(event) => setPass(event.target.value)}
          />
          <button type="button" className="h-11 rounded-full bg-accent font-semibold text-ink disabled:opacity-40" disabled={busy} onClick={() => void activate()}>
            Activar la nube
          </button>
        </>
      ) : (
        <>
          <p className="text-sm text-paper">Activa en esta tablet. Sube sola cada 10 minutos si la partida cambió, y al cerrar.</p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="h-11 rounded-full border border-accent text-sm text-accent disabled:opacity-40" disabled={busy} onClick={() => void upload()}>
              Subir ahora
            </button>
            <button type="button" className="h-11 rounded-full border border-line text-sm disabled:opacity-40" disabled={busy} onClick={() => void refresh()}>
              Ver copias
            </button>
          </div>
          <button
            type="button"
            className="h-11 text-left text-sm text-muted"
            onClick={() => {
              localStorage.removeItem(CLOUD_PASS);
              setActive(false);
              setRows([]);
              setNote("Clave quitada de esta tablet. Las copias siguen en la nube, cerradas.");
            }}
          >
            Quitar la clave de esta tablet
          </button>
          {rows.map((row) => (
            <button key={row.id} type="button" className="flex h-12 items-center justify-between rounded-2xl border border-line px-3 text-left text-sm" onClick={() => void pull(row.id)}>
              <span>{new Date(row.created_at).toLocaleString("es-ES")}</span>
              <span className="text-accent">Traer</span>
            </button>
          ))}
        </>
      )}
      {note && <p className="text-sm text-accent">{note}</p>}
    </section>
  );
}

function BackupPanel({
  save,
  copies,
  restoreId,
  onSave,
  onRestore,
  onDelete,
  onAsk,
  onImported,
}: {
  save: SaveState;
  copies: BackupCopy[];
  restoreId: string | null;
  onSave: () => void;
  onRestore: (id: string) => void;
  onDelete: (id: string) => void;
  onAsk: (id: string | null) => void;
  onImported: (text: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);

  function download(data: SaveState) {
    const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 16).replace(":", "");
    link.href = url;
    link.download = `pan-y-sal-${stamp}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="mt-2 grid gap-2 border-t border-line pt-3">
      <h3 className="text-lg text-paper">Copias de seguridad</h3>
      <p className="text-sm text-muted">
        Se guarda sola al cambiar la partida. Cada 10 minutos queda una copia aparte, hasta 16. La manual no se pisa. Incluye teléfonos: no la reenvíes.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" className="h-11 rounded-full border border-accent text-sm text-accent" onClick={onSave}>
          Guardar copia
        </button>
        <button type="button" className="h-11 rounded-full border border-line text-sm" onClick={() => download(save)}>
          Descargar
        </button>
      </div>
      <button type="button" className="h-11 rounded-full border border-line text-sm" onClick={() => fileRef.current?.click()}>
        Restaurar un archivo
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          void file.text().then(onImported);
        }}
      />
      {copies.length === 0 && <p className="text-sm text-muted">Todavía no hay copias.</p>}
      {copies.map((copy) => (
        <div key={copy.id} className="grid gap-2 rounded-2xl border border-line bg-surface px-3 py-2">
          <p className="text-sm text-paper">
            {new Date(copy.at).toLocaleString("es-ES")} · {copy.players} jugadores · {copy.auto ? "Automática" : "Manual"}
          </p>
          {restoreId === copy.id ? (
            <div className="grid grid-cols-2 gap-2">
              <button type="button" className="h-11 rounded-full border border-line text-sm" onClick={() => onAsk(null)}>
                Cancelar
              </button>
              <button type="button" className="h-11 rounded-full bg-accent text-sm font-semibold text-ink" onClick={() => onRestore(copy.id)}>
                Sí, restaurar
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <button type="button" className="h-11 rounded-full border border-line text-sm" onClick={() => onAsk(copy.id)}>
                Restaurar
              </button>
              <button type="button" className="h-11 rounded-full border border-line text-sm" onClick={() => download(copy.save)}>
                Bajar
              </button>
              <button type="button" className="h-11 text-sm text-muted" onClick={() => onDelete(copy.id)}>
                Borrar
              </button>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

function PriceField({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return (
    <label className="grid gap-1 text-xs text-muted">
      {label}
      <input
        inputMode="decimal"
        className="h-12 rounded-2xl border border-line bg-bg px-2 text-base text-paper tabular-nums outline-none"
        value={value}
        onChange={(event) => onChange(Math.max(0, Number(event.target.value) || 0))}
      />
    </label>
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
            <span className="block text-paper">Cliente {member.customerNo} · {member.name}</span>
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
  customerNo,
  points,
  prize,
  active,
  onOpen,
}: {
  place: number;
  name: string;
  customerNo: number;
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
          {place}. {customerLabel(customerNo)} · {name}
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
        <Tariff name="Hamburguesa" price={house.burger} turns={house.burgerTurns} />
        <Tariff name="Copa" price={house.copa} turns={house.copaTurns} />
        <Tariff name="Refresco" price={house.cerveza} turns={house.beerTurns} />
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
