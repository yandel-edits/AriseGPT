"use client";

import { useEffect, useState } from "react";

type Mode = "living" | "system" | "auto";

function apply(mode: Mode) {
  let t: string = mode;
  if (mode === "auto") {
    const h = new Date().getHours();
    t = h >= 7 && h < 19 ? "living" : "system";
  }
  document.documentElement.setAttribute("data-theme", t);
}

const options: { id: Mode; label: string }[] = [
  { id: "living", label: "Morado" },
  { id: "system", label: "Azul" },
  { id: "auto", label: "Auto" },
];

export function ThemeSwitcher() {
  const [mode, setMode] = useState<Mode>("auto");

  useEffect(() => {
    const saved = (localStorage.getItem("arise-theme") as Mode | null) ?? "auto";
    setMode(saved);
  }, []);

  function choose(m: Mode) {
    setMode(m);
    localStorage.setItem("arise-theme", m);
    apply(m);
  }

  return (
    <div role="radiogroup" aria-label="Tema" className="flex gap-1 rounded-xl border border-line p-1">
      {options.map((o) => (
        <button
          key={o.id}
          role="radio"
          aria-checked={mode === o.id}
          onClick={() => choose(o.id)}
          className={`flex-1 rounded-lg px-2 py-1.5 text-xs transition ${
            mode === o.id ? "bg-accent text-white shadow-[0_0_16px_-2px_var(--glow)]" : "text-mute hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
