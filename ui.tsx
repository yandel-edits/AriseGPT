import type { ReactNode } from "react";
import type { Flag } from "@/lib/plan-data";

export function Panel({
  children,
  className = "",
  title,
  right,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  right?: ReactNode;
}) {
  return (
    <div className={`glass p-5 ${className}`}>
      {(title || right) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <h3 className="font-display text-sm font-semibold text-accent2">{title}</h3>}
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

export function Section({
  id,
  index,
  title,
  subtitle,
  children,
}: {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6 py-8">
      <div className="mb-5">
        <p className="font-display text-xs text-accent">[{index}]</p>
        <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 max-w-3xl text-sm text-mute">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

const flagStyles: Record<Flag, string> = {
  ok: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  warn: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  no: "bg-red-500/15 text-red-300 border-red-400/30",
};
const flagLabels: Record<Flag, string> = { ok: "Permitido", warn: "Revisar", no: "Rechazado" };

export function Badge({ flag, children }: { flag: Flag; children?: ReactNode }) {
  return (
    <span className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium ${flagStyles[flag]}`}>
      {children ?? flagLabels[flag]}
    </span>
  );
}

/** Cubo 3D luminoso: logo de SYSTEM. */
export function Cube({ size = 56 }: { size?: number }) {
  return (
    <div className="cube-wrap" style={{ width: size, height: size }} aria-hidden>
      <div className="cube" style={{ ["--s" as string]: `${size}px` }}>
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <span className="cube-core" />
      </div>
    </div>
  );
}

export function Th({ children }: { children: ReactNode }) {
  return <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-accent2">{children}</th>;
}
export function Td({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <td className={`border-t border-line px-3 py-2.5 align-top text-sm ${className}`}>{children}</td>;
}
