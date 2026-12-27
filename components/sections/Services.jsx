"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChartNoAxesColumnIcon,
  Code2Icon,
  ExternalLinkIcon,
  LayersIcon,
  MonitorIcon,
  PenToolIcon,
  ShoppingCartIcon,
} from "lucide-react";
import { services } from "@/data/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./Services.module.css";

const serviceIcons = {
  monitor: MonitorIcon,
  code: Code2Icon,
  cart: ShoppingCartIcon,
  pen: PenToolIcon,
  chart: ChartNoAxesColumnIcon,
};

const RING_EASE = "cubic-bezier(0.65, 0, 0.25, 1)";
const RING_RADIUS = 223;
const ROCKET_PATH =
  "M20.322.75h1.176a1.75 1.75 0 0 1 1.75 1.749v1.177a10.75 10.75 0 0 1-2.925 7.374l-1.228 1.304a23.699 23.699 0 0 1-1.596 1.542v5.038c0 .615-.323 1.184-.85 1.5l-4.514 2.709a.75.75 0 0 1-1.12-.488l-.963-4.572a1.305 1.305 0 0 1-.14-.129L8.04 15.96l-1.994-1.873a1.305 1.305 0 0 1-.129-.14l-4.571-.963a.75.75 0 0 1-.49-1.12l2.71-4.514c.316-.527.885-.85 1.5-.85h5.037a23.668 23.668 0 0 1 1.542-1.594l1.304-1.23A10.753 10.753 0 0 1 20.321.75Zm-6.344 4.018v-.001l-1.304 1.23a22.275 22.275 0 0 0-3.255 3.851l-2.193 3.29 1.859 1.744a.545.545 0 0 1 .034.034l1.743 1.858 3.288-2.192a22.263 22.263 0 0 0 3.854-3.257l1.228-1.303a9.251 9.251 0 0 0 2.517-6.346V2.5a.25.25 0 0 0-.25-.25h-1.177a9.252 9.252 0 0 0-6.344 2.518ZM6.5 21c-1.209 1.209-3.901 1.445-4.743 1.49a.236.236 0 0 1-.18-.067.236.236 0 0 1-.067-.18c.045-.842.281-3.534 1.49-4.743.9-.9 2.6-.9 3.5 0 .9.9.9 2.6 0 3.5Zm-.592-8.588L8.17 9.017c.23-.346.47-.685.717-1.017H5.066a.25.25 0 0 0-.214.121l-2.167 3.612ZM16 15.112c-.333.248-.672.487-1.018.718l-3.393 2.262.678 3.223 3.612-2.167a.25.25 0 0 0 .121-.214ZM17.5 8a1.5 1.5 0 1 1-3.001-.001A1.5 1.5 0 0 1 17.5 8Z";

function easeInOut(value) {
  return value < 0.5
    ? 2 * value * value
    : 1 - Math.pow(-2 * value + 2, 2) / 2;
}

