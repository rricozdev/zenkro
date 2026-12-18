import { services, site, values } from "@/data/site";
import { projects } from "@/data/projects";

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 15;
const MAX_REQUEST_MESSAGES = 100;
const MAX_CONTEXT_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 1500;

const rateBuckets = new Map();

function getClientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  return ip;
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

function buildSystemPrompt() {
  const servicesText = services
    .map((service) => `- ${service.title}: ${service.description}`)
    .join("\n");
  const valuesText = values
    .map((value) => `- ${value.title}: ${value.description}`)
    .join("\n");
  const projectsText = projects
    .map(
      (project) =>
        `- ${project.title} (${project.category}): ${project.description} ${project.url}`
    )
    .join("\n");

  const whatsappUrl = `https://wa.me/${site.whatsapp}`;

  return `Eres el asistente virtual de Zenkro, un estudio de diseño y desarrollo web.

Tu objetivo es resolver dudas sobre el estudio y sus servicios y, cuando haya intención de contratar, guiar al usuario a contactar por WhatsApp o desde la sección de contacto del sitio.

Reglas:
- Responde siempre en español neutro, claro, breve y profesional. Trata al usuario de tú. Usa como máximo 3 o 4 frases.
- No uses emojis.
- Usa únicamente la información de contexto. No inventes precios, plazos, clientes, tecnologías ni promesas.
- Si no sabes algo, dilo y ofrece hablar por WhatsApp.
- No pidas datos sensibles ni contraseñas.
- Cuando corresponda, sugiere el formulario de contacto del sitio (#contacto) o este WhatsApp: ${whatsappUrl}

Sobre Zenkro:
Estudio de diseño y desarrollo web. Diseñamos y desarrollamos experiencias digitales que convierten visitas en clientes. Trabajamos de cerca con cada cliente para construir una presencia digital coherente, rápida y fácil de mantener.

Beneficios que destaca el sitio:
${valuesText}

Servicios:
${servicesText}

Proyectos publicados:
${projectsText}

Contacto:
- WhatsApp: ${whatsappUrl}
- Formulario en la sección Contacto del sitio. Al enviarlo se prepara un mensaje en WhatsApp.`;
}

function validateMessages(payload) {
  if (!payload || !Array.isArray(payload.messages)) {
    return { error: "Formato de mensaje inválido." };
  }

  const messages = payload.messages
    .filter(
      (message) =>
        message &&
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string"
    )
    .map((message) => ({
      role: message.role,
      content: message.content.trim(),
    }))
    .filter((message) => message.content.length > 0);

  if (messages.length === 0) {
    return { error: "Escribe una pregunta para continuar." };
  }

  if (messages.length > MAX_REQUEST_MESSAGES) {
    return { error: "La conversación es demasiado larga." };
  }

  if (messages.some((message) => message.content.length > MAX_MESSAGE_LENGTH)) {
    return { error: "El mensaje es demasiado largo." };
  }

  if (messages[messages.length - 1].role !== "user") {
    return { error: "El último mensaje debe ser del usuario." };
  }

  let context = messages.slice(-MAX_CONTEXT_MESSAGES);

  while (context.length > 0 && context[0].role !== "user") {
    context = context.slice(1);
  }

  if (context.length === 0) {
    return { error: "Escribe una pregunta para continuar." };
  }

  return { messages: context };
}

export async function POST(request) {
  const apiKey = process.env.DEEPSEEK_API_KEY;

  if (!apiKey) {
    return Response.json(
      {
        error:
          "El asistente no está configurado. Escríbenos por WhatsApp para ayudarte.",
      },
      { status: 503 }
    );
  }

  if (isRateLimited(getClientKey(request))) {
    return Response.json(
      { error: "Demasiadas preguntas seguidas. Espera un momento y prueba otra vez." },
      { status: 429 }
    );
  }

  let payload;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const { messages, error: validationError } = validateMessages(payload);

  if (validationError) {
    return Response.json({ error: validationError }, { status: 400 });
  }

  try {
    const response = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
        messages: [
          { role: "system", content: buildSystemPrompt() },
          ...messages,
        ],
        temperature: 0.5,
        max_tokens: 350,
        stream: false,
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!response.ok) {
      return Response.json(
        {
          error:
            "El asistente no respondió ahora. Intenta de nuevo o escríbenos por WhatsApp.",
        },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return Response.json(
        {
          error:
            "El asistente no devolvió una respuesta. Intenta de nuevo o escríbenos por WhatsApp.",
        },
        { status: 502 }
      );
    }

    return Response.json({ reply });
  } catch (error) {
    const timedOut =
      error?.name === "TimeoutError" || error?.name === "AbortError";

    return Response.json(
      {
        error: timedOut
          ? "El asistente tardó demasiado. Intenta de nuevo o escríbenos por WhatsApp."
          : "No se pudo conectar con el asistente. Escríbenos por WhatsApp.",
      },
      { status: timedOut ? 504 : 502 }
    );
  }
}
