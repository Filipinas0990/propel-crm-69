import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Abertura animada que vive no index.html (aparece antes do JavaScript carregar). */
type IntroControl = { leaving: boolean; released: boolean; appReady: () => void };
export const getIntro = () =>
  typeof window === "undefined" ? undefined : (window as Window & { __kelmorIntro?: IntroControl }).__kelmorIntro;

/** false enquanto a abertura cobre a tela; vira true quando a cortina sobe (e na navegação dentro do site). */
export function useIntroReleased() {
  const [released, setReleased] = useState(() => {
    const intro = getIntro();
    return !intro || intro.released;
  });
  useEffect(() => {
    if (released) return;
    const go = () => setReleased(true);
    document.addEventListener("kelmor:intro-leave", go);
    if (getIntro()?.released !== false) go(); // liberou entre o render e este efeito
    return () => document.removeEventListener("kelmor:intro-leave", go);
  }, [released]);
  return released;
}

/** `inView` vira true na primeira vez que o elemento aparece na tela. */
export function useInView<T extends Element>(rootMargin = "0px 0px -12% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin, threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

/** true logo depois do primeiro paint — para disparar transições de entrada. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  return mounted;
}

/** Anima do valor atual até `target` sempre que `target` muda (com `start` true). */
export function useCountUp(target: number, start: boolean, duration = 1200) {
  const [value, setValue] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      current.current = target;
      setValue(target);
      return;
    }
    const from = current.current;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)));
      current.current = v;
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);

  return value;
}

/** Quantas palavras o SplitText vai animar — para encadear o delay da linha seguinte. */
export const wordCount = (text: string) => text.trim().split(/\s+/).length;

/** onMouseMove para cards com a classe `h-spot`: a luz segue o cursor. */
export const trackSpotlight = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};
