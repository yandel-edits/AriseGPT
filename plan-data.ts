// Contenido de la Fase 0 de AriseGPT / SYSTEM.
// IMPORTANTE: cifras de velocidad, memoria y precios son ESTIMACIONES de planificación.
// Todo debe verificarse (tarjeta oficial del modelo, documentación del proveedor y medición en dispositivo real).

export type Flag = "ok" | "warn" | "no";

export const navItems = [
  { id: "resumen", label: "Resumen" },
  { id: "arquitectura", label: "Arquitectura" },
  { id: "carpetas", label: "Carpetas" },
  { id: "motores", label: "Motores y modelos" },
  { id: "multimedia", label: "Imagen · Carrusel" },
  { id: "video", label: "Proxy de video" },
  { id: "costos", label: "Costos" },
  { id: "amenazas", label: "Amenazas (STRIDE)" },
  { id: "riesgos", label: "Riesgos" },
  { id: "licencias", label: "Licencias" },
  { id: "decisiones", label: "Decisiones" },
  { id: "aprobacion", label: "Aprobación" },
];

export const contradictions = [
  ["Video de pago vs. “todo gratis”", "Cuota gratuita por usuario + tope global diario + caché; al agotarse, cae a video por composición gratuito."],
  ["Video externo vs. SYSTEM propio", "Interfaz VideoProvider desacoplada: se cambia o elimina el proveedor sin tocar el resto."],
  ["Claves de API vs. seguridad", "Claves solo en el backend (gestor de secretos). El APK no contiene ningún secreto."],
  ["Modelo local débil vs. calidad", "3 niveles: local ligero → servidor propio → RAG + herramientas + verificación. El router avisa al subir de nivel."],
  ["Video online vs. modo offline", "Sin red: solicitud en cola + video por composición local (diapositivas animadas, voz, subtítulos)."],
  ["Licencias vs. monetización", "Auditoría por fase, archivo LICENSES y rechazo de modelos solo no comerciales."],
];

export const archLayers = [
  {
    id: "device",
    title: "Capa 1 · Dispositivo Android (APK)",
    note: "Funciona 100 % sin servidor propio",
    nodes: [
      "UI Compose · temas Living / System",
      "Router / Agente (JSON function-calling)",
      "Motor LLM local (llama.cpp · GGUF)",
      "RAG: SQLite + embeddings locales",
      "Memoria cifrada (SQLCipher)",
      "Imagen ligera local",
      "Voz: Whisper + TTS local",
      "Sandbox código + WebView artefactos",
      "Video por composición (gratis)",
      "WorkManager · colas · recordatorios",
    ],
  },
  {
    id: "net",
    title: "Capa 2 · Canal seguro",
    note: "TLS 1.2+ · certificate pinning · Play Integrity · tokens cortos con refresh rotatorio",
    nodes: [],
  },
  {
    id: "backend",
    title: "Capa 3 · Backend propio (opcional)",
    note: "Casero (PC) o nube. Contenedores aislados tras reverse proxy / WAF",
    nodes: [
      "API Gateway · Auth · Rate limit",
      "LLM grande (Ollama / llama.cpp server)",
      "SearXNG autoalojado + extractor",
      "Imagen en servidor (GPU)",
      "Video Proxy · cuotas · caché · libro de costos",
      "PostgreSQL + Valkey/Redis",
      "Gestor de secretos",
      "Panel de administración",
    ],
  },
  {
    id: "third",
    title: "Capa 4 · Terceros (SOLO video)",
    note: "Detrás de la interfaz VideoProvider — reemplazable",
    nodes: ["Higgsfield API (incluye modelos Kling)", "Kling AI API directa (alternativa)"],
  },
];

