import { useEffect, useRef, useState, type ReactNode } from "react";
import { MainCta } from "@/components/home/ContactLink";
import { Check } from "lucide-react";
import { crmContacts, hero, seals, steps } from "./crmWhatsapp";
import { sceneProgress, useReducedMotion } from "./useScrollScene";

type Talk = { name: string; text: string; tag: "Vendas" | "Suporte"; owner: string; stage: 0 | 1 | 2; lost?: boolean; chaos: [x: number, y: number, rotate: number] };

// chaos: centro do card na abertura, em fração do palco, e a inclinação em graus
const talks: Talk[] = [
  { name: "Marina Alves", text: "Quero um orçamento", tag: "Vendas", owner: "Paulo", stage: 0, lost: true, chaos: [0.3, 0.1, -7] },
  { name: "João Lima", text: "Fechado, pode enviar", tag: "Vendas", owner: "Ana", stage: 2, chaos: [0.78, 0.17, 6] },
  { name: "Loja Aurora", text: "Meu pedido chegou?", tag: "Suporte", owner: "Bia", stage: 0, lost: true, chaos: [0.2, 0.33, 5] },
  { name: "Bruna Reis", text: "Entregam sábado?", tag: "Suporte", owner: "Bia", stage: 0, chaos: [0.66, 0.38, -5] },
  { name: "Rafael Dias", text: "Me manda o preço?", tag: "Vendas", owner: "Paulo", stage: 1, lost: true, chaos: [0.36, 0.55, -4] },
  { name: "Loja Sul", text: "Consegue desconto?", tag: "Vendas", owner: "Ana", stage: 1, chaos: [0.83, 0.58, 8] },
  { name: "Carla Mota", text: "Alguém aí?", tag: "Vendas", owner: "Paulo", stage: 1, lost: true, chaos: [0.19, 0.76, 7] },
  { name: "Diego Ramos", text: "Vou levar dois", tag: "Vendas", owner: "Ana", stage: 2, chaos: [0.6, 0.79, -6] },
  { name: "Nina Costa", text: "Troquei de endereço", tag: "Suporte", owner: "Bia", stage: 0, chaos: [0.82, 0.92, 4] },
];

const stages = ["Novo", "Proposta", "Fechado"];

type Pose = { x: number; y: number; w: number; r: number; o: number };
type Head = { t: string; x: number; y: number; w: number };

/** No celular cabem menos conversas sem sobrepor. */
const visibleTalks = (W: number, H: number) => (H < 380 || W < 340 ? talks.slice(0, 6) : talks);

/** Posição de cada card em cada fase, para um palco de W × H pixels. Cada arranjo fica centrado na altura. */
const layout = (W: number, H: number) => {
  const talks = visibleTalks(W, H);
  const few = talks.length < 9;
  const small = window.innerWidth < 900; // mesmo corte da altura do card
  const h = small ? 46 : 58;
  const gap = small ? 6 : 12;
  const top = small ? 30 : 44;
  const arrange = (names: string[], of: (t: Talk) => number, maxW: number): { poses: Pose[]; heads: Head[] } => {
    const cols = names.length;
    const w = Math.min(maxW, (W - gap * (cols - 1)) / cols);
    const left = (W - (w * cols + gap * (cols - 1))) / 2;
    const tallest = Math.max(...names.map((_, c) => talks.filter((t) => of(t) === c).length));
    const step = Math.min(h + gap, (H - top - h) / Math.max(1, tallest - 1));
    const y0 = Math.max(0, (H - top - h - step * (tallest - 1)) / 2);
    return {
      poses: talks.map((t, i) => {
        const at = talks.slice(0, i).filter((o) => of(o) === of(t)).length;
        return { x: left + of(t) * (w + gap), y: y0 + top + at * step, w, r: 0, o: 1 };
      }),
      heads: names.map((t, c) => ({ t, x: left + c * (w + gap), y: y0, w })),
    };
  };
  const looseW = Math.min(210, W * 0.44);
  const loose = (t: Talk, dy: number, spread: number): Pose => ({
    x: Math.min(W - looseW, Math.max(0, t.chaos[0] * W - looseW / 2)),
    y: Math.min(H - h, Math.max(0, t.chaos[1] * (few ? 1.5 : 1) * H - h / 2 + dy)),
    w: looseW,
    r: t.chaos[2] * spread,
    o: 1,
  });
  const inbox = arrange(["Caixa de entrada do time"], () => 0, 400);
  const queues = arrange(["Fila de Vendas", "Fila de Suporte"], (t) => (t.tag === "Vendas" ? 0 : 1), 260);
  const pipeline = arrange(stages, (t) => t.stage, 210);
  return {
    poses: [
      // sem resposta: os perdidos caem e apagam
      talks.map((t) => (t.lost ? { ...loose(t, H * 0.07, 2.2), o: 0.6 } : loose(t, -H * 0.02, 1.2))),
      inbox.poses,
      inbox.poses,
      queues.poses,
      pipeline.poses,
    ],
    heads: [[], inbox.heads, inbox.heads.map((h) => ({ ...h, t: "Cada conversa com dono" })), queues.heads, pipeline.heads],
  };
};

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const h2 = "font-editorial text-[clamp(2rem,4.3vw,3.5rem)] font-semibold leading-[1.04] text-h-ink";

