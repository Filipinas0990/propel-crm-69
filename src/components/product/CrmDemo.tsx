import { useCallback, useRef, useState } from "react";
import { sceneProgress, useOnScrollFrame, useReducedMotion } from "./useScrollScene";

type Msg = { from: "cliente" | "robo" | "time"; text: string };

const talk: Msg[] = [
  { from: "cliente", text: "Oi! Quero um orçamento." },
  { from: "robo", text: "Oi, Marina! É para sua casa ou para empresa?" },
  { from: "cliente", text: "Empresa, 12 unidades." },
  { from: "robo", text: "Anotado. Já passei para o time de Vendas." },
  { from: "time", text: "Bom dia, Marina! Vi que são 12 unidades. Segue a proposta." },
];

/** Quatro momentos da mesma conversa. `upTo` = quantas mensagens já aconteceram. */
const moments = [
  { when: "21:03", what: "A cliente escreve", note: "A loja fechou às 18h. A conversa entra na caixa do time, não no celular de alguém.", upTo: 1, stage: 0, status: "Sem atendente" },
  { when: "21:04", what: "O robô tria", note: "Ele usa as perguntas que você definiu, marca a etiqueta e coloca na fila certa.", upTo: 4, stage: 0, status: "Na fila de Vendas", tag: "Orçamento" },
  { when: "08:12", what: "Vendas assume", note: "Quem chega de manhã já sabe o que ela quer. A cliente não repete nada.", upTo: 5, stage: 1, status: "Com Paulo, de Vendas", tag: "Orçamento" },
  { when: "Quinta", what: "A retomada sai", note: "Paulo deixou a mensagem agendada. Ela sai no dia, mesmo com o balcão cheio.", upTo: 5, stage: 1, status: "Com Paulo, de Vendas", tag: "Orçamento", scheduled: "Oi, Marina! Conseguiu ver a proposta?" },
];

const others = [
  { n: "Loja Aurora", m: "Chegou, obrigada!" },
  { n: "João Lima", m: "Fechado, pode enviar" },
  { n: "Bruna Reis", m: "Vocês entregam sábado?" },
];
const stages = [
  { t: "Novo", fixed: ["Bruna Reis"] },
  { t: "Proposta", fixed: ["Loja Sul"] },
  { t: "Fechado", fixed: ["João Lima"] },
];

const who = { robo: "Robô", time: "Paulo" };

/**
 * A mesma conversa em quatro momentos. A tela fica parada e a rolagem avança o relógio;
 * clicar num horário leva direto a ele.
 */
