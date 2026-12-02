"use client";

import { useMemo, useState } from "react";

const presets = [
  { id: "k25", label: "Kling 2.5 (≈ $0.042/s)", rate: 0.042 },
  { id: "k30", label: "Kling 3.0 (≈ $0.112/s)", rate: 0.112 },
];

function Field({
  label,
  value,
  onChange,
  step = 1,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  step?: number;
  suffix?: string;
}) {
  return (
    <label className="block text-xs text-mute">
      {label}
      <div className="mt-1 flex items-center gap-2">
        <input
          type="number"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
          className="w-full rounded-lg border border-line bg-black/30 px-3 py-2 text-sm text-ink outline-none focus:border-accent"
        />
        {suffix && <span className="text-xs text-mute">{suffix}</span>}
      </div>
    </label>
  );
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function CostCalculator() {
  const [mau, setMau] = useState(500);
  const [pct, setPct] = useState(20);
  const [videos, setVideos] = useState(2);
  const [secs, setSecs] = useState(5);
  const [cache, setCache] = useState(10);
  const [daily, setDaily] = useState(3);
  const [rateId, setRateId] = useState("k25");

  const r = useMemo(() => {
    const rate = presets.find((p) => p.id === rateId)?.rate ?? 0.042;
    const perVideo = secs * rate;
    const gens = mau * (pct / 100) * videos * (1 - cache / 100);
    const monthly = gens * perVideo;
    const cap = daily * 30;
    const maxPerDay = perVideo > 0 ? Math.floor(daily / perVideo) : 0;
    return { rate, perVideo, gens, monthly, cap, maxPerDay, over: monthly > cap };
  }, [mau, pct, videos, secs, cache, daily, rateId]);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Usuarios activos / mes" value={mau} onChange={setMau} />
        <Field label="% que usa video" value={pct} onChange={setPct} suffix="%" />
        <Field label="Videos gratis por usuario" value={videos} onChange={setVideos} />
        <Field label="Segundos por video" value={secs} onChange={setSecs} suffix="s" />
        <Field label="Aciertos de caché" value={cache} onChange={setCache} suffix="%" />
        <Field label="Tope global diario" value={daily} onChange={setDaily} step={0.5} suffix="USD" />
        <label className="col-span-2 block text-xs text-mute">
          Modelo / tarifa
          <select
            value={rateId}
            onChange={(e) => setRateId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-black/40 px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          >
            {presets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="glass flex flex-col justify-between gap-3 p-5">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-mute">Costo por video</p>
            <p className="font-display text-xl font-bold">{usd(r.perVideo)}</p>
          </div>
          <div>
            <p className="text-xs text-mute">Generaciones facturadas / mes</p>
            <p className="font-display text-xl font-bold">{Math.round(r.gens).toLocaleString("en-US")}</p>
          </div>
          <div>
            <p className="text-xs text-mute">Gasto mensual estimado</p>
            <p className="neon-text font-display text-2xl font-bold">{usd(r.monthly)}</p>
          </div>
          <div>
            <p className="text-xs text-mute">Tope mensual (diario × 30)</p>
            <p className="font-display text-xl font-bold">{usd(r.cap)}</p>
          </div>
        </div>
        <div
          className={`rounded-lg border px-3 py-2 text-xs ${
            r.over
              ? "border-red-400/40 bg-red-500/10 text-red-200"
              : "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
          }`}
        >
          {r.over
            ? `La demanda estimada supera el tope: unos ${usd(r.monthly - r.cap)} de solicitudes caerían al video gratis por composición.`
            : "La demanda estimada cabe dentro del tope de gasto."}
          {" "}Con este tope se sirven como máximo ~{r.maxPerDay} videos/día.
        </div>
        <p className="text-[11px] text-mute">
          Tarifas tomadas de tu documento: verifícalas antes de construir. Recarga mínima aprox. $5. Estimación: usuarios × % × videos × segundos × tarifa × (1 − caché).
        </p>
      </div>
    </div>
  );
}