const label = "mb-3 font-term text-[12px] tracking-[0.14em] text-h-blue md:mb-4";

const phases: ReactNode[] = [
  <>
    <p className={label}>COMO FUNCIONA</p>
    <h2 className={h2}>Do número bagunçado ao atendimento organizado, em quatro passos.</h2>
  </>,
  ...steps.map((s, i) => (
    <>
      <h3 className="font-editorial text-[clamp(1.6rem,3.4vw,2.8rem)] font-semibold leading-[1.06] text-h-ink">
        <span className="text-h-blue">{i + 1}.</span> {s.title}
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-h-soft md:mt-5 md:text-[17px]">{s.desc}</p>
      <p className="mt-3 max-w-md text-[15px] leading-snug text-h-ink md:mt-5 md:text-[16px]">
        <strong className="font-semibold text-h-ok">Você recebe:</strong> {s.get}
      </p>
      {i === steps.length - 1 && (
        <div className="mt-4 md:mt-7">
          <MainCta contact={crmContacts.piloto} label="Começar pelo piloto" />
          <p className="mt-3 hidden text-[14px] text-h-soft md:block">Implantação acompanhada por quem constrói, com treinamento do time incluso.</p>
        </div>
      )}
    </>
  )),
];
const last = phases.length - 1;

const Card = ({ t, phase }: { t: Talk; phase: number }) => {
  const extra = phase === 0 && t.lost ? "sem resposta" : phase === 3 ? t.tag : phase >= 2 ? t.owner : "";
  return (
    <div className="flex h-[46px] items-center gap-2 rounded-xl bg-white px-2.5 shadow-[0_10px_24px_-14px_rgba(11,26,51,0.5)] ring-1 ring-black/[0.06] min-[900px]:h-[58px] min-[900px]:px-3.5">
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12.5px] font-semibold leading-tight text-h-ink min-[900px]:text-[14px]">{t.name}</p>
        <p className={`truncate text-[12px] leading-tight min-[900px]:mt-0.5 min-[900px]:text-[13px] ${phase === 0 && t.lost ? "font-medium text-[#a8420c]" : "text-h-soft"}`}>
          {phase === 0 && t.lost ? extra : t.text}
        </p>
      </div>
      {phase >= 2 && (
        <span className={`h-pop shrink-0 rounded-md px-1.5 py-0.5 text-[12px] font-medium ${phase === 2 ? "" : "hidden min-[1100px]:block"} ${phase !== 3 ? "bg-h-ok/15 text-[#146b43]" : t.tag === "Vendas" ? "bg-h-blue/10 text-h-blue" : "bg-[#fdf0dc] text-[#8a4b0a]"}`}>
          {extra}
        </span>
      )}
    </div>
  );
};

