import { Bot, Check } from "lucide-react";

const inbox = [
  { n: "Marina Alves", m: "Quero um orçamento", t: "21:03", on: true },
  { n: "Loja Aurora", m: "Chegou, obrigada!", t: "20:41" },
  { n: "João Lima", m: "Fechado, pode enviar", t: "19:58" },
];

const stages = [
  { t: "Novo", c: ["Marina Alves"], on: true },
  { t: "Proposta", c: ["Rafael Dias"] },
  { t: "Fechado", c: ["João Lima"] },
];

const timeline = ["21:03 mensagem recebida", "robô perguntou", "etiqueta aplicada", "fila de Vendas"];

const Bubble = ({ mine, children }: { mine?: boolean; children: string }) => (
  <p className={`w-fit max-w-[88%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug ${mine ? "ml-auto rounded-br-sm bg-h-ok/15 text-h-ink" : "rounded-bl-sm bg-white text-h-ink ring-1 ring-black/[0.05]"}`}>
    {children}
  </p>
);

/** Ilustração do CRM: caixa de entrada → conversa → pipeline. No celular, só a conversa. */
const CrmMock = () => (
  <figure>
    <div
      role="img"
      aria-label="Ilustração do CRM: uma cliente escreve às 21h03, o robô faz duas perguntas, marca a etiqueta Orçamento e passa a conversa para a fila de Vendas. Ao lado, a caixa de entrada do time e o pipeline."
      className="overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-28px_rgba(11,19,36,0.45)] ring-1 ring-black/[0.06]"
    >
      <div aria-hidden className="grid sm:grid-cols-[148px_1fr_124px]">
        <div className="hidden border-r border-h-line p-2.5 sm:block">
          <p className="px-1.5 pb-2 text-[12px] font-semibold text-h-ink">Conversas</p>
          {inbox.map((c) => (
            <div key={c.n} className={`rounded-xl px-2 py-2.5 ${c.on ? "bg-h-blue/[0.08]" : ""}`}>
              <p className="flex justify-between gap-1 text-[11.5px] font-semibold text-h-ink">
                <span className="truncate">{c.n}</span>
                <span className="font-normal text-h-muted">{c.t}</span>
              </p>
              <p className="truncate text-[11px] text-h-muted">{c.m}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 bg-h-paper p-3.5">
          <Bubble>Oi! Quero um orçamento.</Bubble>
          <p className="flex items-center justify-end gap-1 text-[11px] text-h-muted">
            <Bot className="h-3.5 w-3.5" /> robô de triagem
          </p>
          <Bubble mine>Oi, Marina! É para sua casa ou para empresa?</Bubble>
          <Bubble>Empresa, 12 unidades.</Bubble>
          <Bubble mine>Anotado. Já passei para o time de Vendas.</Bubble>
          <div className="rounded-xl bg-[#fdf3e7] p-3 ring-1 ring-[#f0d3ae]">
            <p className="text-[12px] font-semibold text-h-ink">Aguardando uma pessoa</p>
            <p className="mt-0.5 text-[11.5px] text-h-soft">Fila de Vendas · etiqueta Orçamento</p>
            <span className="mt-2 inline-block rounded-full bg-h-deep px-3 py-1 text-[11.5px] font-semibold text-white">Assumir conversa</span>
          </div>
        </div>

        <div className="hidden border-l border-h-line p-2.5 sm:block">
          <p className="px-0.5 pb-2 text-[12px] font-semibold text-h-ink">Pipeline</p>
          {stages.map((s) => (
            <div key={s.t} className="mb-2 rounded-xl bg-h-paper p-1.5">
              <p className="px-1 text-[11px] text-h-muted">{s.t}</p>
              {s.c.map((n) => (
                <p key={n} className={`mt-1 truncate rounded-lg bg-white px-2 py-1.5 text-[11px] font-semibold text-h-ink ring-1 ${s.on ? "ring-h-blue/50" : "ring-black/[0.05]"}`}>
                  {n}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
      <ol aria-hidden className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-h-line px-4 py-3 text-[11.5px] text-h-soft">
        {timeline.map((t) => (
          <li key={t} className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-h-ok" strokeWidth={2.8} />
            {t}
          </li>
        ))}
      </ol>
    </div>
    <figcaption className="mt-3.5 text-center text-[12.5px] text-h-soft">Ilustração do sistema, com dados de exemplo</figcaption>
  </figure>
);

export default CrmMock;
