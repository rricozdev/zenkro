const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const projectTypes = new Set([
  "Diseño y desarrollo web",
  "Comercio electrónico",
  "Software a medida",
  "Automatización de procesos",
  "Inteligencia artificial",
  "Otro",
]);
const rateBuckets = new Map();

function cleanField(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function cleanMultiline(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLength);
}

function getClientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key) {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now - bucket.start > WINDOW_MS) {
    rateBuckets.set(key, { start: now, count: 1 });
    return false;
  }

  bucket.count += 1;
  return bucket.count > MAX_REQUESTS_PER_WINDOW;
}

export async function POST(request) {
  if (isRateLimited(getClientKey(request))) {
    return Response.json(
      {
        ok: false,
        error:
          "Recibimos varios mensajes seguidos. Espera un momento o escríbenos por WhatsApp.",
      },
      { status: 429 }
    );
  }

  let payload;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "El formato del mensaje no es válido." },
      { status: 400 }
    );
  }

  const name = cleanField(payload?.name, 120);
  const email = cleanField(payload?.email, 180);
  const company = cleanField(payload?.company, 160);
  const projectType = cleanField(payload?.projectType, 80);
  const budget = cleanField(payload?.budget, 120);
  const description = cleanMultiline(payload?.description, 4000);

  if (!name || name.length < 2) {
    return Response.json(
      { ok: false, error: "Escribe tu nombre." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json(
      { ok: false, error: "Revisa el formato del correo electrónico." },
      { status: 400 }
    );
  }

  if (!projectTypes.has(projectType)) {
    return Response.json(
      { ok: false, error: "Elige un tipo de proyecto válido." },
      { status: 400 }
    );
  }

  if (!description || description.length < 20) {
    return Response.json(
      { ok: false, error: "Añade un poco más de contexto al proyecto." },
      { status: 400 }
    );
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return Response.json(
      {
        ok: false,
        error:
          "El formulario todavía no tiene un canal de envío configurado. Escríbenos por WhatsApp para no perder tu solicitud.",
      },
      { status: 503 }
    );
  }

  const text = [
    "Nueva solicitud desde la página de contacto de Zenkro",
    `Nombre: ${name}`,
    `Correo: ${email}`,
    company ? `Empresa: ${company}` : null,
    `Tipo de proyecto: ${projectType}`,
    budget ? `Presupuesto estimado: ${budget}` : null,
    "",
    "Descripción:",
    description,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(15_000),
      }
    );

    if (!response.ok) {
      return Response.json(
        {
          ok: false,
          error:
            "No pudimos enviar tu mensaje en este momento. Escríbenos por WhatsApp para no perder tu solicitud.",
        },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json(
      {
        ok: false,
        error:
          "No pudimos conectar con el canal de envío. Revisa tu conexión o escríbenos por WhatsApp.",
      },
      { status: 502 }
    );
  }
}
