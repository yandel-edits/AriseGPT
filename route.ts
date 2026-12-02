import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { risks } from "@/db/schema";
import { writeLog } from "@/lib/server";

export const dynamic = "force-dynamic";

const allowed = ["abierto", "mitigado", "aceptado"];

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const riskId = Number(id);
  if (!Number.isInteger(riskId)) {
    return NextResponse.json({ error: "id inválido" }, { status: 400 });
  }
  const body = (await req.json().catch(() => null)) as { status?: string } | null;
  if (!body?.status || !allowed.includes(body.status)) {
    return NextResponse.json({ error: "estado inválido" }, { status: 400 });
  }
  const [row] = await db
    .update(risks)
    .set({ status: body.status, updatedAt: new Date() })
    .where(eq(risks.id, riskId))
    .returning();
  if (!row) return NextResponse.json({ error: "no encontrado" }, { status: 404 });
  await writeLog(`Riesgo ${row.code} marcado como ${row.status}.`);
  return NextResponse.json({ ok: true, risk: row });
}
