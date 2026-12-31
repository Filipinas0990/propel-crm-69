import { ArrowRight } from "lucide-react";
import ContactLink, { MainCta } from "./ContactLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { agentContact } from "./contact";
import { agents } from "./content";

const Fact = ({ label, children }: { label: string; children: string }) => (
  <div>
    <dt className="font-term text-[11px] text-h-muted">{label}</dt>
    <dd className="mt-1 text-[14px] leading-snug text-h-ink/85">{children}</dd>
  </div>
);

const AgentsSection = () => (
  <section id="agentes" className="bg-white py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading label="AGENTES DE IA POR FUNÇÃO" title="A Kelmor não vende “um robô”. A gente coloca o agente certo na função certa.">
        <p>
          Cada agente é sob medida, treinado no seu negócio e ligado aos sistemas que você já usa. Decisão sensível sempre
          passa por uma pessoa — e tudo fica registrado no histórico. Você começa por um, no Piloto, e ele fica em operação
          no Kelmor Acompanha.
        </p>
      </SectionHeading>

      <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {agents.map(({ name, icon: Icon, desc, connected, approval, result }, i) => (
          <Reveal as="li" key={name} delay={(i % 3) * 100}>
            <article className="flex h-full flex-col rounded-[24px] bg-h-paper p-6 md:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-h-blue/[0.09] text-h-blue">
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 font-editorial text-[22px] font-semibold leading-tight text-h-ink">{name}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-h-soft">{desc}</p>
              <dl className="mt-5 space-y-3.5 border-t border-h-line pt-5">
                <Fact label="Ligado em">{connected}</Fact>
                <Fact label="Pede aprovação para">{approval}</Fact>
              </dl>
              <p className="mb-6 mt-5 rounded-xl bg-h-blue/[0.06] px-3.5 py-3 text-[14px] leading-snug text-h-ink">
                <strong className="font-semibold text-h-blue">Resultado:</strong> {result}
              </p>
              <ContactLink
                contact={agentContact(name)}
                className="group mt-auto inline-flex items-center gap-1.5 self-start text-[14px] font-semibold text-h-blue"
              >
                Começar por este agente
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ContactLink>
            </article>
          </Reveal>
        ))}
      </ul>

      <div className="mt-12 text-center">
        <p className="mb-6 text-[16.5px] text-h-soft">Um de cada vez, começando pelo que paga a conta primeiro — é o que o diagnóstico mostra.</p>
        <MainCta />
      </div>
    </div>
  </section>
);

export default AgentsSection;