function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return undefined;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return undefined;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let points = [];
    let startedAt = performance.now();

    const buildPoints = () => {
      const w = Math.max(1, Math.round(width));
      const h = Math.max(1, Math.round(height));
      const offscreen = document.createElement("canvas");
      offscreen.width = w;
      offscreen.height = h;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

      if (!offCtx) {
        points = [];
        return;
      }

      const iconSize = Math.min(w, h) * 0.4;
      const scale = iconSize / 24;

      offCtx.save();
      offCtx.translate(w / 2 - iconSize / 2, h / 2 - iconSize / 2);
      offCtx.scale(scale, scale);
      offCtx.fillStyle = "#000";
      offCtx.fill(new Path2D(ROCKET_PATH));
      offCtx.restore();

      const data = offCtx.getImageData(0, 0, w, h).data;
      const step = Math.max(2, Math.round(Math.min(w, h) / 140));
      const candidates = [];

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] > 128) {
            candidates.push({ x, y });
          }
        }
      }

      for (let i = candidates.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
      }

      const maxPoints = Math.min(candidates.length, 320);
      const cx = w / 2;
      const cy = h / 2;
      points = [];

      for (let i = 0; i < maxPoints; i += 1) {
        const target = candidates[i] || { x: cx, y: cy };
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.min(w, h) * (0.26 + Math.random() * 0.24);
        const hx = cx + Math.cos(angle) * radius;
        const hy = cy + Math.sin(angle) * radius;

        points.push({
          x: hx,
          y: hy,
          tx: target.x,
          ty: target.y,
          hx,
          hy,
          r: 0.8 + Math.random() * 1.3,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildPoints();
    };

    const draw = (time) => {
      if (!width || !height) {
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const elapsed = (time - startedAt) / 1000;
      const cycle = reduced ? 1 : elapsed % 9;
      let progress;

      if (cycle < 3) {
        progress = easeInOut(cycle / 3);
      } else if (cycle < 7) {
        progress = 1;
      } else {
        progress = 1 - easeInOut((cycle - 7) / 2);
      }

      const alpha = progress === 1 ? 0.26 : 0.14;
      const swirl = (1 - progress) * 6;

      points.forEach((point, index) => {
        const targetX = point.hx + (point.tx - point.hx) * progress;
        const targetY = point.hy + (point.ty - point.hy) * progress;
        const driftX = Math.cos(elapsed * 0.6 + index) * swirl;
        const driftY = Math.sin(elapsed * 0.5 + index * 1.3) * swirl;

        point.x += (targetX + driftX - point.x) * 0.18;
        point.y += (targetY + driftY - point.y) * 0.18;

        ctx.beginPath();
        ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
        ctx.fillStyle =
          index % 9 === 0
            ? `rgba(21, 94, 128, ${Math.min(0.85, alpha * 2.4)})`
            : `rgba(16, 19, 22, ${alpha + 0.08})`;
        ctx.fill();
      });

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.42;
      const chars = "ZENKRO · ZENKRO · ZENKRO · ".split("");
      const rotation = reduced ? 0 : -elapsed * 0.14;

      ctx.save();
      ctx.font = `600 ${Math.max(9, radius * 0.085)}px "Open Sans", ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      chars.forEach((char, index) => {
        const angle = rotation + (index / chars.length) * Math.PI * 2;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle + Math.PI / 2);
        ctx.fillStyle =
          char === "·"
            ? "rgba(240, 174, 56, 0.72)"
            : "rgba(16, 19, 22, 0.36)";
        ctx.fillText(char, 0, 0);
        ctx.restore();
      });
      ctx.restore();

      ctx.strokeStyle = "rgba(16, 19, 22, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.86, 0, Math.PI * 2);
      ctx.stroke();
    };

    const loop = (time) => {
      draw(time);
      frame = window.requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced) {
        draw(performance.now());
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (reduced) {
          return;
        }

        if (entry.isIntersecting && !frame) {
          frame = window.requestAnimationFrame(loop);
        } else if (!entry.isIntersecting && frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { rootMargin: "120px 0px" }
    );
    intersectionObserver.observe(canvas);

    resize();
    startedAt = performance.now();

    if (reduced) {
      draw(performance.now());
    }

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.particles} aria-hidden="true" />;
}

export default function Services() {
  const count = services.length;
  const step = 360 / count;
  const [active, setActive] = useState(0);
  const [ringAngle, setRingAngle] = useState(60);
  const [visibleIndex, setVisibleIndex] = useState(-1);
  const [reduced, setReduced] = useState(false);
  const activeRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (index) => {
      activeRef.current = index;
      setActive(index);
      setRingAngle((previous) => {
        const target = 60 + index * step;
        return (
          previous +
          ((((target - previous) % 360) + 540) % 360 - 180)
        );
      });
    },
    [step]
  );

  useEffect(() => {
    if (reduced) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      if (!pausedRef.current) {
        goTo((activeRef.current + 1) % count);
      }
    }, 3600);

    return () => window.clearInterval(interval);
  }, [count, goTo, reduced]);

  useEffect(() => {
    setVisibleIndex(-1);
    const timeout = window.setTimeout(
      () => setVisibleIndex(active),
      reduced ? 0 : 1000
    );

    return () => window.clearTimeout(timeout);
  }, [active, reduced]);

  const current = services[active];
  const CurrentIcon = serviceIcons[current.icon] || LayersIcon;

  return (
    <section
      className={styles.section}
      id="servicios"
      aria-labelledby="services-title"
    >
      <div className={`container ${styles.introWrap}`}>
        <Reveal className={styles.intro} distance={12}>
          <p className={styles.eyebrow}>Servicios</p>
          <h2 id="services-title" className={styles.title}>
            Descubre qué hacemos
          </h2>
        </Reveal>
      </div>

      <div className={`container ${styles.stageWrap}`}>
        {services.map((service) => (
          <span
            key={service.slug}
            id={service.slug}
            className={styles.anchor}
            aria-hidden="true"
          />
        ))}

        <Reveal className={styles.desktop} distance={18}>
          <div
            className={styles.widget}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
            onFocusCapture={() => {
              pausedRef.current = true;
            }}
            onBlurCapture={() => {
              pausedRef.current = false;
            }}
          >
            <div className={styles.ringArea}>
              <div className={styles.particlesWrap}>
                <ParticleField />
              </div>
              <div
                className={styles.ring}
                style={{
                  transform: `rotate(${ringAngle}deg)`,
                  transition: reduced
                    ? "none"
                    : `transform 1.1s ${RING_EASE}`,
                }}
              >
                {services.map((service, index) => {
                  const angle = -step * index;
                  const isActive = index === active;
                  const showLabel = index === visibleIndex;
                  const Icon = serviceIcons[service.icon] || LayersIcon;

                  return (
                    <div
                      key={service.slug}
                      className={styles.arm}
                      style={{
                        transform: `rotate(${angle}deg) translateY(-${RING_RADIUS}px)`,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => goTo(index)}
                        aria-label={service.title}
                        aria-pressed={isActive}
                        className={`${styles.pill} ${
                          isActive ? styles.pillActive : ""
                        } ${showLabel ? styles.pillExpanded : ""}`}
                        style={{
                          transform: `rotate(${-(angle + ringAngle)}deg)`,
                          transition: reduced
                            ? "none"
                            : `transform 1.1s ${RING_EASE}, background-color 0.5s, color 0.5s, border-color 0.5s`,
                        }}
                      >
                        <Icon
                          className={styles.pillIcon}
                          aria-hidden="true"
                        />
                        {showLabel && (
                          <span className={styles.pillLabel}>
                            {service.title}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div key={active} className={styles.panel}>
              <div className={styles.panelTop}>
                <span className={styles.panelIcon}>
                  <CurrentIcon aria-hidden="true" />
                </span>
                <p className={styles.counter}>
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </p>
              </div>
              <h3 className={styles.panelTitle}>{current.title}</h3>
              <p className={styles.panelText}>{current.description}</p>
              <div className={styles.panelAction}>
                <Button
                  href="#contacto"
                  variant="amber"
                  className={styles.panelButton}
                >
                  {current.cta}
                  <ExternalLinkIcon aria-hidden="true" />
                </Button>
              </div>
              <div className={styles.dots} aria-hidden="true">
                {services.map((service, index) => (
                  <span
                    key={service.slug}
                    className={index === active ? styles.dotActive : styles.dot}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className={styles.closing}>
            <p className={styles.closingText}>
              NOS OCUPAMOS DEL DISEÑO, DEL DESARROLLO Y DE TODO LO QUE HAY
              ENTRE MEDIAS PARA QUE TÚ PUEDAS OCUPARTE DE TU NEGOCIO.
            </p>
          </div>
        </Reveal>

        <div className={styles.mobileList}>
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon] || LayersIcon;

            return (
              <Reveal
                key={service.slug}
                className={styles.mobileItem}
                delay={0.03 * index}
                distance={10}
              >
                <div className={styles.mobileBody}>
                  <span className={styles.mobileIcon}>
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className={styles.mobileTitle}>{service.title}</h3>
                    <p className={styles.mobileText}>{service.description}</p>
                  </div>
                </div>
                <Button
                  href="#contacto"
                  variant="secondary"
                  className={styles.mobileLink}
                  aria-label={`${service.cta}: ${service.title}`}
                >
                  {service.cta}
                  <ExternalLinkIcon aria-hidden="true" />
                </Button>
              </Reveal>
            );
          })}
          <Reveal className={styles.mobileClosing} distance={10}>
            <p className={styles.closingText}>
              NOS OCUPAMOS DEL DISEÑO, DEL DESARROLLO Y DE TODO LO QUE HAY
              ENTRE MEDIAS PARA QUE TÚ PUEDAS OCUPARTE DE TU NEGOCIO.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
