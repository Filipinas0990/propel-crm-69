import { Check, MessageCircle, TriangleAlert } from "lucide-react";

/*
 * Ilustrações das páginas de produto: mini-telas desenhadas em HTML/CSS (sem prints), uma por produto.
 * Nomes e valores são de exemplo — a página mostra "Tela ilustrativa" para deixar isso claro.
 */

const shadow = "shadow-[0_22px_48px_-22px_rgba(11,19,36,0.45)] ring-1 ring-black/[0.06]";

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

const visuals = {
  crm: CrmVisual,
  financas: FinancasVisual,
  empresas: EmpresasVisual,
  conciliador: ConciliadorVisual,
};

export type ProductVisualId = keyof typeof visuals;

/** Tela ilustrativa de um produto, usada na página dele. */
export const ProductVisual = ({ id }: { id: ProductVisualId }) => {
  const Visual = visuals[id];
  return <Visual />;
};
