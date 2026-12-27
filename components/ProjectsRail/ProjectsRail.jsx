"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { projects } from "@/data/projects";
import styles from "./ProjectsRail.module.css";

export default function ProjectsRail() {
  const railRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startScroll: 0,
    moved: false,
  });
  const [dragging, setDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const nextProgress = maxScroll > 0 ? rail.scrollLeft / maxScroll : 0;

    setCanPrev(rail.scrollLeft > 4);
    setCanNext(rail.scrollLeft < maxScroll - 4);
    setProgress(Math.min(1, Math.max(0, nextProgress)));
  }, []);

  useEffect(() => {
    const rail = railRef.current;

    if (!rail) {
      return undefined;
    }

    update();
    rail.addEventListener("scroll", update, { passive: true });

    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(rail);

    return () => {
      rail.removeEventListener("scroll", update);
      resizeObserver.disconnect();
    };
  }, [update]);

  const scrollByCard = (direction) => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    const firstSlide = rail.querySelector("li");
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 20;
    const amount = firstSlide
      ? firstSlide.getBoundingClientRect().width + gap
      : 420;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    rail.scrollBy({
      left: direction * amount,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }

    const rail = railRef.current;

    if (!rail) {
      return;
    }

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: rail.scrollLeft,
      moved: false,
    };
    setDragging(true);
    rail.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const rail = railRef.current;

    if (!rail || !drag.active || drag.pointerId !== event.pointerId) {
      return;
    }

    const delta = event.clientX - drag.startX;

    if (Math.abs(delta) > 4) {
      drag.moved = true;
    }

    rail.scrollLeft = drag.startScroll - delta;
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    const rail = railRef.current;

    if (!drag.active) {
      return;
    }

    if (rail && drag.pointerId === event.pointerId) {
      rail.releasePointerCapture(event.pointerId);
    }

    drag.active = false;
    setDragging(false);
  };

  const handleClickCapture = (event) => {
    if (dragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  return (
    <div className={styles.root}>
      <ul
        ref={railRef}
        className={`${styles.rail} ${dragging ? styles.dragging : ""}`}
        aria-label="Nuestros Proyectos"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
      >
        {projects.map((project) => (
          <li key={project.id} className={styles.slide}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              draggable="false"
              className={styles.card}
            >
              <div className={styles.window}>
                <div className={styles.bar}>
                  <span className={styles.dots} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className={styles.url}>{project.domain}</span>
                </div>
                <div className={styles.screen}>
                  <Image
                    src={project.screenshot || project.src}
                    alt={project.imageAlt || project.alt}
                    fill
                    sizes="(max-width: 640px) 84vw, 400px"
                    draggable="false"
                    className={styles.image}
                    style={{
                      "--scroll-time": `${project.scrollTime ?? 5}s`,
                    }}
                  />
                </div>
              </div>

              <div className={styles.meta}>
                <p className={styles.category}>{project.category}</p>
                <h2 className={styles.cardTitle}>{project.title}</h2>
                <p className={styles.cardText}>{project.description}</p>
                <span className={styles.cardLink}>
                  Ver sitio web
                  <ArrowRightIcon aria-hidden="true" />
                  <span className="visuallyHidden">: {project.domain}</span>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.controls}>
        <div className={styles.progress} aria-hidden="true">
          <span style={{ width: `${progress * 100}%` }} />
        </div>
        <div className={styles.buttons}>
          <button
            type="button"
            aria-label="Proyectos anteriores"
            className={styles.controlButton}
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
          >
            <ArrowLeftIcon aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Proyectos siguientes"
            className={styles.controlButton}
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
          >
            <ArrowRightIcon aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
