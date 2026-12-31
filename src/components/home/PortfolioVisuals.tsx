import { Check, CodeXml, Flame, Mail, Megaphone, MessageCircle, MessagesSquare, Monitor, Trophy, Zap } from "lucide-react";
import type { Project } from "./content";

/*
 * Ilustrações do portfólio: mini-telas desenhadas em HTML/CSS (sem prints), uma por projeto.
 * Nomes e valores são de exemplo — o card mostra "Tela ilustrativa" para deixar isso claro.
 */

const shadow = "shadow-[0_22px_48px_-22px_rgba(11,19,36,0.45)] ring-1 ring-black/[0.06]";

// ── Kelmor para Imobiliárias: pipeline + lead chegando pelo WhatsApp ──
const ImobVisual = () => {
  const cols = [
    { t: "Novo lead", cards: [{ n: "Ana Souza", s: "Apto 2 quartos", hot: true }, { n: "Marcos Lima", s: "Casa com quintal" }] },
    { t: "Visita", cards: [{ n: "Júlia Prado", s: "Sáb · 10h" }, { n: "Pedro Alves", s: "Seg · 15h" }] },
    { t: "Proposta", cards: [{ n: "Rafael Dias", s: "Apto 3 quartos" }] },
  ];
  return (
    <div className="relative w-full max-w-[470px] pb-16">
      <div className={`rounded-2xl bg-white p-3 ${shadow}`}>
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-[12px] font-semibold text-h-ink">Pipeline de vendas</span>
          <span className="font-term text-[10px] text-h-muted">5 leads</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {cols.map((col) => (
            <div key={col.t} className="min-w-0 rounded-xl bg-h-paper p-1.5 sm:p-2">
              <p className="mb-2 flex justify-between px-0.5 font-term text-[9px] uppercase tracking-wide text-h-muted">
                <span className="truncate">{col.t}</span>
                <span>{col.cards.length}</span>
              </p>
              <div className="space-y-1.5">
                {col.cards.map((c) => (
                  <div key={c.n} className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-black/[0.04]">
                    <p className="truncate text-[11px] font-semibold text-h-ink">{c.n}</p>
                    <p className="truncate text-[10px] text-h-muted">{c.s}</p>
                    {c.hot && (
                      <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-h-warnsoft px-1.5 py-0.5 text-[9px] font-medium text-[#b45a1c]">
                        <Flame className="h-2.5 w-2.5" /> quente
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        // fica quase toda abaixo do pipeline, para não cobrir os cards
        className={`h-float absolute bottom-0 right-2 w-[214px] rounded-xl bg-white p-3 sm:-right-5 ${shadow}`}
        style={{ "--r": "-2deg" } as React.CSSProperties}
      >
        <p className="flex items-center gap-2 text-[11px] font-semibold text-h-ink">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#25d366] text-white">
            <MessageCircle className="h-3 w-3" />
          </span>
          Ana Souza · WhatsApp
        </p>
        <p className="mt-1.5 text-[11.5px] text-h-soft">“Ainda está disponível?”</p>
        <p className="mt-1.5 font-term text-[9.5px] text-h-ok">✓ IA respondeu · agora</p>
      </div>
    </div>
  );
};

// ── Speedchat: uma caixa de entrada para todos os canais ──
const SpeedchatVisual = ({ accent }: { accent: string }) => {
  const rows = [
    { icon: MessageCircle, color: "#25d366", name: "Patrícia", msg: "Meu pedido já saiu?", time: "agora", unread: 2 },
    { icon: Mail, color: "#1452b0", name: "Loja Aurora", msg: "Segue o orçamento em anexo", time: "2 min", unread: 0 },
    { icon: MessagesSquare, color: "#6d4ee0", name: "Visitante do site", msg: "Vocês atendem no sábado?", time: "5 min", unread: 1 },
  ];
  return (
    <div className={`w-full max-w-[330px] rounded-2xl bg-white p-3 ${shadow}`}>
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[12px] font-semibold text-h-ink">Caixa de entrada</span>
        <span className="rounded-full px-2 py-0.5 font-term text-[9.5px] text-white" style={{ background: accent }}>
          3 canais
        </span>
      </div>
      <ul className="space-y-1">
        {rows.map((r) => {
          const Icon = r.icon;
          return (
            <li key={r.name} className="flex items-center gap-2.5 rounded-lg px-1.5 py-2 transition-colors group-hover/card:bg-h-paper/60">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: `${r.color}1f`, color: r.color }}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11.5px] font-semibold text-h-ink">{r.name}</span>
                <span className="block truncate text-[10.5px] text-h-muted">{r.msg}</span>
              </span>
              <span className="flex shrink-0 flex-col items-end gap-1">
                <span className="font-term text-[9px] text-h-muted">{r.time}</span>
                {r.unread > 0 && (
                  <span className="grid h-4 min-w-4 place-items-center rounded-full px-1 text-[9px] font-bold text-white" style={{ background: accent }}>
                    {r.unread}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex items-center gap-2 border-t border-h-line px-1 pt-2">
        <span className="flex -space-x-1.5">
          {["B", "C", "D"].map((l, i) => (
            <span
              key={l}
              className="grid h-5 w-5 place-items-center rounded-full text-[9px] font-semibold text-white ring-2 ring-white"
              style={{ background: ["#1452b0", "#0f9d6b", "#c2700a"][i] }}
            >
              {l}
            </span>
          ))}
        </span>
        <span className="font-term text-[9.5px] text-h-muted">time atendendo junto</span>
      </div>
    </div>
  );
};

// ── Rede de farmácias: ranking de gestores ──
const FarmaciasVisual = ({ accent }: { accent: string }) => {
  const lojas = [
    { n: "Loja Centro", v: 92 },
    { n: "Loja Norte", v: 78 },
    { n: "Loja Sul", v: 63 },
    { n: "Loja Leste", v: 49 },
  ];
  return (
    <div className="relative w-full max-w-[330px] pt-4">
      <div className={`rounded-2xl bg-white p-3.5 ${shadow}`}>
        <div className="mb-3 flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md" style={{ background: `${accent}1a`, color: accent }}>
            <Trophy className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-semibold text-h-ink">Ranking de gestores</span>
          <span className="ml-auto font-term text-[9.5px] text-h-muted">semana</span>
        </div>
        <ul className="space-y-2">
          {lojas.map((l, i) => (
            <li key={l.n} className="grid grid-cols-[14px_72px_1fr_30px] items-center gap-2 text-[10.5px]">
              <span className="font-term text-h-muted">{i + 1}</span>
              <span className="truncate font-medium text-h-ink">{l.n}</span>
              <span className="h-2 overflow-hidden rounded-full bg-h-paper">
                <span
                  className="h-grow-x block h-full rounded-full"
                  style={{ width: `${l.v}%`, background: accent, opacity: 1 - i * 0.18, transitionDelay: `${300 + i * 120}ms` }}
                />
              </span>
              <span className="text-right font-term text-[9.5px] text-h-muted">{l.v}%</span>
            </li>
          ))}
        </ul>
      </div>
      <span
        className={`h-float absolute -top-1 right-0 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10.5px] font-medium text-h-ink ${shadow}`}
        style={{ "--r": "3deg" } as React.CSSProperties}
      >
        <Megaphone className="h-3 w-3" style={{ color: accent }} />
        Campanha da semana
      </span>
    </div>
  );
};

// ── API de WhatsApp: seu sistema ⇄ API Kelmor ⇄ WhatsApp ──
const ApiVisual = ({ accent }: { accent: string }) => {
  const Track = ({ delay }: { delay: number }) => (
    <span className="relative mx-1 h-px flex-1 bg-white/20">
      <span
        className="h-scan-x absolute -top-[3px] h-[7px] w-[7px] -translate-x-1/2 rounded-full"
        style={{ background: "#b9a6ff", boxShadow: "0 0 10px 2px rgba(185,166,255,0.7)", animationDelay: `${delay}ms` }}
      />
    </span>
  );
  const Node = ({ icon: Icon, label, bg }: { icon: typeof Zap; label: string; bg: string }) => (
    <span className="flex w-[62px] shrink-0 flex-col items-center gap-1.5 sm:w-[72px]">
      <span className="grid h-10 w-10 place-items-center rounded-xl text-white ring-1 ring-white/15" style={{ background: bg }}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="text-center text-[10px] leading-tight text-white/75">{label}</span>
    </span>
  );
  return (
    <div className={`w-full max-w-[340px] rounded-2xl bg-[#17112b] p-3 text-white sm:p-4 ${shadow}`}>
      <div className="mb-5 flex items-center justify-between font-term text-[10px] text-white/45">
        <span>api · produção</span>
        <span className="inline-flex items-center gap-1.5 text-h-okdark">
          <span className="h-live inline-block h-1.5 w-1.5 rounded-full bg-h-okdark text-h-okdark" />
          online
        </span>
      </div>
      <div className="flex items-start">
        <Node icon={CodeXml} label="Seu sistema" bg="rgba(255,255,255,0.08)" />
        <span className="mt-5 flex flex-1">
          <Track delay={200} />
        </span>
        <Node icon={Zap} label="API Kelmor" bg={accent} />
        <span className="mt-5 flex flex-1">
          <Track delay={1400} />
        </span>
        <Node icon={MessageCircle} label="WhatsApp" bg="#25d366" />
      </div>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {["sessão conectada", "envio", "recebimento"].map((t) => (
          <li key={t} className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-2.5 py-1 font-term text-[9.5px] text-white/75">
            <Check className="h-2.5 w-2.5 text-h-okdark" strokeWidth={3} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ── App desktop: janela do aplicativo ──
const DesktopVisual = ({ accent }: { accent: string }) => (
  <div className="w-full max-w-[330px]">
    <div className={`overflow-hidden rounded-xl bg-white ${shadow}`}>
      <div className="flex h-7 items-center gap-1.5 bg-[#efece5] px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-term text-[9.5px] text-h-muted">Kelmor — Atendimento</span>
      </div>
      <div className="grid h-[148px] grid-cols-[30px_96px_1fr]">
        <div className="flex flex-col items-center gap-2 bg-h-deep py-2.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-3.5 w-3.5 rounded" style={{ background: i === 1 ? accent : "rgba(255,255,255,0.18)" }} />
          ))}
        </div>
        <div className="space-y-1 border-r border-h-line p-1.5">
          {["Carla M.", "Diego R.", "Fernanda"].map((n, i) => (
            <div key={n} className={`flex items-center gap-1.5 rounded-md p-1 ${i === 0 ? "bg-h-paper" : ""}`}>
              <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: ["#1452b0", "#0f9d6b", "#e11d48"][i] }} />
              <span className="min-w-0">
                <span className="block truncate text-[9.5px] font-semibold text-h-ink">{n}</span>
                <span className="mt-0.5 block h-1 w-12 rounded bg-h-line" />
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-end gap-1.5 p-2">
          <span className="max-w-[85%] rounded-lg rounded-bl-sm bg-h-paper px-2 py-1.5 text-[9.5px] leading-snug text-h-ink">
            Bom dia! Tenho interesse no apartamento.
          </span>
          <span
            className="max-w-[85%] self-end rounded-lg rounded-br-sm px-2 py-1.5 text-[9.5px] leading-snug text-white"
            style={{ background: accent }}
          >
            Claro! Posso te mandar as fotos?
          </span>
        </div>
      </div>
    </div>
    <div className="mt-3 flex justify-center gap-2">
      {["Windows", "Linux"].map((os) => (
        <span key={os} className={`inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10.5px] font-medium text-h-ink ${shadow}`}>
          <Monitor className="h-3 w-3" style={{ color: accent }} />
          {os}
        </span>
      ))}
    </div>
  </div>
);

export const ProjectVisual = ({ project }: { project: Project }) => {
  switch (project.id) {
    case "imob":
      return <ImobVisual />;
    case "speedchat":
      return <SpeedchatVisual accent={project.accent} />;
    case "farmacias":
      return <FarmaciasVisual accent={project.accent} />;
    case "api":
      return <ApiVisual accent={project.accent} />;
    case "desktop":
      return <DesktopVisual accent={project.accent} />;
  }
};
