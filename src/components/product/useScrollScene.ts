import { useEffect, useState, type RefObject } from "react";

/** true quando a pessoa pediu menos movimento no aparelho: as cenas viram seções comuns. */
export function useReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => typeof window.matchMedia === "function" && window.matchMedia(query).matches);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(query);
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

/** Quanto da cena fixa já foi rolado, de 0 a 1. O elemento é a seção alta que contém o bloco `sticky`. */
export const sceneProgress = (el: HTMLElement) => {
  const room = el.offsetHeight - window.innerHeight;
  return room > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) : 0;
};

/** Chama `onChange` a cada quadro em que a página rolou ou mudou de tamanho. */
export function useOnScrollFrame(ref: RefObject<HTMLElement>, onChange: (el: HTMLElement) => void, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      if (ref.current) onChange(ref.current);
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [ref, onChange, enabled]);
}
