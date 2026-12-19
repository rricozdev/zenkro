let lenisInstance = null;

export function setLenis(instance) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToHashTarget(id, { immediate = false } = {}) {
  const target = document.getElementById(id);
  if (!target) return false;

  const navHeight =
    Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue(
        "--nav-height"
      )
    ) || 84;
  const top =
    target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
  const lenis = getLenis();

  if (lenis) {
    lenis.scrollTo(top, immediate ? { immediate: true } : { duration: 1.05 });
    return true;
  }

  window.scrollTo({
    top,
    behavior: immediate ? "auto" : "smooth",
  });
  return true;
}
