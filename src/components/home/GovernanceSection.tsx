import { Bot, Check } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { guarantees } from "./content";

const actionCls = "rounded-full px-4 py-2 text-[13px] font-semibold";

const GovernanceSection = () => (
  <section id="controle" className="bg-white px-2 md:px-3">
    <div className="dots-light relative overflow-hidden rounded-[28px] bg-h-deep py-20 text-white md:py-28">
      <div aria-hidden className="h-drift h-glow pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] text-h-blue/30" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <SectionHeading dark label="CONTROLE E SEGURANÇA" title="Você aprova. O agente registra.">
            <p>
              Agente bom não é o que faz tudo sozinho — é o que sabe onde parar. Na Kelmor, cada agente nasce com regra,
              limite e uma pessoa de referência na sua empresa.
            </p>
          </SectionHeading>
          <Reveal delay={100}>
            <ul className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {guarantees.map((g) => (
                <li key={g.title} className="flex gap-3">
                  <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-h-okdark" strokeWidth={2.4} />
                  <p className="text-[14.5px] leading-relaxed text-white/70">
                    <strong className="font-semibold text-white">{g.title}:</strong> {g.desc}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={150}>
          {/* ilustração do pedido de aprovação: os botões são só desenho */}
          <div aria-hidden className="rounded-[22px] bg-white p-5 text-h-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-6">
            <p className="flex items-center gap-2.5 text-[14px] font-semibold">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-h-blue/10 text-h-blue">
                <Bot className="h-[18px] w-[18px]" />
              </span>
              Agente de Vendas <span className="font-normal text-h-muted">· agora</span>
            </p>
            <p className="mt-4 rounded-2xl rounded-tl-sm bg-h-paper px-4 py-3 text-[15px] leading-relaxed">
              Cliente pediu 8% de desconto no pedido #2041, fora da tabela. Posso aprovar?
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className={`${actionCls} bg-h-ok text-white`}>Aprovar</span>
              <span className={`${actionCls} bg-h-ink/[0.06]`}>Recusar</span>
              <span className={`${actionCls} bg-h-ink/[0.06]`}>Assumir a conversa</span>
            </div>
          </div>
          <p className="mt-3 text-center font-term text-[11px] text-white/50">exemplo ilustrativo</p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default GovernanceSection;
