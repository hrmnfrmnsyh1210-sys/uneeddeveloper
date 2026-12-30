import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Fade + slide reveal for every [data-reveal] element, reversible on scroll. */
export const useScrollReveal = () => {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    if (reduced) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const triggers = elements.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        end: "bottom 12%",
        onEnter: () => el.classList.add("is-visible"),
        onEnterBack: () => el.classList.add("is-visible"),
        onLeaveBack: () => el.classList.remove("is-visible"),
      })
    );

    ScrollTrigger.refresh();
    return () => triggers.forEach((t) => t.kill());
  }, []);
};
