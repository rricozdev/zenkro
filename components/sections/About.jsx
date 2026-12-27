import Image from "next/image";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BlocksIcon,
  BrainCircuitIcon,
  ChartNoAxesColumnIcon,
  GlobeIcon,
  LayersIcon,
  SearchIcon,
  WavesIcon,
} from "lucide-react";
import {
  SiAxios,
  SiCssmodules,
  SiExpress,
  SiFramer,
  SiGsap,
  SiIeee,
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

const technologies = [
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "CSS Modules", Icon: SiCssmodules },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "GSAP", Icon: SiGsap },
  { name: "Lenis", Icon: WavesIcon },
  { name: "Framer Motion", Icon: SiFramer },
  { name: "React", Icon: SiReact },
  { name: "React Icons", Icon: BlocksIcon },
  { name: "UI Frameworks", Icon: LayersIcon },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express", Icon: SiExpress },
  { name: "Sequelize", Icon: SiSequelize },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Axios", Icon: SiAxios },
  { name: "npm", Icon: SiNpm },
  { name: "pnpm", Icon: SiPnpm },
  { name: "Neon", Icon: SiNeon },
  { name: "Python", Icon: SiPython },
  { name: "PyTorch", Icon: SiPytorch },
  { name: "NumPy", Icon: SiNumpy },
  { name: "IA", Icon: BrainCircuitIcon },
  { name: "Data Analytics", Icon: ChartNoAxesColumnIcon },
  { name: "SEO", Icon: SearchIcon },
  { name: "Normas ISO", Icon: BadgeCheckIcon },
  { name: "IEEE", Icon: SiIeee },
  { name: "Estándares web", Icon: GlobeIcon },
];

const principles = [
  {
    title: "Entender antes de construir",
    text: "Cada proyecto empieza por escuchar. Definimos el problema, el alcance y lo que significa que la solución funcione antes de escribir código.",
  },
  {
    title: "Diseñar con intención",
    text: "Cada sección, pantalla y decisión visual tiene un propósito: hacer claro lo que haces y guiar al visitante al siguiente paso.",
  },
  {
    title: "Construir para durar",
    text: "Cuidamos el rendimiento, la seguridad y la mantenibilidad para que tu solución funcione hoy y pueda crecer mañana.",
  },
];

export default function About() {
  return (
    <section
      className={styles.section}
      id="nosotros"
      aria-labelledby="about-title"
    >
      <div className="container">
        <Reveal className={styles.head} distance={10}>
          <p className={styles.eyebrow}>Quiénes somos</p>
          <p className={styles.meta}>Zenkro / Estudio de software</p>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.portraitCard} distance={14}>
            <div className={styles.portrait}>
              <Image
                src="/engineer-v2.webp"
                alt="Ing. Ricardo Rico, fundador de Zenkro"
                fill
                sizes="(max-width: 900px) 100vw, 420px"
                className={styles.image}
              />
            </div>
            <div className={styles.caption}>
              <p className={styles.name}>Ing. Ricardo Rico</p>
              <p className={styles.role}>Fundador · Ingeniero de Software</p>
            </div>
          </Reveal>

          <div className={styles.content}>
            <Reveal distance={14}>
              <h1 id="about-title" className={styles.title}>
                Un estudio de software con las ideas claras.
              </h1>
            </Reveal>

            <Reveal className={styles.story} delay={0.06} distance={12}>
              <p>
                Zenkro es un estudio de software creado por el Ing. Ricardo
                Rico con el propósito de ayudar a empresas y emprendedores a
                crecer en lo digital. No trabajamos con plantillas: diseñamos y
                construimos cada solución a medida.
              </p>
              <blockquote className={styles.quote}>
                «El software es una serie de decisiones antes que una
                interfaz.»
              </blockquote>
              <p>
                Trabajamos de cerca con cada cliente para entender su negocio,
                ordenar sus ideas y convertir necesidades reales en soluciones
                claras. Del diseño web y las tiendas online a los sistemas a
                medida y la automatización con IA.
              </p>
            </Reveal>

            <Reveal className={styles.principlesWrap} delay={0.1} distance={12}>
              <ol className={styles.principles}>
                {principles.map((principle, index) => (
                  <li key={principle.title} className={styles.principle}>
                    <span className={styles.number}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={styles.principleTitle}>
                        {principle.title}
                      </h3>
                      <p className={styles.principleText}>{principle.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className={styles.actions} delay={0.14} distance={12}>
              <Button href="#contacto" variant="dark">
                Hablemos de tu proyecto
                <ArrowRightIcon aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
        </div>
      </div>

      <div
        className={styles.marquee}
        role="region"
        aria-labelledby="technologies-title"
      >
        <h2 id="technologies-title" className={styles.techTitle}>
          Tecnologías que utilizamos
        </h2>
        <ul className="visuallyHidden">
          {technologies.map(({ name }) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className={styles.track} aria-hidden="true">
          {[0, 1].map((group) => (
            <div key={group} className={styles.group}>
              {technologies.map(({ name, Icon }) => (
                <span key={`${group}-${name}`} className={styles.item}>
                  <Icon className={styles.techIcon} aria-hidden="true" />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
