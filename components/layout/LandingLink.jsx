"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { scrollToHashTarget } from "@/components/animation/lenis";

const SCROLL_STORAGE_KEY = "zenkro:scroll-target";

export default function LandingLink({
  href,
  children,
  onClick,
  ...rest
}) {
  const pathname = usePathname();
  const router = useRouter();

  if (typeof href !== "string") {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }

  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isExternal) {
    return (
      <a href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  if (href.startsWith("#")) {
    if (pathname === "/") {
      const handleHomeAnchor = (event) => {
        if (typeof onClick === "function") onClick(event);
        if (event.defaultPrevented) return;
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        event.preventDefault();
        scrollToHashTarget(href.slice(1));
        window.history.pushState(null, "", href);
      };

      return (
        <a href={href} onClick={handleHomeAnchor} {...rest}>
          {children}
        </a>
      );
    }

    const handleClick = (event) => {
      if (typeof onClick === "function") onClick(event);
      if (event.defaultPrevented) return;
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();

      try {
        sessionStorage.setItem(SCROLL_STORAGE_KEY, href.slice(1));
      } catch {
        // Si el navegador bloquea storage, la URL con hash sigue funcionando.
      }

      router.push(`/${href}`);
    };

    return (
      <Link href={`/${href}`} onClick={handleClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <Link href={href} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