export const folderTree = `arisegpt/
├── android/                         # APK (Kotlin · Compose · MVVM/Clean · Hilt)
│   ├── app/                         # Application, navegación, temas (Living / System)
│   ├── core/
│   │   ├── designsystem/            # Material 3 personalizado, glass panels, cubo 3D
│   │   ├── database/                # Room + SQLCipher
│   │   ├── network/                 # OkHttp, pinning, network_security_config
│   │   ├── security/                # Keystore, integridad, anti-tamper, biometría
│   │   └── common/
│   ├── ai/
│   │   ├── engine-api/              # interfaz LlmEngine (desacopla el motor)
│   │   ├── engine-llamacpp/         # JNI llama.cpp (por defecto)
│   │   ├── engine-mediapipe/        # alternativa (opcional)
│   │   ├── router/                  # intención → módulo + nivel de modelo
│   │   ├── rag/                     # chunking, embeddings, búsqueda vectorial
│   │   ├── tools/                   # búsqueda, calculadora, código, calendario
│   │   └── safety/                  # anti prompt-injection, confirmaciones
│   ├── video/
│   │   ├── provider-api/            # interfaz VideoProvider
│   │   ├── provider-remote/         # cliente de TU proxy (nunca ve claves)
│   │   └── provider-composition/    # video gratis: diapositivas + voz + subtítulos
│   ├── billing/
│   │   ├── billing-api/             # interfaz BillingProvider
│   │   └── billing-noop/            # implementación vacía (sin pagos)
│   ├── feature/
│   │   ├── home/  chat/  search/  knowledge/  code/  artifacts/
│   │   ├── plans/  mindmap/  memory/  image/  carousel/  video/
│   │   ├── voice/  connectors/  skills/  gamification/  settings/
│   └── config/
│       ├── tiers.json               # Gratis / Pro / Max (sin lógica de pago)
│       └── flags.json               # feature flags (apagados por defecto)
├── backend/                         # FastAPI (Python) — a confirmar vs Node.js
│   ├── gateway/                     # auth, rate limit, validación
│   ├── video_proxy/                 # cuotas, idempotencia, caché, costos, tope
│   ├── inference/                   # Ollama / llama.cpp server
│   ├── search/                      # SearXNG + extractor
│   ├── moderation/
│   ├── admin/                       # panel de gasto y usuarios
│   └── deploy/                      # docker-compose, reverse proxy, backups
├── docs/                            # arquitectura, STRIDE, MASVS, guía de publicación
├── tests/                           # unitarias, instrumentadas, fuzzing, DAST
├── .github/workflows/               # CI: lint, SAST, escaneo de dependencias, firma
└── LICENSES/                        # dependencias y modelos con su licencia`;

export interface EngineRow {
  name: string;
  license: string;
  pros: string;
  cons: string;
  verdict: string;
  flag: Flag;
}

export const engines: EngineRow[] = [
  {
    name: "llama.cpp (JNI)",
    license: "MIT",
    pros: "Formato GGUF, enorme catálogo de modelos, cuantización Q4/Q5, CPU y GPU (Vulkan/OpenCL según dispositivo)",
    cons: "Hay que mantener el puente JNI y la compilación NDK",
    verdict: "Recomendado por defecto",
    flag: "ok",
  },
  {
    name: "MLC LLM",
    license: "Apache 2.0",
    pros: "Aceleración GPU móvil, buen rendimiento en algunos chips",
    cons: "Compilación por modelo y por dispositivo más compleja",
    verdict: "Alternativa / benchmark en Fase 1",
    flag: "ok",
  },
  {
    name: "MediaPipe LLM Inference",
    license: "Apache 2.0",
    pros: "API sencilla de Google, integración rápida",
    cons: "Catálogo más limitado; Google parece estar migrando a LiteRT-LM (verificar estado actual)",
    verdict: "Opcional detrás de LlmEngine",
    flag: "warn",
  },
  {
    name: "ONNX Runtime (+ GenAI)",
    license: "MIT",
    pros: "Ideal para modelos auxiliares: embeddings, Whisper, imagen",
    cons: "Para LLM grande es menos maduro que llama.cpp en móvil",
    verdict: "Solo auxiliares",
    flag: "ok",
  },
];

export interface ModelRow {
  name: string;
  size: string;
  disk: string;
  ram: string;
  speed: string;
  license: string;
  role: string;
  flag: Flag;
}

