import { getPlanState } from "@/lib/server";
import {
  archLayers,
  assumptions,
  auxModels,
  carouselPlan,
  contradictions,
  costModes,
  engines,
  fallbackVideo,
  folderTree,
  imagePlan,
  licenses,
  localModels,
  navItems,
  recommendations,
  routerLevels,
  serverModels,
  threats,
  tiersHw,
  videoFlow,
  videoQuotas,
  videoRules,
  type ModelRow,
} from "@/lib/plan-data";
import { Badge, Cube, Panel, Section, Td, Th } from "@/components/ui";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { CostCalculator } from "@/components/cost-calculator";
import { RiskRegister } from "@/components/risk-register";
import { ApprovalPanel } from "@/components/approval-panel";

export const dynamic = "force-dynamic";

function ModelTable({ rows }: { rows: ModelRow[] }) {
  return (
    <div className="table-scroll glass">
      <table className="w-full">
        <thead>
          <tr>
            <Th>Modelo</Th>
            <Th>Tamaño</Th>
            <Th>Disco (Q4)</Th>
            <Th>Memoria</Th>
            <Th>Velocidad est.</Th>
            <Th>Licencia</Th>
            <Th>Uso / veredicto</Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((m) => (
            <tr key={m.name}>
              <Td className="font-medium">{m.name}</Td>
              <Td>{m.size}</Td>
              <Td>{m.disk}</Td>
              <Td>{m.ram}</Td>
              <Td>{m.speed}</Td>
              <Td>
                <Badge flag={m.flag}>{m.license}</Badge>
              </Td>
              <Td className="text-mute">{m.role}</Td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function HomePage() {
  const state = await getPlanState();
  const open = state.risks.filter((r) => r.status === "abierto").length;
  const high = state.risks.filter((r) => r.severity === "alta" && r.status === "abierto").length;
  const approvalLabel =
    state.approval.status === "aprobada" ? "Aprobada" : state.approval.status === "cambios" ? "Con cambios" : "Pendiente";

  return (
    <div className="mx-auto grid max-w-[1400px] gap-6 px-4 py-6 lg:grid-cols-[250px_1fr] lg:px-6">
      {/* Menú lateral */}
      <aside className="lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
        <div className="glass flex h-full flex-col gap-4 p-4">
          <div className="flex items-center gap-3">
            <Cube size={36} />
            <div>
              <p className="font-display text-base font-bold leading-tight">AriseGPT</p>
              <p className="text-[11px] text-mute">motor SYSTEM · by yandel.edits</p>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto lg:flex-1 lg:flex-col lg:overflow-y-auto" aria-label="Secciones">
            {navItems.map((n, i) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-mute transition hover:bg-accent/20 hover:text-ink"
              >
                <span className="mr-2 text-[10px] text-accent">{String(i).padStart(2, "0")}</span>
                {n.label}
              </a>
            ))}
          </nav>
          <div>
            <p className="mb-1 text-[11px] uppercase tracking-wider text-mute">Tema</p>
            <ThemeSwitcher />
          </div>
        </div>
      </aside>

      <main className="min-w-0">
        {/* Resumen */}
        <section id="resumen" className="fade-up scroll-mt-6">
          <div className="glass relative overflow-hidden p-6 sm:p-8">
            <div className="absolute -right-6 -top-6 hidden opacity-90 sm:block">
              <Cube size={120} />
            </div>
            <p className="font-display text-xs text-accent">FASE 0 · PLAN — SIN CÓDIGO ANDROID TODAVÍA</p>
            <h1 className="font-display mt-2 text-4xl font-bold sm:text-6xl">
              <span className="neon-text">SYSTEM</span>
            </h1>
            <p className="mt-2 text-lg">Bienvenido, Jugador. SYSTEM está activo.</p>
            <p className="mt-3 max-w-2xl text-sm text-mute">
              Este es el entregable de la Fase 0 de <b className="text-ink">AriseGPT</b>: arquitectura, estructura de carpetas, motores y modelos candidatos, plan de imagen/carrusel/video, proxy de Higgsfield y Kling, modelo de amenazas y riesgos. Es una web interactiva para revisarlo y aprobarlo; el APK se empieza en la Fase 1 tras tu aprobación.
            </p>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Panel title="Estado de la fase">
              <p className="font-display text-2xl font-bold">{approvalLabel}</p>
              <p className="text-xs text-mute">Fase 0 · aprobación del propietario</p>
            </Panel>
            <Panel title="Riesgos abiertos">
              <p className="font-display text-2xl font-bold">{open}</p>
              <p className="text-xs text-mute">{high} de severidad alta · {state.risks.length} en total</p>
            </Panel>
            <Panel title="Modelo local por defecto">
              <p className="font-display text-2xl font-bold">Qwen3-1.7B</p>
              <p className="text-xs text-mute">Q4 · Apache 2.0 · ~1.2 GB</p>
            </Panel>
            <Panel title="Cuota de video gratis">
              <p className="font-display text-2xl font-bold">2 / mes</p>
              <p className="text-xs text-mute">≤ 5 s · 720p · luego, composición</p>
            </Panel>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
            <Panel title="Contradicciones del proyecto y su solución">
              <ul className="space-y-2.5">
                {contradictions.map(([a, b]) => (
                  <li key={a} className="text-sm">
                    <span className="font-medium text-accent2">{a}.</span>{" "}
                    <span className="text-mute">{b}</span>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Registro del sistema">
              <ul className="space-y-1.5 font-mono text-xs">
                {state.log.map((l) => (
                  <li key={l.id} className="text-mute">
                    <span className="text-accent2">{l.message.split("]")[0]}]</span>
                    {l.message.slice(l.message.indexOf("]") + 1)}
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </section>

        {/* Arquitectura */}
        <Section id="arquitectura" index="01" title="Arquitectura de SYSTEM" subtitle="Cuatro capas. Lo esencial vive en el teléfono; el servidor es opcional y el video externo queda aislado tras una interfaz.">
          <div className="space-y-2">
            {archLayers.map((layer, i) => (
              <div key={layer.id}>
                <div className={`glass p-4 ${layer.id === "third" ? "border-dashed" : ""}`}>
                  <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-accent2">{layer.title}</h3>
                    <span className="text-xs text-mute">{layer.note}</span>
                  </div>
                  {layer.nodes.length > 0 && (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                      {layer.nodes.map((n) => (
                        <div key={n} className="rounded-lg border border-line bg-accent/10 px-3 py-2 text-xs">
                          {n}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {i < archLayers.length - 1 && (
                  <div className="flex items-center justify-center gap-2 py-1 text-xs text-mute" aria-hidden>
                    <span className="text-accent">▼</span>
                    {i === 2 ? "interfaz VideoProvider (desacoplada)" : "HTTPS"}
                    <span className="text-accent">▼</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Panel title="Router / Agente: 3 niveles">
              <div className="space-y-2">
                {routerLevels.map(([lvl, name, desc]) => (
                  <div key={lvl} className="flex gap-3 text-sm">
                    <span className="font-display w-8 shrink-0 font-bold text-accent">{lvl}</span>
                    <p>
                      <b>{name}.</b> <span className="text-mute">{desc}</span>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-mute">
                Modos: Offline (todo local) · Online (búsqueda, servidor, video) · Auto (local si no hay red o es simple; sube de nivel y lo avisa). El usuario puede forzar el modo.
              </p>
            </Panel>
            <Panel title="Modos por capacidad detectada">
              <div className="space-y-2">
                {tiersHw.map((t) => (
                  <div key={t.tier} className="rounded-lg border border-line px-3 py-2 text-sm">
                    <p className="font-medium">
                      {t.tier} <span className="text-xs text-mute">· {t.ram}</span>
                    </p>
                    <p className="text-xs text-mute">
                      {t.model} — {t.note}
                    </p>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </Section>

        {/* Carpetas */}
        <Section id="carpetas" index="02" title="Estructura de carpetas" subtitle="Monorepo con módulos Gradle separados: cada motor, proveedor de video y de pagos se puede sustituir sin tocar el resto.">
          <div className="glass overflow-x-auto p-5">
            <pre className="font-mono text-xs leading-relaxed text-ink">{folderTree}</pre>
          </div>
        </Section>

        {/* Motores y modelos */}
        <Section id="motores" index="03" title="Motores de IA local y modelos candidatos" subtitle="Cifras de memoria y velocidad son estimaciones para un teléfono de gama media-alta con cuantización Q4; se medirán en Fase 1–2. Las licencias se verifican en la tarjeta oficial del modelo exacto.">
          <h3 className="font-display mb-2 text-sm text-accent2">Motores de inferencia</h3>
          <div className="table-scroll glass">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>Motor</Th>
                  <Th>Licencia</Th>
                  <Th>Ventajas</Th>
                  <Th>Inconvenientes</Th>
                  <Th>Decisión</Th>
                </tr>
              </thead>
              <tbody>
                {engines.map((e) => (
                  <tr key={e.name}>
                    <Td className="font-medium">{e.name}</Td>
                    <Td>{e.license}</Td>
                    <Td className="text-mute">{e.pros}</Td>
                    <Td className="text-mute">{e.cons}</Td>
                    <Td>
                      <Badge flag={e.flag}>{e.verdict}</Badge>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-display mb-2 mt-6 text-sm text-accent2">Nivel 1 · modelos en el dispositivo</h3>
          <ModelTable rows={localModels} />

          <h3 className="font-display mb-2 mt-6 text-sm text-accent2">Nivel 2 · servidor propio / PC</h3>
          <ModelTable rows={serverModels} />

          <h3 className="font-display mb-2 mt-6 text-sm text-accent2">Modelos auxiliares</h3>
          <div className="table-scroll glass">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>Función</Th>
                  <Th>Candidato</Th>
                  <Th>Licencia</Th>
                  <Th>Notas</Th>
                </tr>
              </thead>
              <tbody>
                {auxModels.map(([a, b, c, d]) => (
                  <tr key={a}>
                    <Td className="font-medium">{a}</Td>
                    <Td>{b}</Td>
                    <Td>{c}</Td>
                    <Td className="text-mute">{d}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-mute">
            Honestidad: SYSTEM local no igualará a los modelos gigantes de la nube. Por eso existen los niveles 2 y 3, y el router avisa cuando sube de nivel. Descarga bajo demanda con progreso, verificación SHA-256 y opción de borrar.
          </p>
        </Section>

        {/* Imagen y carrusel */}
        <Section id="multimedia" index="04" title="Plan de imagen y carruseles">
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="Imagen">
              <ul className="space-y-3">
                {imagePlan.map(([a, b]) => (
                  <li key={a} className="text-sm">
                    <b>{a}.</b> <span className="text-mute">{b}</span>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Carruseles">
              <ol className="list-decimal space-y-2 pl-5 text-sm text-mute marker:text-accent">
                {carouselPlan.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </Panel>
          </div>
        </Section>

        {/* Video */}
        <Section id="video" index="05" title="Proxy de video: Higgsfield + Kling AI" subtitle="Las claves viven solo en tu backend. La app habla con TU proxy, nunca con el proveedor.">
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="Flujo de una generación">
              <ol className="list-decimal space-y-2 pl-5 text-sm text-mute marker:text-accent">
                {videoFlow.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </Panel>
            <div className="space-y-4">
              <Panel title="Cuotas por nivel (configurables en tiers.json)">
                <div className="table-scroll">
                  <table className="w-full">
                    <thead>
                      <tr>
                        <Th>Nivel</Th>
                        <Th>Videos</Th>
                        <Th>Duración</Th>
                        <Th>Res.</Th>
                        <Th>Estado</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {videoQuotas.map((q) => (
                        <tr key={q.tier}>
                          <Td className="font-medium">{q.tier}</Td>
                          <Td>{q.videos}</Td>
                          <Td>{q.dur}</Td>
                          <Td>{q.res}</Td>
                          <Td>
                            <Badge flag={q.flag === "Activo" ? "ok" : "warn"}>{q.flag}</Badge>
                          </Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>
              <Panel title="Reglas de control">
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-mute marker:text-accent">
                  {videoRules.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Panel>
            </div>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Panel title="Respaldo gratuito: video por composición">
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-mute marker:text-accent">
                {fallbackVideo.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Panel>
            <Panel title="Interfaz VideoProvider (diseño)">
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-mute">{`VideoProvider
  estimate(request)  -> costo, duración
  submit(request, idempotencyKey) -> jobId
  status(jobId)      -> queued | running | done | failed
  fetch(jobId)       -> recurso (URL temporal)

Implementaciones:
  HiggsfieldProvider   (principal, incluye Kling)
  KlingDirectProvider  (alternativa)
  CompositionProvider  (gratis, local)`}</pre>
            </Panel>
          </div>
          <h3 className="font-display mb-2 mt-6 text-sm text-accent2">Calculadora de costo de video</h3>
          <CostCalculator />
        </Section>

        {/* Costos */}
        <Section id="costos" index="06" title="Hoja de costos" subtitle="“Gratis para el usuario” no significa “sin costo para el propietario”. Importes aproximados de planificación; verificar con proveedores.">
          <div className="grid gap-4 md:grid-cols-3">
            {costModes.map((c) => (
              <Panel key={c.mode} title={c.mode}>
                <p className="neon-text font-display text-lg font-bold">{c.cost}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-mute marker:text-accent">
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </Panel>
            ))}
          </div>
        </Section>

        {/* Amenazas */}
        <Section id="amenazas" index="07" title="Modelo de amenazas (STRIDE)" subtitle="Base para OWASP MASVS y Mobile Top 10. Ninguna app es 100 % inhackeable: el objetivo es reducir la superficie de ataque y limitar el daño.">
          <div className="table-scroll glass">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>Activo</Th>
                  <Th>Categoría</Th>
                  <Th>Amenaza</Th>
                  <Th>Mitigación</Th>
                </tr>
              </thead>
              <tbody>
                {threats.map((t) => (
                  <tr key={t.asset + t.threat}>
                    <Td className="font-medium">{t.asset}</Td>
                    <Td className="text-accent2">{t.cat}</Td>
                    <Td>{t.threat}</Td>
                    <Td className="text-mute">{t.mit}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Riesgos */}
        <Section id="riesgos" index="08" title="Registro de riesgos" subtitle="Marca cada riesgo como abierto, mitigado o aceptado. Se guarda en la base de datos.">
          <RiskRegister initial={state.risks} />
        </Section>

        {/* Licencias */}
        <Section id="licencias" index="09" title="Auditoría de licencias" subtitle="Regla: Apache 2.0, MIT, BSD u otras que permitan uso comercial expresamente. Lo marcado “Revisar” necesita tu aprobación explícita.">
          <div className="table-scroll glass">
            <table className="w-full">
              <thead>
                <tr>
                  <Th>Componente</Th>
                  <Th>Licencia</Th>
                  <Th>Uso comercial</Th>
                  <Th>Nota</Th>
                </tr>
              </thead>
              <tbody>
                {licenses.map((l) => (
                  <tr key={l.name}>
                    <Td className="font-medium">{l.name}</Td>
                    <Td>{l.license}</Td>
                    <Td>
                      <Badge flag={l.commercial} />
                    </Td>
                    <Td className="text-mute">{l.note}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Decisiones */}
        <Section id="decisiones" index="10" title="Suposiciones y recomendaciones adoptadas" subtitle="No hace falta que contestes nada: si apruebas, se usan estas decisiones por defecto.">
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="Suposiciones">
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-mute marker:text-accent">
                {assumptions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </Panel>
            <Panel title="Mis recomendaciones (por defecto)">
              <ul className="space-y-2">
                {recommendations.map(([a, b]) => (
                  <li key={a} className="text-sm">
                    <b className="text-accent2">{a}:</b> <span className="text-mute">{b}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </Section>

        {/* Aprobación */}
        <Section id="aprobacion" index="11" title="Aprobación del propietario">
          <ApprovalPanel
            status={state.approval.status}
            notes={state.approval.notes}
            updatedAt={state.approval.updatedAt}
          />
        </Section>

        <footer className="border-t border-line py-6 text-center text-xs text-mute">
          AriseGPT · motor SYSTEM · created by yandel.edits
        </footer>
      </main>
    </div>
  );
}
