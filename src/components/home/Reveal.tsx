import { createElement, Fragment, type ReactNode } from "react";
import { useInView } from "./hooks";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Tag renderizada (use "li" dentro de listas). */
  as?: "div" | "li";
};

/** Aparece (fade + sobe) ao entrar na tela e marca os filhos com `.is-in`. */
const Reveal = ({ children, className = "", delay = 0, as = "div" }: Props) => {
  const { ref, inView } = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className: `reveal ${inView ? "is-in" : ""} ${className}`,
      style: delay ? { transitionDelay: `${delay}ms` } : undefined,
    },
    children,
  );
};

/**
 * Quebra o texto em palavras que sobem de uma máscara quando um ancestral
 * recebe `.is-in` (ex.: dentro de <Reveal>). `delay` em ms; `step` entre palavras.
 */
export const SplitText = ({ text, delay = 0, step = 55 }: { text: string; delay?: number; step?: number }) => {
  const words = text.trim().split(/\s+/);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-word">
            <span style={{ transitionDelay: `${delay + i * step}ms` }}>{w}</span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
};

export default Reveal;
