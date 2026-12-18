"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

gsap.defaults({ ease: "power3.out", duration: 0.75 });

export { gsap, ScrollTrigger, ScrollToPlugin, SplitText, useGSAP };
