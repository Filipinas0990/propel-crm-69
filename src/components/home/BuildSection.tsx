import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal, { SplitText } from "./Reveal";
import { solutions, type Interesse } from "./content";
import { prefersReducedMotion, useInView } from "./hooks";

type Props = { onContact: (interesse?: Interesse) => void };

// Deslocamento (px) da luz de fundo do painel em cada aba.
const glow = [
  [260, -190],
  [-280, -170],
  [250, 190],
  [-260, 210],
];

const BuildSection = ({ onContact }: Props) => {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { ref, inView } = useInView<HTMLDivElement>();
  const s = solutions[active];

  // Gira sozinho (a barra de progresso dispara a troca) até a pessoa interagir.
  const rotating = auto && inView && !prefersReducedMotion();

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (active + 1) % solutions.length
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (active - 1 + solutions.length) % solutions.length
          : null;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="solucoes" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] text-h-ink">
            <SplitText text="O que podemos construir" />
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-h-soft">
            Da automação de uma tarefa a um produto inteiro: o caminho depende do que o seu negócio precisa agora.
          </p>
        </Reveal>

        <div ref={ref}>
          <Reveal className="h-pause mt-12 grid gap-4 lg:grid-cols-[320px_1fr] lg:gap-6" delay={100}>
            <div
              role="tablist"
              aria-label="Frentes de trabalho"
              aria-orientation="vertical"
              className="grid content-start grid-cols-2 gap-3 lg:grid-cols-1"
              onKeyDown={onKeyDown}
            >
              {solutions.map((item, i) => {
                const selected = i === active;
                return (
                  <button
                    key={item.title}
                    ref={(el) => (tabRefs.current[i] = el)}
                    role="tab"
                    id={`tab-${i}`}
                    aria-selected={selected}
                    aria-controls="solucao-painel"
                    tabIndex={selected ? 0 : -1}
                    type="button"
                    onClick={() => select(i)}
                    className={`relative flex items-start justify-between gap-3 overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-300 lg:px-5 ${
                      selected
                        ? "border-h-ink/80 bg-white shadow-[0_14px_30px_-18px_rgba(11,19,36,0.45)] lg:translate-x-1.5"
                        : "border-h-line bg-h-paper/60 hover:border-h-ink/30 hover:bg-white"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block font-editorial text-[18px] font-semibold leading-tight text-h-ink lg:text-[20px]">{item.title}</span>
                      <span className="mt-1 block font-term text-[10.5px] text-h-muted">{item.sub}</span>
                    </span>
                    <span className={`font-term text-[11px] transition-colors ${selected ? "text-h-blue" : "text-h-muted"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {selected && rotating && (
                      <span
                        key={active}
                        aria-hidden
                        className="h-progress absolute inset-x-0 bottom-0 h-[3px] bg-h-blue"
                        onAnimationEnd={() => setActive((a) => (a + 1) % solutions.length)}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id="solucao-painel"
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              className="relative overflow-hidden rounded-[24px] bg-h-deep p-7 text-white md:p-10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -ml-36 -mt-36 h-72 w-72 rounded-full bg-h-blue/30 blur-3xl transition-transform duration-1000 ease-out"
                style={{ transform: `translate(${glow[active][0]}px, ${glow[active][1]}px)` }}
              />
              <div key={active} className="relative">
                <p className="h-rise font-term text-[11px] tracking-wider text-h-sky">FRENTE {String(active + 1).padStart(2, "0")}</p>
                <h3 className="h-rise mt-3 font-editorial text-[30px] font-semibold leading-tight md:text-[36px]" style={{ animationDelay: "60ms" }}>
                  {s.title}
                </h3>
                <p className="h-rise mt-3 max-w-xl text-[16px] leading-relaxed text-white/70" style={{ animationDelay: "120ms" }}>
                  {s.desc}
                </p>
                <ul className="mt-7 space-y-3">
                  {s.bullets.map((b, i) => (
                    <li
                      key={b}
                      className="h-rise flex gap-3 text-[14.5px] leading-snug text-white/90"
                      style={{ animationDelay: `${200 + i * 90}ms` }}
                    >
                      <span aria-hidden className="mt-0.5 text-h-okdark">→</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div
                  className="h-rise mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
                  style={{ animationDelay: "560ms" }}
                >
                  <p className="font-term text-[11.5px] text-white/55">
                    ideal para: <span className="text-white/80">{s.ideal}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onContact(s.interesse)}
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-h-ink transition-colors hover:bg-h-paper"
                  >
                    Conversar sobre isso
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default BuildSection;
