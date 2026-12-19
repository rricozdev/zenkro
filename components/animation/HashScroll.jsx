"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { scrollToHashTarget } from "@/components/animation/lenis";

const SCROLL_STORAGE_KEY = "zenkro:scroll-target";

function consumePendingTarget() {
  try {
    const target = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (target) {
      sessionStorage.removeItem(SCROLL_STORAGE_KEY);
      return target;
    }
  } catch {
    return null;
  }

  return null;
}

function getHashTarget() {
  if (!window.location.hash || window.location.hash.length < 2) {
    return null;
  }

  return decodeURIComponent(window.location.hash.slice(1));
}

function scrollToTarget(id, attempt = 0) {
  const target = document.getElementById(id);

  if (!target) {
    if (attempt < 30) {
      requestAnimationFrame(() => scrollToTarget(id, attempt + 1));
    }
    return;
  }

  scrollToHashTarget(id);
}

export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return undefined;

    const pendingTarget = consumePendingTarget();
    const targetId = pendingTarget || getHashTarget();

    const scheduleScroll = (id) => {
      if (!id) return;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => scrollToTarget(id));
      });
    };

    if (targetId) {
      scheduleScroll(targetId);
    }

    const handleHashChange = () => {
      const nextTarget = getHashTarget();
      if (nextTarget) {
        scheduleScroll(nextTarget);
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [pathname]);

  return null;
}