/** Abertura: headline fixa e o pipeline já organizado ao lado, sem efeito de rolagem. */
export const CrmHero = () => (
  <section className="pb-16 pt-28 md:flex md:min-h-[min(100svh,860px)] md:items-center md:pb-14 md:pt-28">
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 md:grid-cols-[1.05fr_1fr] md:items-center md:px-6 lg:gap-16">
      <div>
        <p className={label}>{hero.label}</p>
        <h1 className="font-editorial text-[clamp(2.2rem,4.2vw,3.6rem)] font-semibold leading-[1.03] text-h-ink">{hero.title}</h1>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-h-soft md:mt-5 lg:text-[17px]">{hero.body}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-8">
          <MainCta contact={crmContacts.hero} label="Quero ver o CRM funcionando" />
          <a href="#preco" className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-h-ink underline decoration-h-ink/30 underline-offset-[6px] hover:decoration-h-ink">
            Ver preço e piloto
          </a>
        </div>
        <p className="mt-3 max-w-xl text-[14px] leading-snug text-h-soft">{hero.note}</p>
      </div>
      <figure>
        <div role="img" aria-label="Ilustração do CRM: conversas de WhatsApp nas etapas Novo, Proposta e Fechado, cada uma com um responsável." className="rounded-[20px] bg-h-deep p-3 md:p-4">
          <p aria-hidden className="px-1 pb-3 text-[15px] font-semibold text-white">Pipeline de vendas</p>
          <div aria-hidden className="grid grid-cols-3 gap-2">
            {stages.map((name, i) => (
              <div key={name} className="min-w-0 rounded-xl bg-white/[0.09] p-1.5 md:p-2">
                <p className="px-1 pb-2 pt-1 text-[13px] font-medium text-white/85">{name}</p>
                <div className="space-y-2">
                  {talks
                    .filter((t) => t.stage === i)
                    .map((t) => (
                      <div key={t.name} className="rounded-lg bg-white px-2.5 py-2">
                        <p className="text-[12.5px] font-semibold leading-tight text-h-ink lg:text-[14px]">{t.name}</p>
                        <p className="text-[12px] leading-snug text-h-soft lg:text-[13px]">{t.text}</p>
                        <p className="mt-1.5 text-[12px] font-medium text-[#146b43]">{t.owner}</p>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <figcaption className="mt-3 text-[13px] text-h-soft">Ilustração do sistema, com dados de exemplo.</figcaption>
      </figure>
      <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 md:col-span-2 lg:grid-cols-4">
        {seals.map((x) => (
          <li key={x} className="flex gap-2.5 text-[14.5px] leading-snug text-h-ink">
            <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-h-ok" strokeWidth={2.6} />
            {x}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/** Versão sem movimento: o resultado pronto e os mesmos textos, em ordem. */
const StillScene = () => (
  <section className="py-16">
    <div className="mx-auto max-w-3xl space-y-14 px-4 md:px-6">
      {phases.map((p, i) => (
        <div key={i}>{p}</div>
      ))}
    </div>
  </section>
);

/**
 * Logo abaixo da abertura: a tela fica parada enquanto a rolagem troca o texto e leva as conversas
 * da bagunça até o pipeline, um passo por vez. Com mouse, os cards soltos acompanham o ponteiro.
 */
const MovingScene = () => {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState(0);
  const [heads, setHeads] = useState<Head[][]>([]);

  useEffect(() => {
    const el = section.current!;
    const box = stage.current!;
    let plan = layout(box.clientWidth, box.clientHeight);
    let raf = 0;
    let shown = -1; // progresso já desenhado, que persegue o da rolagem
    const mouse = { x: 0, y: 0, cx: 0, cy: 0 };

    const draw = () => {
      raf = 0;
      const target = sceneProgress(el) * last;
      shown = shown < 0 ? target : mix(shown, target, 0.16);
      if (Math.abs(target - shown) < 0.0015) shown = target;
      mouse.cx = mix(mouse.cx, mouse.x, 0.1);
      mouse.cy = mix(mouse.cy, mouse.y, 0.1);

      const from = Math.min(last - 1, Math.floor(shown));
      const part = shown - from;
      cards.current.forEach((c, i) => {
        if (!c) return;
        c.style.display = plan.poses[0][i] ? "" : "none";
        if (!plan.poses[0][i]) return;
        const t = ease(clamp((part - 0.28 - i * 0.022) / 0.45)); // para, depois anda, um card após o outro
        const a = plan.poses[from][i];
        const b = plan.poses[from + 1][i];
        const loose = clamp(1 - shown); // só os cards soltos seguem o mouse
        const depth = (10 + (i % 4) * 9) * (0.12 + 0.88 * loose);
        c.style.width = `${mix(a.w, b.w, t)}px`;
        c.style.opacity = `${mix(a.o, b.o, t)}`;
        c.style.transform = `translate3d(${mix(a.x, b.x, t) + mouse.cx * depth}px, ${mix(a.y, b.y, t) + mouse.cy * depth}px, 0) rotate(${mix(a.r, b.r, t)}deg)`;
      });
      if (bar.current) bar.current.style.transform = `scaleX(${shown / last})`;
      setPhase(Math.min(last, Math.floor(shown + 0.45)));
      if (shown !== target || Math.abs(mouse.cx - mouse.x) + Math.abs(mouse.cy - mouse.y) > 0.004) ask();
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
      ask();
    };
    const onResize = () => {
      plan = layout(box.clientWidth, box.clientHeight);
      setHeads(plan.heads);
      ask();
    };
    onResize();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", onResize);
    el.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={section} className="relative h-[340svh] bg-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="mx-auto grid h-full max-w-6xl grid-rows-[auto_1fr] gap-4 px-4 pb-6 pt-[88px] md:grid-cols-[1fr_1.05fr] md:grid-rows-1 md:items-center md:gap-10 md:px-6 md:pb-8 lg:gap-16">
          <div>
            <div className="grid">
              {phases.map((p, i) => (
                <div
                  key={i}
                  className={`col-start-1 row-start-1 transition-[opacity,transform,visibility] duration-500 md:self-center ${
                    i === phase ? "visible opacity-100" : `invisible opacity-0 ${i < phase ? "-translate-y-6" : "translate-y-6"}`
                  }`}
                >
                  {p}
                </div>
              ))}
            </div>
            <span aria-hidden className="mt-6 hidden h-[3px] w-40 overflow-hidden rounded-full bg-h-ink/10 md:block">
              <span ref={bar} className="block h-full origin-left bg-h-blue" style={{ transform: "scaleX(0)" }} />
            </span>
          </div>

          <div
            ref={stage}
            role="img"
            aria-label="Ilustração: conversas de WhatsApp espalhadas se organizam numa caixa de entrada, depois em filas e por fim nas etapas do pipeline."
            className="relative h-full min-h-0 md:h-[min(74svh,620px)]"
          >
            {heads.map((row, i) =>
              row.map((h) => (
                <p
                  key={`${i}-${h.t}`}
                  aria-hidden
                  className={`absolute truncate border-b-2 border-h-ink pb-1 text-[12.5px] font-semibold text-h-ink transition-opacity duration-300 min-[900px]:pb-2 min-[900px]:text-[15px] ${i === phase ? "opacity-100" : "opacity-0"}`}
                  style={{ left: h.x, top: h.y, width: h.w }}
                >
                  {h.t}
                </p>
              )),
            )}
            {talks.map((t, i) => (
              <div key={t.name} aria-hidden ref={(n) => (cards.current[i] = n)} className="absolute left-0 top-0 will-change-transform [contain:layout]" style={{ width: 200 }}>
                <Card t={t} phase={phase} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CrmScene = () => (useReducedMotion() ? <StillScene /> : <MovingScene />);

export default CrmScene;
