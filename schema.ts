import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

/** Registro de riesgos de la Fase 0 (editable por el propietario). */
export const risks = pgTable("risks", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  severity: text("severity").notNull(), // alta | media | baja
  mitigation: text("mitigation").notNull(),
  status: text("status").notNull().default("abierto"), // abierto | mitigado | aceptado
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/** Aprobación del propietario por fase (criterio de aceptación de la Fase 0). */
export const phaseApprovals = pgTable("phase_approvals", {
  id: serial("id").primaryKey(),
  phase: integer("phase").notNull().unique(),
  status: text("status").notNull().default("pendiente"), // pendiente | aprobada | cambios
  notes: text("notes").notNull().default(""),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/** Registro estilo "[SYSTEM]" de eventos del documento. */
export const systemLog = pgTable("system_log", {
  id: serial("id").primaryKey(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