const CrmDemo = () => {
  const [at, setAt] = useState(0);
  const section = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const m = moments[at];

  const follow = useCallback((el: HTMLElement) => setAt(Math.min(moments.length - 1, Math.floor(sceneProgress(el) * moments.length))), []);
  useOnScrollFrame(section, follow, !still);

  const goTo = (i: number) => {
    setAt(i);
    const el = section.current;
    if (still || !el) return;
    const room = el.offsetHeight - window.innerHeight;
    if (room > 0) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + room * ((i + 0.5) / moments.length), behavior: "instant" });
  };

  return (
    <section ref={section} className={`relative bg-white ${still ? "py-16" : "h-[260svh]"}`}>
      <div className={still ? "" : "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-[72px]"}>
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
          <h2 className="mb-4 font-editorial text-[clamp(1.7rem,3.4vw,2.7rem)] font-semibold leading-[1.05] text-h-ink md:mb-5">
            Uma mensagem às 21:03. Veja o que acontece.
          </h2>
    <figure>
      <div className="overflow-hidden rounded-[20px] bg-h-deep p-2 md:p-3">
        <div role="group" aria-label="Momentos da conversa" className="grid grid-cols-4 gap-1">
          {moments.map((x, i) => (
            <button
              key={x.when}
              type="button"
              aria-pressed={i === at}
              onClick={() => goTo(i)}
              className={`rounded-xl px-2 py-2.5 text-left md:px-4 md:py-3 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                i === at ? "bg-white text-h-ink" : "text-white/80 hover:bg-white/10"
              }`}
            >
              <span className="block text-[17px] font-semibold tabular-nums leading-tight md:text-[24px]">{x.when}</span>
              <span className="sr-only text-[14px] md:not-sr-only md:block">{x.what}</span>
            </button>
          ))}
        </div>

        <p aria-live="polite" className="min-h-[84px] px-3 py-3 text-[15px] leading-snug text-white md:min-h-0 md:px-4 md:py-4 md:text-[16.5px]">
          {m.note}
        </p>

        <div className="grid overflow-hidden rounded-xl bg-white md:grid-cols-[190px_1fr] lg:grid-cols-[230px_1fr_250px]">
          <div className="hidden border-r border-h-line p-3 md:block">
            <p className="px-2 pb-2 text-[13px] font-semibold text-h-ink">Conversas</p>
            <div className="rounded-lg bg-h-blue/[0.09] px-2.5 py-2">
              <p className="text-[13px] font-semibold text-h-ink">Marina Alves</p>
              <p className="truncate text-[12.5px] text-h-soft">{talk[m.upTo - 1].text}</p>
            </div>
            {others.map((o) => (
              <div key={o.n} className="px-2.5 py-2">
                <p className="text-[13px] font-medium text-h-ink">{o.n}</p>
                <p className="truncate text-[12.5px] text-h-soft">{o.m}</p>
              </div>
            ))}
          </div>

          <div className="flex h-[clamp(230px,calc(100svh-400px),430px)] flex-col bg-h-paper md:h-[clamp(240px,calc(100svh-390px),410px)]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-h-line bg-white px-4 py-3 text-[13px]">
              <span className="font-semibold text-h-ink">Marina Alves</span>
              <span className="text-h-soft">{m.status}</span>
              {m.tag && <span className="rounded bg-[#fdf0dc] px-2 py-0.5 font-medium text-[#8a4b0a]">{m.tag}</span>}
            </div>
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden p-4">
              {talk.slice(0, m.upTo).map((t) => (
                <p
                  key={t.text}
                  className={`h-rise w-fit max-w-[85%] shrink-0 rounded-xl px-3 py-2 text-[13.5px] leading-snug text-h-ink ${
                    t.from === "cliente" ? "bg-white" : t.from === "robo" ? "ml-auto bg-h-blue/[0.12]" : "ml-auto bg-h-ok/20"
                  }`}
                >
                  {t.from !== "cliente" && <span className="block text-[12px] font-semibold text-h-soft">{who[t.from]}</span>}
                  {t.text}
                </p>
              ))}
              {m.scheduled && (
                <p className="h-rise ml-auto w-fit max-w-[85%] shrink-0 rounded-xl border border-dashed border-h-ok px-3 py-2 text-[13.5px] leading-snug text-h-ink">
                  <span className="block text-[12px] font-semibold text-h-ok">Agendada para quinta, 10:00</span>
                  {m.scheduled}
                </p>
              )}
            </div>
          </div>

          <div className="hidden border-l border-h-line p-3 lg:block">
            <p className="px-1 pb-2 text-[13px] font-semibold text-h-ink">Pipeline</p>
            {stages.map((s, i) => (
              <div key={s.t} className="mb-3">
                <p className="px-1 pb-1 text-[12.5px] text-h-soft">{s.t}</p>
                <div className="space-y-1">
                  {i === m.stage && <p className="h-pop rounded-lg bg-h-blue px-2.5 py-1.5 text-[13px] font-semibold text-white">Marina Alves</p>}
                  {s.fixed.map((n) => (
                    <p key={n} className="rounded-lg bg-h-paper px-2.5 py-1.5 text-[13px] text-h-ink">{n}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] text-h-soft">Ilustração do sistema, com dados de exemplo.</figcaption>
    </figure>
        </div>
      </div>
    </section>
  );
};

export default CrmDemo;
