import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check, Loader2, Zap } from "lucide-react";
import { MainCta } from "./ContactLink";
import { SplitText } from "./Reveal";
import { prefersReducedMotion, useCountUp, useIntroReleased, useMounted, wordCount } from "./hooks";

const LINE_1 = "Quantas horas o seu time perde";
const LINE_2 = "no que a IA já faz sozinha?";
const WORD_STEP = 70;

const seals = ["Diagnóstico gratuito com documento", "Preço fechado antes de começar", "Você fala com quem constrói", "Dados e contas no seu nome"];

// Painel ilustrativo: tarefas que a Kelmor tira da mão do time.
const autoRows = [
  { id: "leads", hours: 18 },
  { id: "pipeline", label: "Atualizar o pipeline no CRM", hours: 12 },
  { id: "report", label: "Enviar relatório semanal de vendas", hours: 6 },
];

// O painel cai do céu ao carregar a página (ms); o impacto acontece em ~58% da queda.
const PANEL_DROP_AT = 650;
const DROP_MS = 1150;
const PANEL_LANDS_AT = PANEL_DROP_AT + Math.round(DROP_MS * 0.58);

// Momento (ms) em que cada tarefa automática conclui (e o cartão dela cai); depois aparece a exceção.
const DONE_AT = [2300, 3000, 3700];
const ASK_AT = 4400;

const capabilities = [
  "Pedidos do WhatsApp direto no ERP",
  "Follow-up automático de leads",
  "Conciliação de extrato bancário",
  "Agendamento pelo WhatsApp",
  "Relatório no WhatsApp do gestor",
  "Leitura de NF-e e boletos",
  "Kanban de vendas",
  "Painel de indicadores",
  "Agente de IA 24h",
  "Integração com planilhas",
];

