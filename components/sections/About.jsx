import Image from "next/image";
import {
  ArrowRightIcon,
  BlocksIcon,
  BrainCircuitIcon,
  ChartNoAxesColumnIcon,
  GlobeIcon,
  WavesIcon,
} from "lucide-react";
import {
  SiAxios,
  SiCssmodules,
  SiExpress,
  SiFramer,
  SiGsap,
  SiNeon,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiNumpy,
  SiPnpm,
  SiPostgresql,
  SiPytorch,
  SiPython,
  SiReact,
  SiSequelize,
  SiTailwindcss,
} from "react-icons/si";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./About.module.css";

const principles = [
  {
    title: "Comprender antes de construir",
    text: "Escuchamos, preguntamos y entendemos el negocio antes de proponer tecnología. Un problema bien definido vale más que una solución apresurada.",
  },
  {
    title: "Ingeniería con propósito",
    text: "Cada decisión técnica responde a un objetivo concreto: claridad, rendimiento, accesibilidad y mantenibilidad.",
  },
  {
    title: "Comunicación transparente",
    text: "Explicamos avances, límites y decisiones en lenguaje claro. Sin tecnicismos innecesarios ni promesas que no podamos sostener.",
  },
  {
    title: "Soluciones pensadas para evolucionar",
    text: "Construimos bases ordenadas y documentadas para que el producto pueda crecer sin rehacer todo desde cero.",
  },
];

const methodology = [
  {
    title: "Descubrimiento y análisis",
    text: "Entendemos el contexto, los usuarios, los procesos y las restricciones reales del proyecto.",
  },
  {
    title: "Definición del alcance",
    text: "Convertimos necesidades en prioridades y acordamos qué entra, qué espera y cómo se medirá el resultado.",
  },
  {
    title: "Diseño y arquitectura",
    text: "Definimos experiencia, interfaz y estructura técnica antes de escribir la primera línea de producción.",
  },
  {
    title: "Desarrollo e implementación",
    text: "Construimos por iteraciones verificables, cuidando calidad, seguridad y rendimiento.",
  },
  {
    title: "Validación y entrega",
    text: "Probamos con casos reales, corregimos lo necesario y dejamos el proyecto listo para operar.",
  },
  {
    title: "Evolución y mantenimiento",
    text: "Acompañamos mejoras, ajustes y nuevas etapas con documentación y criterio técnico.",
  },
];

const capabilities = [
  {
    category: "Frontend",
    note: "Interfaces rápidas, accesibles y con movimiento cuidado.",
    items: [
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "React", Icon: SiReact },
      { name: "CSS Modules", Icon: SiCssmodules },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "GSAP", Icon: SiGsap },
      { name: "Framer Motion", Icon: SiFramer },
      { name: "Lenis", Icon: WavesIcon },
      { name: "React Icons", Icon: BlocksIcon },
    ],
  },
  {
    category: "Backend",
    note: "Lógica de negocio, servicios y comunicación entre sistemas.",
    items: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express", Icon: SiExpress },
      { name: "Axios", Icon: SiAxios },
      { name: "APIs REST", Icon: GlobeIcon },
    ],
  },
  {
    category: "Bases de datos",
    note: "Modelado, persistencia y consultas para operación real.",
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "Sequelize", Icon: SiSequelize },
      { name: "Neon", Icon: SiNeon },
    ],
  },
  {
    category: "Inteligencia artificial",
    note: "Asistentes y automatización integrados con criterio.",
    items: [
      { name: "Integración con modelos de IA", Icon: BrainCircuitIcon },
      { name: "Python", Icon: SiPython },
      { name: "PyTorch", Icon: SiPytorch },
      { name: "NumPy", Icon: SiNumpy },
      { name: "Data Analytics", Icon: ChartNoAxesColumnIcon },
    ],
  },
  {
    category: "Infraestructura y despliegue",
    note: "Herramientas para construir, publicar y mantener en el tiempo.",
    items: [
      { name: "Entornos Next.js", Icon: SiNextdotjs },
      { name: "npm", Icon: SiNpm },
      { name: "pnpm", Icon: SiPnpm },
      { name: "Estándares web", Icon: GlobeIcon },
    ],
  },
];