export const localModels: ModelRow[] = [
  { name: "Qwen3-0.6B", size: "0.6B", disk: "~0.5 GB", ram: "~1 GB", speed: "25–50 t/s", license: "Apache 2.0", role: "Gama baja, tareas simples", flag: "ok" },
  { name: "Qwen3-1.7B", size: "1.7B", disk: "~1.2 GB", ram: "~2 GB", speed: "12–25 t/s", license: "Apache 2.0", role: "POR DEFECTO (gama media, 4–6 GB RAM)", flag: "ok" },
  { name: "Qwen3-4B", size: "4B", disk: "~2.6 GB", ram: "~4 GB", speed: "5–12 t/s", license: "Apache 2.0", role: "Gama alta (≥ 8 GB RAM)", flag: "ok" },
  { name: "Phi-4-mini (3.8B)", size: "3.8B", disk: "~2.5 GB", ram: "~4 GB", speed: "5–10 t/s", license: "MIT", role: "Razonamiento y código, gama alta", flag: "ok" },
  { name: "SmolLM2-1.7B-Instruct", size: "1.7B", disk: "~1.1 GB", ram: "~2 GB", speed: "12–25 t/s", license: "Apache 2.0", role: "Alternativa ligera (español más débil)", flag: "ok" },
  { name: "Gemma 3 (1B / 3n)", size: "1B–~5B", disk: "0.8–3 GB", ram: "2–4 GB", speed: "variable", license: "Gemma Terms of Use (propia, no OSI)", role: "Excelente, pero la licencia tiene condiciones: revisar antes", flag: "warn" },
  { name: "Llama 3.2 (1B / 3B)", size: "1B–3B", disk: "0.8–2 GB", ram: "2–3.5 GB", speed: "8–25 t/s", license: "Llama Community License", role: "Condiciones propias (límites, atribución): revisar", flag: "warn" },
  { name: "Qwen2.5-3B", size: "3B", disk: "~2 GB", ram: "~3.5 GB", speed: "8–15 t/s", license: "Qwen Research (no comercial)", role: "RECHAZADO por la regla de licencias", flag: "no" },
];

export const serverModels: ModelRow[] = [
  { name: "Qwen3-14B", size: "14B", disk: "~9 GB (Q4)", ram: "~12 GB VRAM/RAM", speed: "GPU 30–60 t/s", license: "Apache 2.0", role: "Nivel 2: buen equilibrio", flag: "ok" },
  { name: "Qwen3-30B-A3B (MoE)", size: "30B (3B activos)", disk: "~18 GB (Q4)", ram: "~20 GB", speed: "rápido para su tamaño", license: "Apache 2.0", role: "Nivel 2: calidad alta, bajo costo por token", flag: "ok" },
  { name: "gpt-oss-20b", size: "21B (MoE)", disk: "~13 GB", ram: "~16 GB", speed: "GPU 30–80 t/s", license: "Apache 2.0", role: "Nivel 2: razonamiento y herramientas", flag: "ok" },
];

export const auxModels = [
  ["Embeddings (RAG)", "multilingual-e5-small / bge-small", "MIT", "~120 MB, multilingüe"],
  ["Dictado", "Whisper tiny/base vía whisper.cpp", "MIT", "tiny ~75 MB, base ~140 MB"],
  ["Lectura (TTS)", "Kokoro-82M (ONNX) o TTS del sistema Android", "Apache 2.0 / SO", "Verificar licencia de cada voz; Piper tiene cambios de licencia entre repositorios"],
  ["Imagen local", "Stable Diffusion 1.5 cuantizado (ONNX/NPU)", "CreativeML OpenRAIL-M", "Uso comercial permitido con restricciones de uso: revisar"],
  ["Imagen servidor", "FLUX.1 [schnell]", "Apache 2.0", "~12B, requiere GPU; 4 pasos"],
  ["Imagen — rechazados", "SDXL-Turbo, FLUX.1 [dev]", "No comercial", "Descartados por regla de licencias"],
];

export const tiersHw = [
  { tier: "Gama baja", ram: "≤ 4 GB", model: "Qwen3-0.6B + servidor/online para lo difícil", note: "Chat corto, resúmenes, planes" },
  { tier: "Gama media", ram: "6 GB", model: "Qwen3-1.7B (Q4)", note: "Experiencia principal objetivo" },
  { tier: "Gama alta", ram: "8–12+ GB", model: "Qwen3-4B / Phi-4-mini (Q4)", note: "Código y razonamiento mejorados" },
];

export const routerLevels = [
  ["N1", "Modelo ligero local", "Saludos, resúmenes cortos, planes, mapas, memoria"],
  ["N2", "Modelo abierto grande en tu servidor/PC", "Razonamiento largo, código complejo, documentos grandes"],
  ["N3", "RAG + herramientas + verificación", "Datos actuales con citas, cálculo, ejecución de código, auto-revisión"],
];

