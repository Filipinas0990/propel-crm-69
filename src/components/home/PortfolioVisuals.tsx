import { Check, CodeXml, Flame, Megaphone, MessageCircle, TriangleAlert, Trophy, Zap } from "lucide-react";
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

// ── Kelmor CRM: funil de vendas do WhatsApp ──
const CrmVisual = () => {
  const cols = [
    { t: "Conversa", cards: [{ n: "Patrícia", s: "Pediu preço" }, { n: "Loja Aurora", s: "3 unidades" }] },
    { t: "Proposta", cards: [{ n: "João Lima", s: "R$ 1.250" }] },
    { t: "Vendido", won: true, cards: [{ n: "Carla M.", s: "R$ 890" }, { n: "Diego R.", s: "R$ 2.400" }] },
  ];
  return (
    <div className="relative w-full max-w-[470px] pb-[72px]">
      <div className={`rounded-2xl bg-white p-3 ${shadow}`}>
        <div className="mb-3 flex items-center justify-between px-1 text-[12px]">
          <span className="font-semibold text-h-ink">Vendas no WhatsApp</span>
          <span className="text-h-muted">hoje</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {cols.map((col) => (
            <div key={col.t} className={`min-w-0 rounded-xl p-1.5 sm:p-2 ${col.won ? "bg-h-ok/10" : "bg-h-paper"}`}>
              <p className={`mb-2 truncate px-0.5 text-[11px] font-medium ${col.won ? "text-h-ok" : "text-h-muted"}`}>{col.t}</p>
              <div className="space-y-1.5">
                {col.cards.map((c) => (
                  <div key={c.n} className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-black/[0.04]">
                    <p className="truncate text-[11.5px] font-semibold text-h-ink">{c.n}</p>
                    <p className="truncate text-[11px] text-h-muted">{c.s}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={`absolute bottom-0 right-2 w-[220px] rounded-xl bg-white p-3 ${shadow}`}>
        <p className="flex items-center gap-2 text-[11.5px] font-semibold text-h-ink">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#25d366] text-white">
            <MessageCircle className="h-3 w-3" />
          </span>
          Carla M.
        </p>
        <p className="mt-1.5 text-[12px] text-h-soft">“Fechado! Pode mandar o Pix.”</p>
        <p className="mt-1.5 text-[11px] font-medium text-h-ok">✓ Venda registrada</p>
      </div>
    </div>
  );
};

// ── Kelmor Finanças: dinheiro, tarefas e agenda na mesma tela ──
const FinancasVisual = () => (
  <div className={`w-full max-w-[350px] rounded-2xl bg-white p-3.5 ${shadow}`}>
    <div className="flex items-end justify-between">
      <span>
        <span className="block text-[11px] text-h-muted">Saldo do mês</span>
        <span className="text-[22px] font-semibold leading-tight tracking-tight text-h-ink">R$ 2.340</span>
      </span>
      <span className="rounded-full bg-h-warnsoft px-2.5 py-1 text-[11px] font-medium text-[#9a4a14]">Aluguel vence sexta</span>
    </div>
    <ul className="mt-3 space-y-2">
      {[
        { n: "Mercado", v: 72, c: "#1452b0" },
        { n: "Transporte", v: 45, c: "#1f9d63" },
        { n: "Lazer", v: 88, c: "#d9772b" },
      ].map((g) => (
        <li key={g.n} className="grid grid-cols-[74px_1fr_32px] items-center gap-2 text-[11.5px] text-h-ink">
          {g.n}
          <span className="h-2 overflow-hidden rounded-full bg-h-paper">
            <span className="block h-full rounded-full" style={{ width: `${g.v}%`, background: g.c }} />
          </span>
          <span className="text-right text-h-muted">{g.v}%</span>
        </li>
      ))}
    </ul>
    <div className="mt-3 grid grid-cols-2 gap-2 text-[11.5px]">
      <div className="rounded-xl bg-h-paper p-2.5">
        <p className="mb-1 font-semibold text-h-ink">Tarefas</p>
        <p className="flex items-center gap-1 text-h-muted line-through">
          <Check className="h-3 w-3 text-h-ok" strokeWidth={3} /> Enviar proposta
        </p>
        <p className="mt-0.5 text-h-soft">Renovar CNH</p>
      </div>
      <div className="rounded-xl bg-h-paper p-2.5">
        <p className="mb-1 font-semibold text-h-ink">Agenda</p>
        <p className="text-h-soft">14h · Dentista</p>
        <p className="mt-0.5 text-h-soft">18h · Treino</p>
      </div>
    </div>
  </div>
);

// ── Kelmor Finanças para Empresas: resultado por loja ──
const EmpresasVisual = () => (
  <div className={`w-full max-w-[350px] rounded-2xl bg-white p-3.5 ${shadow}`}>
    <div className="flex items-center justify-between text-[12px]">
      <span className="font-semibold text-h-ink">Resultado por loja</span>
      <span className="text-h-muted">este mês</span>
    </div>
    <ul className="mt-3 space-y-1.5">
      {[
        { n: "Centro", v: "+ R$ 12.400", ok: true },
        { n: "Norte", v: "+ R$ 4.150", ok: true },
        { n: "Shopping", v: "− R$ 6.800", ok: false },
      ].map((l) => (
        <li key={l.n} className={`flex items-center justify-between rounded-lg px-3 py-2 text-[12.5px] ${l.ok ? "bg-h-paper" : "bg-[#fdecef]"}`}>
          <span className="font-medium text-h-ink">Loja {l.n}</span>
          <span className={`font-semibold tabular-nums ${l.ok ? "text-h-ok" : "text-[#c01540]"}`}>{l.v}</span>
        </li>
      ))}
    </ul>
    <p className="mt-2 px-1 text-[11.5px] text-[#c01540]">Shopping: o aluguel é o que mais pesa</p>
    <div className="mt-3 flex items-center justify-between border-t border-h-line px-1 pt-3 text-[12.5px]">
      <span className="text-h-soft">Lucro da empresa</span>
      <span className="text-[17px] font-semibold tabular-nums text-h-ink">R$ 9.750</span>
    </div>
  </div>
);

// ── Kelmor Conciliador: sistema × banco ──
const ConciliadorVisual = () => (
  <div className={`w-full max-w-[350px] rounded-2xl bg-white p-3.5 ${shadow}`}>
    <div className="grid grid-cols-[minmax(0,1fr)_64px_64px] sm:grid-cols-[minmax(0,1fr)_84px_84px] gap-2 px-2 text-[11px] text-h-muted">
      <span>Venda</span>
      <span className="text-right">Sistema (R$)</span>
      <span className="text-right">Banco (R$)</span>
    </div>
    <ul className="mt-2 space-y-1.5">
      {[
        { n: "Pix 1041", a: "320,00", b: "320,00", ok: true },
        { n: "Cartão 1042", a: "480,00", b: "450,00", ok: false },
        { n: "Pix 1043", a: "95,00", b: "95,00", ok: true },
        { n: "Boleto 1044", a: "610,00", b: "não caiu", ok: false },
      ].map((l) => (
        <li
          key={l.n}
          className={`grid grid-cols-[minmax(0,1fr)_64px_64px] sm:grid-cols-[minmax(0,1fr)_84px_84px] items-center gap-2 rounded-lg px-2 py-2 text-[12px] tabular-nums ${
            l.ok ? "text-h-muted" : "bg-h-warnsoft font-semibold text-[#9a4a14]"
          }`}
        >
          <span className="flex items-center gap-1.5 truncate">
            {l.ok ? <Check className="h-3 w-3 shrink-0 text-h-ok" strokeWidth={3} /> : <TriangleAlert className="h-3 w-3 shrink-0" />}
            {l.n}
          </span>
          <span className="text-right">{l.a}</span>
          <span className="text-right">{l.b}</span>
        </li>
      ))}
    </ul>
    <p className="mt-3 rounded-lg bg-h-deep px-3 py-2.5 text-center text-[12.5px] font-semibold text-white">2 diferenças para resolver</p>
  </div>
);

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

const visuals: Record<Project["id"], () => JSX.Element> = {
  crm: CrmVisual,
  financas: FinancasVisual,
  empresas: EmpresasVisual,
  conciliador: ConciliadorVisual,
  imob: ImobVisual,
  farmacias: () => <FarmaciasVisual accent="#0f9d6b" />,
  api: () => <ApiVisual accent="#6d4ee0" />,
};

/** Tela ilustrativa de um projeto (home) ou produto (página própria). */
export const ProductVisual = ({ id }: { id: Project["id"] }) => {
  const Visual = visuals[id];
  return <Visual />;
};
