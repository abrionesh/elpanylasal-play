import { useState } from "react";
import { CLUB_FULL, CLUB_MID, activeProfile, joinClub, stampClub, type SaveState } from "@/lib/play/logic";

interface Props {
  save: SaveState;
  onCommit: (next: SaveState) => void;
  onBack: () => void;
}

export function ClubView({ save, onCommit, onBack }: Props) {
  const profile = activeProfile(save);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const club = profile?.club ?? null;

  function join() {
    const r = joinClub(save);
    setMsg({ ok: r.ok, text: r.message });
    if (r.ok) onCommit(r.save);
  }

  function stamp() {
    const r = stampClub(save, code);
    setMsg({ ok: r.ok, text: r.message });
    if (r.ok) {
      onCommit(r.save);
      setCode("");
    }
  }

  return (
    <section className="grid gap-3">
      <h2 className="font-display text-2xl">Club El Pan y la Sal</h2>
      <p className="text-sm text-muted">
        Un sello por visita. En el 3.º, café o bebida de cortesía. En el 6.º, postre o entrante.
      </p>

      {!profile && (
        <p className="text-sm text-muted">Escribe tu nombre en la pantalla de inicio para apuntarte al Club.</p>
      )}

      {profile && !club && (
        <div className="grid gap-2 rounded-card border border-line bg-surface p-4">
          <p className="text-sm">Apúntate gratis. Hoy mismo recibes tu primer sello.</p>
          <p className="text-xs text-muted">
            Tu tarjeta se guarda en este dispositivo. No pedimos correo ni teléfono para el Club. Los datos no salen del aparato.
          </p>
          <button type="button" className="h-12 rounded-full bg-accent font-semibold text-ink" onClick={join}>
            Apuntarme y recibir mi sello
          </button>
        </div>
      )}

      {profile && club && (
        <>
          <article className="rounded-card bg-paper p-4 text-ink">
            <p className="text-xs tracking-wide uppercase">Socio</p>
            <h3 className="font-display text-2xl">{profile.name}</h3>
            <div className="mt-3 grid grid-cols-6 gap-2" aria-label={`${club.stamps} de ${CLUB_FULL} sellos`}>
              {Array.from({ length: CLUB_FULL }, (_, i) => {
                const n = i + 1;
                const on = n <= club.stamps;
                const prize = n === CLUB_MID || n === CLUB_FULL;
                return (
                  <div
                    key={n}
                    className={
                      "flex aspect-square items-center justify-center rounded-full border-2 text-sm font-semibold " +
                      (on ? "border-ink bg-ink text-paper" : prize ? "border-dashed border-ink" : "border-ink/40 text-ink/50")
                    }
                  >
                    {on ? "✓" : prize ? "★" : n}
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-sm">
              {club.stamps < CLUB_MID
                ? `Te faltan ${CLUB_MID - club.stamps} para tu bebida de cortesía.`
                : `Te faltan ${CLUB_FULL - club.stamps} para tu postre o entrante.`}
            </p>
            <p className="mt-1 text-xs">
              Visitas selladas: {club.visits}. Tarjetas completadas: {club.cycles}.
            </p>
          </article>

          <div className="grid gap-2 rounded-card border border-line bg-surface p-4">
            <p className="text-sm">¿Vienes hoy? Pide el código del día en barra.</p>
            <input
              inputMode="numeric"
              maxLength={4}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
              className="h-12 rounded-2xl border border-line bg-surface px-3 tracking-[0.4em] text-paper"
              aria-label="Código del día"
            />
            <button
              type="button"
              disabled={code.length < 4}
              className="h-12 rounded-full bg-accent font-semibold text-ink disabled:opacity-40"
              onClick={stamp}
            >
              Poner mi sello
            </button>
          </div>
        </>
      )}

      {msg && <p className={"text-sm " + (msg.ok ? "text-accent" : "text-accent-soft")}>{msg.text}</p>}
      <p className="text-xs text-muted">Los premios aparecen en Vales y se canjean en barra, uno por visita.</p>
      <button type="button" className="h-12 rounded-full border border-line text-sm" onClick={onBack}>
        Volver
      </button>
    </section>
  );
}