export const imagePlan = [
  ["Texto → imagen (local)", "SD 1.5 cuantizado, 512 px, 20–25 pasos. Estimado: 20–90 s en gama alta con NPU/GPU; minutos en CPU. A medir en Fase 5."],
  ["Texto → imagen (servidor)", "FLUX.1 schnell, 4 pasos. Estimado 3–10 s con GPU dedicada. Cola de trabajos con vista previa progresiva."],
  ["Cola y progreso", "WorkManager en el dispositivo; cola en el backend. Cancelación y reintento idempotente."],
  ["Seguridad de contenido", "Filtro de prompts y de resultados antes de mostrar/compartir."],
];

export const carouselPlan = [
  "El LLM produce JSON estricto: título, tono, N diapositivas {titular, texto, prompt_imagen}.",
  "Coherencia visual: misma semilla/estilo base, paleta del tema y plantilla propia.",
  "Imágenes del módulo Imagen (local o servidor), generadas en cola.",
  "Render con Compose a Bitmap → exportar PNG por diapositiva o PDF único.",
  "Edición manual de textos y reordenado antes de exportar.",
];

export const videoFlow = [
  "El usuario pide un video (texto→video o imagen→video con una imagen generada).",
  "El backend autentica (token + Play Integrity), aplica rate limit y modera el prompt.",
  "Valida cuota del usuario y tope global diario; consulta el endpoint de estimación de precio.",
  "Idempotency-Key: si la solicitud ya existe, devuelve la misma (no cobra doble). Revisa la caché por hash de entrada.",
  "Llama a Higgsfield (o Kling directo) → recibe un job_id asíncrono. Registra el costo estimado.",
  "La app consulta el estado (polling / push). Se registra el costo real al terminar.",
  "El backend descarga el resultado, lo modera, lo guarda cifrado y entrega una URL firmada y temporal.",
  "Si falla: reembolso de cuota (según la política del proveedor) y ofrece video por composición gratis.",
];

export const videoQuotas = [
  { tier: "Gratis", videos: "2 / mes", dur: "≤ 5 s", res: "720p", model: "Kling 2.5 (más barato)", flag: "Activo" },
  { tier: "Pro", videos: "20 / mes", dur: "≤ 10 s", res: "1080p", model: "Kling 2.5 / 3.0", flag: "Apagado" },
  { tier: "Max", videos: "60 / mes", dur: "≤ 10 s", res: "1080p", model: "Kling 3.0", flag: "Apagado" },
];

export const videoRules = [
  "Tope global diario de gasto: al llegar, el video externo se bloquea y se usa solo composición.",
  "Alerta al propietario cuando el saldo prepago baja del umbral configurado.",
  "BYOK opcional: el usuario pone su propia clave, cifrada con Keystore; si se usa, no consume tu cuota.",
  "Sin red: la solicitud queda en cola local y se ofrece composición local inmediata.",
  "Antes de construir: verificar términos, uso comercial del contenido, reembolsos y límites en la documentación oficial.",
];

export const fallbackVideo = [
  "Ken Burns (zoom/paneo) sobre imágenes generadas + transiciones.",
  "Voz con TTS local y subtítulos sincronizados (Whisper para alinear).",
  "Codificación con Media3 Transformer (Apache 2.0). FFmpegKit fue retirado en 2025 (verificar): si se quiere FFmpeg, compilar uno propio con licencia LGPL.",
];

export const costModes = [
  {
    mode: "A · 100 % local",
    cost: "$0 / mes para ti",
    items: ["Todo en el teléfono", "Sin búsqueda web propia ni video externo", "Solo la cuota de Google Play (pago único, verificar importe)"],
  },
  {
    mode: "B · Servidor casero",
    cost: "≈ electricidad + dominio",
    items: ["PC/mini-servidor con GPU de consumo (inversión inicial propia)", "Túnel o IP fija + dominio (≈ $1–2 / mes)", "Sin SLA: disponibilidad depende de tu red"],
  },
  {
    mode: "C · Nube",
    cost: "≈ $30–150 / mes (estimado)",
    items: ["VPS CPU para gateway + DB + SearXNG (≈ $10–30 / mes)", "GPU bajo demanda para LLM/imagen (≈ $0.4–1.5 / hora, solo si se usa)", "Video: variable, ver calculadora"],
  },
];

