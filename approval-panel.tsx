"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

const labels: Record<string, string> = {
  pendiente: "PENDIENTE DE APROBACIÓN",
  aprobada: "FASE 0 APROBADA",
  cambios: "CAMBIOS SOLICITADOS",
};

export function ApprovalPanel({
  status,
  notes,
  updatedAt,
}: {
  status: string;
  notes: string;
  updatedAt: string | null;
}) {
  const router = useRouter();
  const [text, setText] = useState(notes);
  const [current, setCurrent] = useState(status);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  async function send(next: string) {
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/approval", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next, notes: text }),
    });
    setBusy(false);
    if (!res.ok) {
      setMsg("No se pudo guardar. Inténtalo de nuevo.");
      return;
    }
    setCurrent(next);
    setMsg("Guardado.");
    startTransition(() => router.refresh());
  }

  const color =
    current === "aprobada" ? "text-emerald-300" : current === "cambios" ? "text-amber-300" : "text-accent2";

  return (
    <div className="glass p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-accent2 text-lg font-bold text-accent2">!</span>
        <div>
          <p className="font-display text-xs text-mute">NOTIFICACIÓN</p>
          <p className={`font-display text-lg font-bold ${color}`}>{labels[current] ?? current}</p>
        </div>
      </div>
      <p className="text-sm text-mute">
        Según el criterio de aceptación, no se programa nada de la Fase 1 hasta que apruebes este plan. Puedes dejar notas o ajustes (por ejemplo: cambiar el modelo por defecto, la cuota de video o el backend).
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        maxLength={2000}
        placeholder="Notas, cambios o decisiones del propietario…"
        aria-label="Notas del propietario"
        className="mt-4 w-full rounded-lg border border-line bg-black/30 p-3 text-sm text-ink outline-none focus:border-accent"
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn btn-primary" disabled={busy} onClick={() => send("aprobada")}>
          Aprobar Fase 0 → iniciar Fase 1
        </button>
        <button className="btn" disabled={busy} onClick={() => send("cambios")}>
          Pedir cambios
        </button>
        <button className="btn" disabled={busy} onClick={() => send("pendiente")}>
          Volver a pendiente
        </button>
        {msg && <span className="text-xs text-mute">{msg}</span>}
      </div>
      {updatedAt && (
        <p className="mt-3 text-[11px] text-mute">
          Última actualización: {new Date(updatedAt).toLocaleString("es")}
        </p>
      )}
    </div>
  );
}
