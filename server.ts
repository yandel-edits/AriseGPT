import { db } from "@/db";
import { phaseApprovals, risks, systemLog } from "@/db/schema";
import { asc, desc, eq } from "drizzle-orm";
import { riskSeeds } from "@/lib/plan-data";

/** Inserta datos iniciales la primera vez (idempotente). */
export async function ensureSeed() {
  const existing = await db.select({ id: risks.id }).from(risks).limit(1);
  if (existing.length === 0) {
    await db.insert(risks).values(riskSeeds).onConflictDoNothing();
    await db.insert(systemLog).values([
      { message: "[SYSTEM] Jugador ha entrado." },
      { message: "[SYSTEM] Ventana de Misión abierta: Fase 0." },
      { message: "[SYSTEM] Registro de riesgos cargado." },
      { message: "[SYSTEM] Bienvenido, Jugador. SYSTEM está activo." },
    ]);
  }
  await db.insert(phaseApprovals).values({ phase: 0 }).onConflictDoNothing();
}

export async function getPlanState() {
  await ensureSeed();
  const [riskRows, approvalRows, logRows] = await Promise.all([
    db.select().from(risks).orderBy(asc(risks.code)),
    db.select().from(phaseApprovals).where(eq(phaseApprovals.phase, 0)).limit(1),
    db.select().from(systemLog).orderBy(desc(systemLog.id)).limit(8),
  ]);
  return {
    risks: riskRows.map((r) => ({
      id: r.id,
      code: r.code,
      title: r.title,
      category: r.category,
      severity: r.severity,
      mitigation: r.mitigation,
      status: r.status,
    })),
    approval: {
      status: approvalRows[0]?.status ?? "pendiente",
      notes: approvalRows[0]?.notes ?? "",
      updatedAt: approvalRows[0]?.updatedAt?.toISOString() ?? null,
    },
    log: logRows.map((l) => ({ id: l.id, message: l.message, at: l.createdAt.toISOString() })),
  };
}

export type PlanState = Awaited<ReturnType<typeof getPlanState>>;

export async function writeLog(message: string) {
  await db.insert(systemLog).values({ message: `[SYSTEM] ${message}`.slice(0, 300) });
}