export const threats = [
  { asset: "Claves de Higgsfield/Kling", cat: "Divulgación de información", threat: "Extracción desde el APK o tráfico", mit: "Solo en backend + gestor de secretos + rotación. El APK no tiene secretos." },
  { asset: "Saldo de video", cat: "Denegación / abuso", threat: "Bots o clientes falsos agotan el presupuesto", mit: "Play Integrity, rate limit, cuotas por usuario, tope global, CAPTCHA, idempotencia." },
  { asset: "Identidad de usuario", cat: "Suplantación (Spoofing)", threat: "Robo o reutilización de token", mit: "Tokens cortos + refresh rotatorio, Keystore, biometría opcional." },
  { asset: "Datos locales (chats, memoria)", cat: "Divulgación de información", threat: "Teléfono robado o backup extraído", mit: "SQLCipher, EncryptedSharedPreferences, allowBackup=false, FLAG_SECURE." },
  { asset: "Binario de la app", cat: "Manipulación (Tampering)", threat: "APK modificado o con hooks", mit: "Verificación de firma/checksum, R8, detección root/debugger, Play Integrity." },
  { asset: "Modelos descargados", cat: "Manipulación", threat: "Modelo troyanizado o paquete alterado", mit: "Hash SHA-256 + firma, HTTPS con pinning, borrado seguro." },
  { asset: "Instrucciones del agente", cat: "Elevación de privilegios", threat: "Prompt injection desde web/archivos/conectores", mit: "Todo contenido externo es DATO; permisos por herramienta; confirmación del usuario antes de acciones con efectos." },
  { asset: "Sandbox de código/artefactos", cat: "Elevación de privilegios", threat: "Escape del WebView o intérprete", mit: "WebView sin red/file://, sin bridges JS, CSP estricta, proceso aislado." },
  { asset: "Canal de red", cat: "Manipulación / Divulgación", threat: "MITM", mit: "TLS 1.2+, certificate pinning, sin tráfico en claro." },
  { asset: "Registros y auditoría", cat: "Repudio", threat: "Negar una acción o falta de trazas", mit: "Logs de auditoría firmados, sin datos sensibles, alertas." },
  { asset: "Skills / plugins", cat: "Elevación de privilegios", threat: "Skill malicioso", mit: "Manifiesto con permisos declarados, firma, sandbox, desactivable." },
  { asset: "Contenido generado", cat: "Divulgación / legal", threat: "Contenido ilegal o dañino en imagen/video", mit: "Moderación de prompts y resultados según políticas del proveedor y la ley." },
];

export const riskSeeds = [
  { code: "R-01", title: "El modelo local no iguala a los modelos gigantes en la nube", category: "Calidad", severity: "alta", mitigation: "Router de 3 niveles, aviso honesto al usuario, RAG + herramientas." },
  { code: "R-02", title: "Rendimiento muy desigual según la gama del teléfono", category: "Rendimiento", severity: "alta", mitigation: "Detección de capacidad, modelos por gama, tiempos medidos en dispositivos reales." },
  { code: "R-03", title: "Precio, disponibilidad o términos de Higgsfield/Kling cambian", category: "Dependencia", severity: "alta", mitigation: "VideoProvider desacoplado, estimación de precio previa, respaldo por composición." },
  { code: "R-04", title: "Gasto de video descontrolado por abuso", category: "Costos", severity: "alta", mitigation: "Cuotas, tope global diario, alertas de saldo, idempotencia, caché." },
  { code: "R-05", title: "Licencia de un modelo no permite uso comercial", category: "Legal", severity: "alta", mitigation: "Auditoría por fase, archivo LICENSES, solo Apache/MIT/BSD salvo aprobación expresa." },
  { code: "R-06", title: "Prompt injection a través de web, archivos o conectores", category: "Seguridad", severity: "alta", mitigation: "Contenido externo tratado como dato, confirmaciones, permisos mínimos por herramienta." },
  { code: "R-07", title: "Consumo de batería, calor y memoria con LLM local", category: "Rendimiento", severity: "media", mitigation: "Límites de hilos, modelos cuantizados, pausa por temperatura, descarga de modelo en reposo." },
  { code: "R-08", title: "Políticas de Google Play (IA generativa, contenido, privacidad)", category: "Legal", severity: "media", mitigation: "Moderación, botón de reportar, política de privacidad, revisión antes de Fase 9." },
  { code: "R-09", title: "Librerías con licencias copyleft (SearXNG AGPL, FFmpeg GPL)", category: "Legal", severity: "media", mitigation: "Ejecutar SearXNG como servicio separado sin modificar; FFmpeg compilado como LGPL o usar Media3." },
  { code: "R-10", title: "Imagen en dispositivo demasiado lenta", category: "Rendimiento", severity: "media", mitigation: "Cola, vista previa progresiva, nivel servidor, expectativas claras." },
  { code: "R-11", title: "Un solo desarrollador/propietario: alcance muy grande", category: "Proyecto", severity: "media", mitigation: "Fases con criterios de aceptación, MVP en Fase 1–2, revisión de alcance en cada fase." },
  { code: "R-12", title: "Servidor casero sin disponibilidad garantizada", category: "Operación", severity: "baja", mitigation: "El modo offline cubre lo esencial; migrar a nube si crece el uso." },
];

