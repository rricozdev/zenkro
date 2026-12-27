import {
  LifeBuoyIcon,
  SearchIcon,
  SparklesIcon,
  WrenchIcon,
} from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatOpenButton from "@/components/chat/ChatOpenButton";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import FaqAccordion from "./FaqAccordion";
import styles from "./Automatizacion.module.css";

const title = "IA y automatización para pymes | Zenkro";
const description =
  "Asesores con IA en tu web y automatización de tareas repetitivas para pymes. Diagnóstico, prototipo, implementación y soporte.";
const ogImage = {
  url: "/og.webp",
  width: 1200,
  height: 630,
  type: "image/webp",
  alt: "Zenkro — IA y automatización para pymes",
};

export const metadata = {
  title,
  description,
  alternates: { canonical: "/automatizacion" },
  openGraph: {
    url: "/automatizacion",
    title,
    description,
    locale: "es_ES",
    type: "website",
    siteName: "Zenkro",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hola, vengo desde la web de Zenkro y quiero automatizar una tarea de mi negocio."
)}`;

const services = [
  {
    title: "Asesor con IA en tu web",
    description:
      "Un asistente configurado con información de tu negocio que responde dudas en tu sitio, resuelve preguntas frecuentes y guía al visitante al siguiente paso. Puede pedir autorización antes de registrar datos y derivar a WhatsApp cuando hace falta.",
    image: "/automatizacion/asesor-ia-web.webp",
    alt: "Asesor con IA respondiendo dudas en un sitio web",
  },
  {
    title: "Automatización de tareas",
    description:
      "Conectamos las herramientas que ya usas para que lo repetitivo ocurra solo: registro de solicitudes, avisos internos, envío de información, seguimiento de clientes interesados y tareas administrativas. Definimos reglas claras y dejamos cada proceso documentado.",
    image: "/automatizacion/automatizacion-tareas.webp",
    alt: "Flujo de tareas automatizadas entre herramientas",
  },
];

const steps = [
  {
    title: "Diagnóstico",
    description:
      "Revisamos tu web, tus canales y las tareas que más tiempo consumen. Definimos un alcance pequeño y medible.",
    Icon: SearchIcon,
  },
  {
    title: "Prototipo",
    description:
      "Construimos una primera versión funcional del asesor o de la automatización para probarla con casos reales de tu negocio.",
    Icon: SparklesIcon,
  },
  {
    title: "Implementación",
    description:
      "Integramos la solución en tu web y tus herramientas, cuidamos permisos, manejo de errores y textos, y la dejamos lista para uso diario.",
    Icon: WrenchIcon,
  },
  {
    title: "Soporte",
    description:
      "Acompañamos la puesta en marcha, ajustamos instrucciones y reglas según el uso real y definimos cómo mantenerla actualizada.",
    Icon: LifeBuoyIcon,
  },
];

const faqs = [
  {
    question: "¿Necesito cambiar mi web o mis herramientas?",
    answer:
      "No necesariamente. Primero revisamos lo que ya tienes. Si tu web o alguna herramienta no permite integrarse, te proponemos la alternativa más sencilla.",
  },
  {
    question: "¿La IA puede inventar respuestas?",
    answer:
      "Puede equivocarse. Reducimos el riesgo con instrucciones claras, información aprobada por tu negocio y herramientas para consultar precios. Cuando no sabe algo, debe derivar a una persona.",
  },
  {
    question: "¿Qué pasa con los datos de mis clientes?",
    answer:
      "Solo se usan para atender la conversación y las tareas acordadas. Pedimos autorización antes de registrar datos y definimos contigo qué se guarda, dónde y por cuánto tiempo. La solución puede usar proveedores externos de IA y mensajería; te indicamos cuáles antes de implementarla.",
  },
  {
    question: "¿Cuánto tarda y cuánto cuesta?",
    answer:
      "Depende del alcance. Preferimos diagnosticar tu caso antes de darte un rango: una automatización puntual no es igual a un asesor integrado con varias herramientas.",
  },
  {
    question: "¿Sirve si atiendo por WhatsApp o tengo un negocio pequeño?",
    answer:
      "Sí. Podemos empezar por una tarea o por un asesor en tu web. No necesitas equipo técnico; trabajamos contigo para que la solución sea fácil de usar.",
  },
];

export default function AutomatizacionPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} className={styles.main}>
        <section className={styles.hero} aria-labelledby="automatizacion-title">
          <div className={`container ${styles.inner}`}>
            <Reveal className={styles.heroTop} distance={8}>
              <p className={styles.kicker}>IA y automatización para pymes</p>
              <p className={styles.kickerMeta}>Zenkro / Soluciones</p>
            </Reveal>

            <div className={styles.heroGrid}>
              <Reveal distance={14}>
                <h1 id="automatizacion-title" className={styles.title}>
                  Tu equipo no necesita más tareas repetitivas
                </h1>
              </Reveal>
              <Reveal className={styles.heroIntro} delay={0.08} distance={14}>
                <p>
                  Responder las mismas preguntas, copiar datos entre
                  herramientas y enviar recordatorios consume horas que deberían
                  ir al negocio. Integramos IA y automatización en tu operación
                  para atender mejor sin sumar complejidad.
                </p>
                <div className={styles.heroActions}>
                  <Button
                    href="/#contacto"
                    variant="amber"
                    className={styles.heroButton}
                  >
                    Cuéntanos tu caso
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section
          id="servicios"
          className={styles.section}
          aria-labelledby="servicios-title"
        >
          <div className={`container ${styles.inner}`}>
            <Reveal className={styles.sectionHead} distance={10}>
              <h2 id="servicios-title" className={styles.sectionTitle}>
                01 / Servicios
              </h2>
              <p className={styles.sectionNote}>Dos formas de empezar</p>
            </Reveal>

            <div className={styles.services}>
              {services.map(({ title: serviceTitle, description: text, image, alt }) => (
                <Reveal key={serviceTitle} className={styles.service} distance={14}>
                  <div className={styles.serviceMedia}>
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 960px) 100vw, 640px"
                      className={styles.serviceImage}
                    />
                  </div>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{serviceTitle}</h3>
                    <p className={styles.serviceText}>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="ejemplo"
          className={styles.example}
          aria-labelledby="ejemplo-title"
        >
          <div className={`container ${styles.inner}`}>
            <Reveal className={styles.exampleCard} distance={14}>
              <p className={styles.exampleKicker}>Ejemplo real</p>
              <div className={styles.exampleGrid}>
                <h2 id="ejemplo-title" className={styles.exampleTitle}>
                  El asesor que responde en esta web
                </h2>
                <div className={styles.exampleBody}>
                  <p>
                    Este mismo sitio incluye un asistente con IA que responde
                    preguntas sobre servicios, consulta rangos del catálogo con
                    herramientas internas y solo envía tus datos a nuestro equipo
                    si lo autorizas. Es el mismo tipo de solución que podemos
                    adaptar a tu negocio.
                  </p>
                  <div className={styles.exampleActions}>
                    <ChatOpenButton variant="amber">
                      Pruébalo aquí
                    </ChatOpenButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="proceso"
          className={styles.section}
          aria-labelledby="proceso-title"
        >
          <div className={`container ${styles.inner}`}>
            <Reveal className={styles.sectionHead} distance={10}>
              <h2 id="proceso-title" className={styles.sectionTitle}>
                02 / Proceso
              </h2>
              <p className={styles.sectionNote}>De la idea al uso diario</p>
            </Reveal>

            <ol className={styles.steps}>
              {steps.map(({ title: stepTitle, description: text, Icon }, index) => (
                <Reveal
                  as="li"
                  key={stepTitle}
                  className={styles.step}
                  delay={index * 0.05}
                  distance={12}
                >
                  <div className={styles.stepTop}>
                    <span className={styles.stepNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.stepIcon} aria-hidden="true">
                      <Icon />
                    </span>
                  </div>
                  <h3 className={styles.stepTitle}>{stepTitle}</h3>
                  <p className={styles.stepText}>{text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="preguntas"
          className={styles.faqSection}
          aria-labelledby="preguntas-title"
        >
          <div className={`container ${styles.inner}`}>
            <Reveal className={styles.sectionHead} distance={10}>
              <h2 id="preguntas-title" className={styles.sectionTitle}>
                03 / Preguntas frecuentes
              </h2>
              <p className={styles.sectionNote}>Antes de empezar</p>
            </Reveal>

            <FaqAccordion items={faqs} />
          </div>
        </section>

        <section className={styles.ctaSection} aria-labelledby="cta-title">
          <div className={`container ${styles.inner}`}>
            <Reveal className={styles.ctaCard} distance={14}>
              <h2 id="cta-title" className={styles.ctaTitle}>
                ¿Qué tarea quieres dejar de hacer a mano?
              </h2>
              <p className={styles.ctaText}>
                Cuéntanos cómo funciona hoy tu proceso y te decimos con claridad
                si la IA o la automatización pueden ayudarte.
              </p>
              <div className={styles.ctaActions}>
                <Button
                  href={whatsappUrl}
                  variant="dark"
                  className={styles.ctaButton}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Hablar por WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
