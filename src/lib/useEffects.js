import { useEffect } from "react";

// Comparsa allo scroll + bordo della barra quando si scorre. Un solo observer per pagina.
export function usePageEffects() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("anim");
    const els = [...document.querySelectorAll(".reveal")];
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );
      els.forEach((el) => io.observe(el));
    } else els.forEach((el) => el.classList.add("is-in"));

    const nav = document.querySelector(".nav");
    const onScroll = () => nav && nav.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io && io.disconnect();
      window.removeEventListener("scroll", onScroll);
      html.classList.remove("anim");
    };
  }, []);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