export const licenses: { name: string; license: string; commercial: Flag; note: string }[] = [
  { name: "Kotlin, Jetpack Compose, Room, Hilt, WorkManager", license: "Apache 2.0", commercial: "ok", note: "Sin restricciones relevantes" },
  { name: "llama.cpp / whisper.cpp", license: "MIT", commercial: "ok", note: "Incluir aviso de copyright" },
  { name: "SQLCipher (Community)", license: "BSD-style", commercial: "ok", note: "Verificar términos de la edición usada" },
  { name: "ONNX Runtime", license: "MIT", commercial: "ok", note: "" },
  { name: "Qwen3 / SmolLM2 / gpt-oss", license: "Apache 2.0", commercial: "ok", note: "Verificar tarjeta del modelo exacto" },
  { name: "Phi-4-mini, bge/e5 embeddings", license: "MIT", commercial: "ok", note: "" },
  { name: "Gemma", license: "Gemma Terms of Use", commercial: "warn", note: "Permite uso comercial con condiciones propias; revisar" },
  { name: "Llama 3.2", license: "Llama Community License", commercial: "warn", note: "Condiciones propias y atribución" },
  { name: "SD 1.5", license: "CreativeML OpenRAIL-M", commercial: "warn", note: "Uso comercial con restricciones de uso" },
  { name: "Qwen2.5-3B, SDXL-Turbo, FLUX dev", license: "No comercial", commercial: "no", note: "Rechazados" },
  { name: "SearXNG", license: "AGPL-3.0", commercial: "warn", note: "Usar sin modificar y como servicio aparte; si se modifica, publicar cambios" },
  { name: "Redis (≥ 7.4)", license: "RSALv2 / SSPL (Redis 8 añade AGPL)", commercial: "warn", note: "Recomendado: Valkey (BSD-3-Clause)" },
  { name: "FastAPI, PostgreSQL, Ollama", license: "MIT / PostgreSQL / MIT", commercial: "ok", note: "" },
  { name: "Higgsfield y Kling (servicios)", license: "Términos de servicio del proveedor", commercial: "warn", note: "Verificar uso comercial del contenido y reembolsos" },
];

export const assumptions = [
  "Solo web/Android: sin iOS en esta versión.",
  "Mínimo Android 10 (API 29), idioma principal español, inglés secundario.",
  "El propietario dispone de una PC o cuenta en la nube para el nivel 2 (opcional).",
  "Las tarifas de video son las de tu documento (Kling 2.5 ≈ $0.042/s, Kling 3.0 ≈ $0.112/s, recarga mínima ≈ $5) y se deben verificar.",
  "No he podido ejecutar nada en un dispositivo real: todas las velocidades son estimaciones hasta la Fase 1–2.",
];

export const recommendations = [
  ["Motor local", "llama.cpp (JNI) tras la interfaz LlmEngine; benchmark contra MLC en Fase 1."],
  ["Modelo por defecto", "Qwen3-1.7B Q4 (Apache 2.0); Qwen3-4B en gama alta; 0.6B en gama baja."],
  ["Backend", "FastAPI + PostgreSQL + Valkey en Docker."],
  ["Proveedor de video", "Higgsfield API (incluye Kling) como principal; Kling directo como alternativa."],
  ["Cuota gratuita", "2 videos/mes de ≤ 5 s a 720p por usuario, con tope global diario."],
  ["Búsqueda", "SearXNG sin modificar + Wikipedia/Wikidata/OSM; citas obligatorias."],
  ["Tema por defecto", "Auto: Living de día, System de noche. El usuario puede fijar uno."],
  ["Fase 1", "Se limitará a UI, navegación, Inicio y chat offline con Qwen3-1.7B."],
];