export default function About() {
  return (
    <div className={styles.page}>
      <section
        className={styles.intro}
        id="nosotros"
        aria-labelledby="about-title"
      >
        <div className="container">
          <Reveal className={styles.introMeta} distance={8}>
            <p className={styles.eyebrow}>Nosotros</p>
            <p className={styles.meta}>Zenkro / Estudio de software</p>
          </Reveal>

          <div className={styles.introGrid}>
            <Reveal distance={14}>
              <h1 id="about-title" className={styles.introTitle}>
                El software debe resolver problemas reales.
                <span className={styles.introSecondary}>
                  La tecnología es el medio, no el objetivo.
                </span>
              </h1>
            </Reveal>

            <Reveal className={styles.introAside} delay={0.08} distance={12}>
              <p>
                Zenkro es un estudio independiente de diseño y desarrollo de
                software con base en Colombia. Trabajamos con PYMEs, negocios y
                profesionales que necesitan convertir una necesidad concreta en
                una solución digital clara, sólida y mantenible.
              </p>
              <dl className={styles.introFacts}>
                <div>
                  <dt>Base</dt>
                  <dd>Colombia</dd>
                </div>
                <div>
                  <dt>Modelo</dt>
                  <dd>Estudio independiente</dd>
                </div>
                <div>
                  <dt>Enfoque</dt>
                  <dd>Diseño, ingeniería y evolución</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className={styles.origin}
        aria-labelledby="origin-title"
      >
        <div className={`container ${styles.originGrid}`}>
          <Reveal className={styles.portraitColumn} distance={14}>
            <figure className={styles.portraitFigure}>
              <div className={styles.portrait}>
                <Image
                  src="/engineer-v2.webp"
                  alt="Ing. Ricardo Rico, fundador de Zenkro"
                  fill
                  sizes="(max-width: 900px) 100vw, 440px"
                  className={styles.image}
                />
              </div>
              <figcaption className={styles.caption}>
                <span className={styles.captionName}>Ing. Ricardo Rico</span>
                <span className={styles.captionRole}>
                  Fundador · Ingeniero de Software
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className={styles.originContent}>
            <Reveal distance={12}>
              <p className={styles.sectionIndex}>01 / Origen</p>
              <h2 id="origin-title" className={styles.sectionTitle}>
                Un estudio independiente, con una responsabilidad directa.
              </h2>
            </Reveal>

            <Reveal className={styles.story} delay={0.06} distance={12}>
              <p>
                Zenkro nace de una idea sencilla: el software útil empieza por
                entender bien un problema. No hay una estructura corporativa
                detrás ni capas innecesarias entre quien decide y quien
                construye.
              </p>
              <p>
                El estudio fue fundado por el Ing. Ricardo Rico, ingeniero de
                software, para acompañar a empresas y emprendedores que quieren
                crecer en lo digital sin depender de plantillas ni de
                soluciones prefabricadas.
              </p>
              <blockquote className={styles.quote}>
                «El software es una serie de decisiones antes que una
                interfaz.»
              </blockquote>
              <p>
                Por eso trabajamos de cerca con cada cliente: ordenamos sus
                ideas, definimos prioridades y construimos soluciones que
                responden a necesidades reales y pueden evolucionar con el
                tiempo.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className={styles.principlesBand}
        aria-labelledby="principles-title"
      >
        <div className={`container ${styles.principlesLayout}`}>
          <Reveal className={styles.principlesIntro} distance={12}>
            <p className={styles.sectionIndexLight}>02 / Manera de trabajar</p>
            <h2 id="principles-title" className={styles.sectionTitleLight}>
              Cuatro decisiones que ordenan cada proyecto.
            </h2>
          </Reveal>

          <ol className={styles.principlesList}>
            {principles.map((principle, index) => (
              <Reveal
                as="li"
                key={principle.title}
                className={styles.principle}
                delay={index * 0.04}
                distance={10}
              >
                <span className={styles.principleNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className={styles.principleBody}>
                  <h3 className={styles.principleTitle}>{principle.title}</h3>
                  <p className={styles.principleText}>{principle.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.methodology}
        aria-labelledby="methodology-title"
      >
        <div className="container">
          <Reveal className={styles.methodologyHead} distance={12}>
            <div>
              <p className={styles.sectionIndex}>03 / Metodología</p>
              <h2 id="methodology-title" className={styles.sectionTitle}>
                Una secuencia clara, de la idea al mantenimiento.
              </h2>
            </div>
            <p className={styles.methodologyNote}>
              Cada etapa deja una decisión documentada y un entregable
              verificable. No avanzamos por inercia ni escondemos el proceso
              detrás de la tecnología.
            </p>
          </Reveal>

          <ol className={styles.steps}>
            {methodology.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                className={styles.step}
                delay={index * 0.04}
                distance={10}
              >
                <div className={styles.stepMarker} aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className={styles.stepBody}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.capabilities}
        aria-labelledby="capabilities-title"
      >
        <div className="container">
          <Reveal className={styles.capabilitiesHead} distance={12}>
            <div>
              <p className={styles.sectionIndex}>04 / Capacidades</p>
              <h2 id="capabilities-title" className={styles.sectionTitle}>
                Tecnologías que forman parte de nuestro trabajo diario.
              </h2>
            </div>
          </Reveal>

          <div className={styles.capabilityRows}>
            {capabilities.map((group, index) => (
              <Reveal
                key={group.category}
                className={styles.capabilityRow}
                delay={index * 0.03}
                distance={10}
              >
                <div className={styles.capabilityLabel}>
                  <h3 className={styles.capabilityTitle}>{group.category}</h3>
                  <p className={styles.capabilityNote}>{group.note}</p>
                </div>
                <ul className={styles.capabilityItems}>
                  {group.items.map(({ name, Icon }) => (
                    <li key={name} className={styles.capabilityItem}>
                      <Icon aria-hidden="true" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={`container ${styles.closingGrid}`}>
          <Reveal distance={12}>
            <h2 id="closing-title" className={styles.closingTitle}>
              ¿Tienes un problema real que resolver?
            </h2>
          </Reveal>
          <Reveal className={styles.closingAction} delay={0.08} distance={12}>
            <p>
              Cuéntanos qué necesitas construir, mejorar o automatizar.
              Revisaremos tu caso y te diremos con claridad cómo abordarlo.
            </p>
            <Button href="/contacto" variant="amber">
              Cuéntanos tu proyecto
              <ArrowRightIcon aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
