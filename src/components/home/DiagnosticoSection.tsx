import { useEffect, useState } from "react";
import { MainCta } from "./ContactLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { prefersReducedMotion, useInView } from "./hooks";

const CMD = '$ kelmor diagnostico --processo "pedidos-whatsapp"';

const output: { text: string; tone: "ok" | "hint" }[] = [
  { text: "✓ 3 sistemas mapeados: WhatsApp, planilha, ERP", tone: "ok" },
  { text: "✓ 9 passos manuais encontrados", tone: "ok" },
  { text: "› gargalo: redigitar o pedido do WhatsApp no ERP", tone: "hint" },
  { text: "› ganho estimado: 5h por semana", tone: "hint" },
  { text: "✓ plano de automação enviado no WhatsApp", tone: "ok" },
];

const toneClass = { ok: "text-white/80", hint: "text-[#f3a868]" } as const;

const diagSteps = [
  { title: "Você conta onde trava", desc: "Pelo WhatsApp ou numa chamada rápida: qual tarefa mais consome seu time hoje, do jeito que ela acontece." },
  { title: "Mapeamos o processo", desc: "Sistemas envolvidos, passos manuais, onde o fluxo trava e quantas horas por semana isso consome." },
  { title: "Você recebe o documento", desc: "Os 3 processos de maior retorno, o custo do jeito atual e o preço fechado para começar — em até 2 dias úteis." },
];

/** Digita o comando, imprime a saída linha a linha e recomeça depois de uma pausa. */
function useTerminal(active: boolean) {
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setTyped(CMD.length);
      setShown(output.length);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(() => !cancelled && fn(), ms));

    setTyped(0);
    setShown(0);

    let i = 0;
    const typeNext = () => {
      i += 1;
      setTyped(i);
      if (i < CMD.length) later(typeNext, 26 + Math.random() * 45);
      else later(() => showLine(1), 500);
    };
    const showLine = (n: number) => {
      setShown(n);
      if (n < output.length) later(() => showLine(n + 1), 430);
      else later(() => setCycle((c) => c + 1), 6500);
    };
    later(typeNext, 500);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [active, cycle]);

  return { typed, shown, typing: typed < CMD.length, finished: shown >= output.length };
}

const DiagnosticoSection = () => {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { typed, shown, typing, finished } = useTerminal(inView);

  return (
    <section id="diagnostico" className="px-2 md:px-3">
      <div className="relative overflow-hidden rounded-[28px] bg-h-deep py-20 text-white md:py-28">
        {/* linhas decorativas que ondulam devagar */}
        <svg aria-hidden className="h-drift-slow pointer-events-none absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none" viewBox="0 0 1200 600">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M-50 ${150 + i * 70} C 300 ${60 + i * 60}, 700 ${420 - i * 40}, 1250 ${200 + i * 55}`}
              fill="none"
              stroke="#9cbcf3"
              strokeOpacity={0.22 - i * 0.03}
              strokeWidth="1"
            />
          ))}
        </svg>

        <div className="relative mx-auto max-w-5xl px-4 md:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <SectionHeading dark label="DIAGNÓSTICO GRATUITO" title="Em 30–45 minutos, você descobre onde a automação paga a conta primeiro.">
              <p>
                A gente mapeia o processo que mais consome seu time e você recebe um documento de 1–2 páginas com: os 3
                processos com maior retorno para automatizar, o custo estimado do jeito atual e o preço fechado do primeiro
                passo — incluindo o que não vale automatizar agora. Sem custo, sem compromisso e sem reunião de vendas
                disfarçada: se não fizer sentido, o documento continua seu.
              </p>
            </SectionHeading>

            <Reveal delay={120}>
              <div ref={ref} className="overflow-hidden rounded-2xl border border-h-okdark/25 bg-black/30 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="ml-2 font-term text-[10.5px] text-white/35">diagnostico.log</span>
                </div>
                <div className="min-h-[222px] p-5 font-term text-[12px] leading-[1.9] sm:text-[12.5px]" aria-label="Exemplo de diagnóstico">
                  <p className="break-words text-white">
                    {CMD.slice(0, typed)}
                    {typing && <span aria-hidden className="term-caret ml-0.5 text-h-okdark" />}
                  </p>
                  {output.slice(0, shown).map((l) => (
                    <p key={l.text} className={`h-rise break-words ${toneClass[l.tone]}`} style={{ animationDuration: "0.35s" }}>
                      {l.text}
                    </p>
                  ))}
                  {finished && (
                    <p className="h-rise text-white">
                      $ <span aria-hidden className="term-caret text-h-okdark" />
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-2 text-right font-term text-[10.5px] text-white/40">exemplo ilustrativo de diagnóstico</p>
            </Reveal>
          </div>

          <ol className="mt-12 grid gap-3 md:grid-cols-3">
            {diagSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 110}>
                {/* hover num div interno: o .reveal controla o transform do <li> */}
                <div className="h-full rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/[0.06] transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
                  <span className="font-term text-[11px] text-h-okdark">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-[15.5px] font-semibold">{s.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-white/60">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="mt-10 text-center">
            <MainCta light />
            <p className="mt-3 text-[13px] text-white/60">Grátis para PMEs · sem custo e sem compromisso · documento seu, feche com a Kelmor ou não</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiagnosticoSection;
