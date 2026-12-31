import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import Reveal, { SplitText } from "./Reveal";
import { MainCta } from "./ContactLink";
import { prefersReducedMotion, useInView, wordCount } from "./hooks";

type Mode = "sem" | "com";

const TITLE_1 = "Seu time não foi contratado";
const TITLE_2 = "para copiar dado de uma tela para outra.";

const chips = ["Menos digitação", "Sistemas conversando", "Dados que batem", "Nenhum lead sem resposta"];

const orders = [
  { id: "#2041", item: "3× A20" },
  { id: "#2042", item: "1× B12" },
];

const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="flex h-full flex-col rounded-2xl bg-white p-3 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)] sm:min-h-[184px]">
    <p className="border-b border-h-line px-1 pb-2.5 font-term text-[11px] text-h-muted">{title}</p>
    <div className="flex flex-1 flex-col gap-2 pt-3">{children}</div>
  </div>
);

const OrderRow = ({ id, item, mode, sem, com, delay }: { id: string; item: string; mode: Mode; sem: string; com: string; delay: number }) => (
  <div
    className={`h-rise flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 font-term text-[11px] leading-tight sm:flex-col sm:items-start sm:gap-0.5 ${
      mode === "sem" ? "bg-h-warnsoft text-[#b45a1c]" : "bg-h-ok/[0.08] text-h-ok"
    }`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <span className="truncate">
      {id} {item}
    </span>
    <span className="inline-flex shrink-0 items-center gap-1 opacity-80">
      {mode === "sem" ? (
        <>
          {sem}
          <span aria-hidden className="term-caret !w-[0.45em] opacity-70" />
        </>
      ) : (
        <>
          <Check className="h-3 w-3" strokeWidth={3} />
          {com}
        </>
      )}
    </span>
  </div>
);

const Arrow = ({ mode }: { mode: Mode }) => (
  <div aria-hidden className="relative hidden w-7 self-center sm:block">
    <svg viewBox="0 0 40 12" className="h-3 w-7">
      <path
        d="M0 6 H34"
        fill="none"
        strokeWidth="1.6"
        className={mode === "com" ? "h-dash stroke-h-okdark" : "stroke-white/20"}
        strokeDasharray={mode === "com" ? undefined : "2 4"}
      />
      <path d="M30 1 L36 6 L30 11" fill="none" strokeWidth="1.6" className={mode === "com" ? "stroke-h-okdark" : "stroke-white/20"} />
    </svg>
    {mode === "com" && (
      <span className="h-travel absolute -top-0.5 left-0 h-2 w-2 rounded-full bg-h-okdark shadow-[0_0_12px_2px_rgba(99,214,159,0.7)]" />
    )}
  </div>
);

const RetrabalhoSection = () => {
  const [mode, setMode] = useState<Mode>("sem");
  const [touched, setTouched] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>();

  // Alterna sozinho até a pessoa clicar.
  useEffect(() => {
    if (!inView || touched || prefersReducedMotion()) return;
    const t = setInterval(() => setMode((m) => (m === "sem" ? "com" : "sem")), 4200);
    return () => clearInterval(t);
  }, [inView, touched]);

  const pick = (m: Mode) => {
    setTouched(true);
    setMode(m);
  };

  // No modo "com", a informação flui da esquerda para a direita.
  const d = (panel: number, row: number) => (mode === "com" ? panel * 320 + row * 90 : row * 60);

  return (
    <section className="px-2 md:px-3">
      <div className="dots-light relative overflow-hidden rounded-[28px] bg-h-deep py-20 text-white md:py-28">
        <div aria-hidden className="h-drift h-glow pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] text-h-blue/30" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="mb-4 flex items-center gap-2 font-term text-[12px] tracking-[0.18em] text-h-okdark">
              <span aria-hidden className="h-px w-6 bg-current" />
              ONDE O TEMPO SOME
            </p>
            <h2 className="font-editorial text-[clamp(2.2rem,4.2vw,3.25rem)] font-semibold leading-[1.04]">
              <span className="block">
                <SplitText text={TITLE_1} />
              </span>
              <span className="block text-h-sky">
                <SplitText text={TITLE_2} delay={wordCount(TITLE_1) * 55 + 60} />
              </span>
            </h2>
            <div className="mt-6 max-w-lg space-y-4 text-[16.5px] leading-relaxed text-white/70">
              <p>
                O pedido chega no WhatsApp, alguém copia para a planilha e depois lança no sistema. O orçamento fica sem
                retorno porque ninguém lembrou do follow-up. O lead das 22h só é respondido às 9h — depois do concorrente.
                Cada passagem manual toma tempo do time e abre espaço para erro.
              </p>
              <p>
                A Kelmor conecta essas etapas: o dado entra uma vez e anda sozinho entre WhatsApp, planilha, ERP e e-mail —
                com uma pessoa aprovando o que é sensível.
              </p>
            </div>
            <ul className="h-stagger mt-8 flex flex-wrap gap-2.5">
              {chips.map((c, i) => (
                <li
                  key={c}
                  style={{ "--i": i + 3 } as React.CSSProperties}
                  className="inline-flex items-center gap-1.5 rounded-full border border-h-okdark/25 bg-h-okdark/[0.08] px-3.5 py-1.5 text-[13px] text-h-okdark"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <MainCta light />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div ref={ref}>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div role="group" aria-label="Comparar" className="relative grid grid-cols-2 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10">
                  <span
                    aria-hidden
                    className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-500"
                    style={{
                      transform: mode === "com" ? "translateX(100%)" : "none",
                      transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                    }}
                  />
                  {(["sem", "com"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={mode === m}
                      onClick={() => pick(m)}
                      className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 ${
                        mode === m ? "text-h-ink" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {m === "sem" ? "Sem Kelmor" : "Com Kelmor"}
                    </button>
                  ))}
                </div>
                <span
                  key={mode}
                  aria-live="polite"
                  className={`h-pop rounded-full px-3 py-1 font-term text-[11px] ${
                    mode === "sem" ? "bg-h-warnsoft text-[#b45a1c]" : "bg-h-okdark/15 text-h-okdark"
                  }`}
                >
                  {mode === "sem" ? "digitado 3×" : "1 vez · automático"}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-1.5">
                <div>
                  <Panel title="WhatsApp · pedido">
                    <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#e9f7ef] px-3 py-2 text-[12.5px] leading-snug text-h-ink">
                      Oi! Quero 3 caixas do modelo A20, entrega na sexta.
                    </div>
                    <p className="px-1 font-term text-[10px] text-h-muted">Cliente · 09:14</p>
                    <p
                      className={`mt-auto px-1 font-term text-[10.5px] transition-all duration-500 ${
                        mode === "com" ? "translate-y-0 text-h-ok opacity-100" : "translate-y-1 opacity-0"
                      }`}
                    >
                      ✓ lido pelo sistema
                    </p>
                  </Panel>
                </div>
                <Arrow mode={mode} />
                <div>
                  <Panel title="Planilha · controle">
                    {orders.map((o, i) => (
                      // a key muda com o modo, então a linha "re-entra" a cada troca
                      <OrderRow key={`${o.id}-${mode}`} {...o} mode={mode} sem="redigitando" com="sincronizado" delay={d(1, i)} />
                    ))}
                  </Panel>
                </div>
                <Arrow mode={mode} />
                <div>
                  <Panel title="ERP · pedidos">
                    {orders.map((o, i) => (
                      <OrderRow key={`${o.id}-${mode}`} {...o} mode={mode} sem="de novo" com="lançado" delay={d(2, i)} />
                    ))}
                  </Panel>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default RetrabalhoSection;