const HomeHero = () => {
  // com a abertura na tela, a sequência de entrada espera a cortina subir
  const play = useIntroReleased();
  const mounted = useMounted() && play;
  const [done, setDone] = useState(0);
  const [ask, setAsk] = useState(false);
  const [leads, setLeads] = useState(37);
  const stageRef = useRef<HTMLDivElement>(null);

  // Sequência de entrada do painel.
  useEffect(() => {
    if (!play) return;
    if (prefersReducedMotion()) {
      setDone(autoRows.length);
      setAsk(true);
      return;
    }
    const timers = DONE_AT.map((t, i) => setTimeout(() => setDone(i + 1), t));
    timers.push(setTimeout(() => setAsk(true), ASK_AT));
    return () => timers.forEach(clearTimeout);
  }, [play]);

  // Depois de pronto, continua chegando lead "ao vivo".
  useEffect(() => {
    if (done < autoRows.length || prefersReducedMotion()) return;
    const t = setInterval(() => setLeads((n) => n + 1), 3400);
    return () => clearInterval(t);
  }, [done]);

  const hoursTarget = autoRows.slice(0, done).reduce((s, r) => s + r.hours, 0);
  const hours = useCountUp(hoursTarget, true, 900);

  // Leve inclinação do painel seguindo o mouse.
  const onMove = (e: React.MouseEvent) => {
    const el = stageRef.current;
    if (!el || prefersReducedMotion()) return;
    el.style.setProperty("--tx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    el.style.setProperty("--ty", (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };
  const onLeave = () => {
    stageRef.current?.style.setProperty("--tx", "0");
    stageRef.current?.style.setProperty("--ty", "0");
  };

  const floatCards = [
    {
      side: "l" as const,
      pos: "-left-[220px] top-2",
      depth: 26,
      r: "-4deg",
      show: done >= 1,
      title: `${leads} leads respondidos`,
      desc: "Primeira resposta em segundos, inclusive de madrugada.",
      meta: "agora · automático",
      human: false,
    },
    {
      side: "l" as const,
      pos: "-left-[200px] bottom-14",
      depth: 14,
      r: "3deg",
      show: done >= 2,
      title: "Pipeline atualizado",
      desc: "Cada conversa virou etapa no CRM, sem digitar nada.",
      meta: "agora · automático",
      human: false,
    },
    {
      side: "r" as const,
      pos: "-right-[220px] top-10",
      depth: 22,
      r: "4deg",
      show: done >= 3,
      title: "Relatório enviado",
      desc: "Resumo da semana no WhatsApp do gestor.",
      meta: "seg 08:00 · automático",
      human: false,
    },
    {
      side: "r" as const,
      pos: "-right-[200px] bottom-8",
      depth: 12,
      r: "-3deg",
      show: ask,
      title: "1 aprovação para você",
      desc: "Proposta 12% abaixo da tabela. Aprovar ou recusar?",
      meta: "exceção · decisão humana",
      human: true,
    },
  ];

  const complete = done >= autoRows.length;

  return (
    <section
      id="inicio"
      className={`relative overflow-hidden pt-32 md:pt-40 ${play ? "" : "ki-hold"}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* fundo */}
      <div aria-hidden className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_30%,transparent_75%)]" />
      <div aria-hidden className="h-drift h-glow pointer-events-none absolute -left-40 top-10 h-[420px] w-[520px] text-h-blue/[0.08]" />
      <div aria-hidden className="h-drift-slow h-glow pointer-events-none absolute -right-40 top-40 h-[380px] w-[480px] text-h-sky/25" />

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        {/* treme de leve quando o painel bate no chão */}
        <div className="h-quake mx-auto max-w-5xl text-center" style={{ animationDelay: `${PANEL_LANDS_AT}ms` }}>
          <p className="h-rise mx-auto mb-6 inline-flex items-center rounded-full border border-h-line bg-white/70 px-4 py-2 text-[13px] font-medium leading-snug text-h-soft md:text-[14px]">
            Para PMEs que vendem e atendem pelo WhatsApp — em Goiás e em todo o Brasil
          </p>
          <h1
            className={`font-editorial text-[clamp(2.5rem,6.2vw,4.6rem)] font-semibold leading-[1.03] text-h-ink ${mounted ? "is-in" : ""}`}
          >
            <span className="block">
              <SplitText text={LINE_1} step={WORD_STEP} />
            </span>
            <span className="block text-h-blue">
              <SplitText text={LINE_2} delay={wordCount(LINE_1) * WORD_STEP + 80} step={WORD_STEP} />
            </span>
          </h1>
          <p
            className="h-rise mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-h-soft md:text-[18px]"
            style={{ animationDelay: "650ms" }}
          >
            A Kelmor desenha, constrói e mantém software, automações e agentes de IA sob medida para PMEs — começando
            pequeno: diagnóstico gratuito com documento, primeiro processo em até 30 dias e acompanhamento mensal com
            relatório. Produto próprio rodando em produção, não só promessa.
          </p>
          <div
            className="h-rise mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
            style={{ animationDelay: "780ms" }}
          >
            <MainCta />
            <a
              href="#ofertas"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-h-ink underline decoration-h-ink/25 underline-offset-[6px] transition-colors hover:decoration-h-ink"
            >
              Ver ofertas e preços
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </a>
          </div>
          <div className="h-rise" style={{ animationDelay: "880ms" }}>
            <p className="mt-5 text-[13.5px] text-h-muted">
              30–45 min de conversa · você recebe o documento com os 3 processos · sem custo e sem compromisso
            </p>
            <ul className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-x-4 gap-y-3 text-left md:flex md:justify-center md:gap-x-7">
              {seals.map((t) => (
                <li key={t} className="flex items-start gap-2 text-[13.5px] font-medium leading-snug text-h-ink">
                  <Check aria-hidden className="mt-px h-4 w-4 shrink-0 text-h-ok" strokeWidth={2.8} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Painel */}
        <div ref={stageRef} className="relative mx-auto mt-14 max-w-[640px] md:mt-20">
          {floatCards.map((c, i) => (
            <div
              key={i}
              aria-hidden
              className={`absolute ${c.pos} z-0 hidden w-[250px] transition-transform duration-500 ease-out xl:block`}
              style={{ transform: `translate3d(calc(var(--tx, 0) * ${-c.depth}px), calc(var(--ty, 0) * ${-c.depth}px), 0)` }}
            >
              {c.show && (
                // cada cartão cai do céu quando a tarefa dele termina
                <div className="h-drop" style={{ "--fall-r": c.side === "l" ? "-16deg" : "14deg" } as React.CSSProperties}>
                  <div
                    className={`h-float rounded-2xl border p-4 shadow-[0_18px_40px_-18px_rgba(11,19,36,0.25)] ${
                      c.human ? "border-h-warn/20 bg-h-warnsoft" : "border-h-line bg-white"
                    }`}
                    style={{ "--r": c.r, animationDelay: `${i * -1.6}s` } as React.CSSProperties}
                  >
                    <p className="flex items-center gap-2 text-[14px] font-semibold text-h-ink">
                      <span
                        className={`grid h-5 w-5 place-items-center rounded-md text-[11px] font-bold ${
                          c.human ? "bg-h-warn text-white" : "bg-h-ok/10 text-h-ok"
                        }`}
                      >
                        {c.human ? "!" : <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      <span className="tabular-nums">{c.title}</span>
                    </p>
                    <p className="mt-1.5 text-[13px] leading-snug text-h-soft">{c.desc}</p>
                    <p className="mt-2.5 font-term text-[10.5px] text-h-muted">{c.meta}</p>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* sombra no chão: cresce enquanto o painel cai */}
          <span
            aria-hidden
            className="h-drop-shadow h-glow pointer-events-none absolute inset-x-[6%] -bottom-1 h-10 text-h-ink/[0.14] opacity-[0.38]"
            style={{ animationDelay: `${PANEL_DROP_AT}ms`, "--glow-inset": "-100% -6%" } as React.CSSProperties}
          />
          <div
            className="relative z-10 transition-transform duration-500 ease-out"
            style={{ transform: "perspective(1400px) rotateX(calc(var(--ty, 0) * -5deg)) rotateY(calc(var(--tx, 0) * 6deg))" }}
          >
            <div
              className="h-drop rounded-[22px] bg-h-deep p-3 shadow-[0_40px_80px_-30px_rgba(11,26,51,0.6)] ring-1 ring-white/5 sm:p-4"
              style={{ animationDelay: `${PANEL_DROP_AT}ms`, "--fall-r": "-5deg" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-3 px-2 pb-3 pt-1 font-term text-[11px] text-white/50">
                <span className="inline-flex items-center gap-2">
                  <span className="h-live inline-block h-1.5 w-1.5 rounded-full bg-h-okdark text-h-okdark" />
                  Operação · ao vivo
                </span>
                <span className="tabular-nums">
                  {complete ? `3 automáticas · ${ask ? 1 : 0} para você` : `processando ${done}/3…`}
                </span>
              </div>

              <ul className="space-y-2">
                {autoRows.map((r, i) => {
                  const isDone = done > i;
                  const label = r.id === "leads" ? `Responder ${leads} leads no WhatsApp` : r.label;
                  return (
                    <li
                      key={r.id}
                      className="h-rise relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-3 font-term text-[12px] sm:text-[12.5px]"
                      style={{ animationDelay: `${PANEL_LANDS_AT + 300 + i * 120}ms` }}
                    >
                      {r.id === "leads" && leads > 37 && <span key={leads} aria-hidden className="h-flash pointer-events-none absolute inset-0" />}
                      <span
                        key={isDone ? "ok" : "wait"}
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-md ${
                          isDone ? "h-pop bg-h-okdark text-h-deep" : "text-white/40"
                        }`}
                      >
                        {isDone ? <Check className="h-3 w-3" strokeWidth={3.2} /> : <Loader2 className="h-spin h-4 w-4" />}
                      </span>
                      <span className={`relative min-w-0 flex-1 truncate tabular-nums transition-colors duration-500 ${isDone ? "text-white/90" : "text-white/55"}`}>
                        {label}
                      </span>
                      <span
                        className={`relative hidden text-[11px] transition-colors duration-500 sm:inline ${isDone ? "text-white/30 line-through" : "text-white/40"}`}
                      >
                        {r.hours}h/mês
                      </span>
                      <span
                        key={isDone ? "b-ok" : "b-wait"}
                        className={`relative shrink-0 rounded-full px-2.5 py-1 text-[10.5px] ring-1 ${
                          isDone ? "h-pop bg-h-okdark/10 text-h-okdark ring-h-okdark/25" : "text-white/40 ring-white/10"
                        }`}
                      >
                        {isDone ? "✓ automático" : "processando…"}
                      </span>
                    </li>
                  );
                })}

                <li
                  className="h-rise relative flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-3 font-term text-[12px] sm:text-[12.5px]"
                  style={{ animationDelay: `${PANEL_LANDS_AT + 660}ms` }}
                >
                  <span
                    key={ask ? "ask" : "wait"}
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-md text-[11px] font-bold ${
                      ask ? "h-pop bg-h-warn text-white" : "text-white/40"
                    }`}
                  >
                    {ask ? "!" : <Loader2 className="h-spin h-4 w-4" />}
                  </span>
                  <span className={`min-w-0 flex-1 truncate transition-colors duration-500 ${ask ? "text-white/90" : "text-white/55"}`}>
                    Aprovar proposta abaixo da tabela
                  </span>
                  <span className="hidden text-[11px] text-white/45 sm:inline">exceção</span>
                  <span
                    key={ask ? "b-ask" : "b-wait"}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] ring-1 ${
                      ask ? "h-pop bg-h-warn/15 text-[#f3a868] ring-h-warn/30" : "text-white/40 ring-white/10"
                    }`}
                  >
                    {ask && <span className="h-live inline-block h-1.5 w-1.5 rounded-full bg-[#f3a868] text-[#f3a868]" />}
                    {ask ? "você decide" : "analisando…"}
                  </span>
                </li>
              </ul>

              <div className="mt-4 flex items-end justify-between gap-4 border-t border-dashed border-white/10 px-2 pb-1 pt-4">
                <span className="font-term text-[11px] text-white/55">Horas devolvidas ao time</span>
                <span className="flex items-baseline gap-1.5">
                  <span className="font-editorial text-[40px] font-semibold leading-none text-white tabular-nums">{hours}</span>
                  <span className="font-term text-[12px] text-h-okdark">h/mês</span>
                </span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-term text-[10.5px] text-h-muted">exemplo ilustrativo de uma operação comercial</p>
        </div>
      </div>

      {/* Faixa rolando */}
      <div className="h-rise relative mt-16 md:mt-20" style={{ animationDelay: "1200ms" }}>
        <p className="mb-3 text-center font-term text-[11px] text-h-muted">// exemplos do que dá para automatizar</p>
        <div className="h-marquee-wrap overflow-hidden border-y border-h-line bg-white/50 py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="h-marquee flex w-max items-center">
            {[...capabilities, ...capabilities].map((t, i) => (
              <span
                key={i}
                aria-hidden={i >= capabilities.length}
                className="flex items-center gap-3 whitespace-nowrap pr-10 font-editorial text-[18px] text-h-soft md:text-[20px]"
              >
                <Zap className="h-3.5 w-3.5 shrink-0 text-h-blue" fill="currentColor" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="h-14 md:h-16" />
    </section>
  );
};

export default HomeHero;
