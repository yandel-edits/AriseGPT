"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

interface Risk {
  id: number;
  code: string;
  title: string;
  category: string;
  severity: string;
  mitigation: string;
  status: string;
}

const sevStyle: Record<string, string> = {
  alta: "bg-red-500/15 text-red-300 border-red-400/30",
  media: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  baja: "bg-sky-500/15 text-sky-300 border-sky-400/30",
};

const states = ["abierto", "mitigado", "aceptado"] as const;

export function RiskRegister({ initial }: { initial: Risk[] }) {
  const router = useRouter();
  const [risks, setRisks] = useState(initial);
  const [filter, setFilter] = useState<string>("todos");
  const [, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function setStatus(id: number, status: string) {
    const prev = risks;
    setRisks((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    const res = await fetch(`/api/risks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      setRisks(prev);
      setError("No se pudo guardar el cambio.");
      return;
    }
    setError(null);
    startTransition(() => router.refresh());
  }

  const shown = risks.filter((r) => filter === "todos" || r.status === filter);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {["todos", ...states].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`btn !py-1 capitalize ${filter === f ? "!bg-accent !text-white" : ""}`}
          >
            {f} {f !== "todos" && `(${risks.filter((r) => r.status === f).length})`}
          </button>
        ))}
        {error && <span className="text-xs text-red-300">{error}</span>}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {shown.map((r) => (
          <div key={r.id} className="glass p-4">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-display text-xs text-accent">{r.code}</span>
              <span className={`rounded-full border px-2 py-0.5 text-[11px] ${sevStyle[r.severity] ?? ""}`}>
                {r.severity}
              </span>
              <span className="text-[11px] text-mute">{r.category}</span>
            </div>
            <p className="text-sm font-medium">{r.title}</p>
            <p className="mt-1 text-xs text-mute">
              <span className="text-accent2">Mitigación:</span> {r.mitigation}
            </p>
            <div className="mt-3 flex gap-1" role="group" aria-label={`Estado de ${r.code}`}>
              {states.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(r.id, s)}
                  aria-pressed={r.status === s}
                  className={`btn !px-2 !py-1 !text-[11px] capitalize ${r.status === s ? "!bg-accent !text-white" : ""}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
        {shown.length === 0 && <p className="text-sm text-mute">Sin riesgos en este filtro.</p>}
      </div>
    </div>
  );
}
