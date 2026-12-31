import { useCallback, useEffect, useRef } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import ContactLink, { MainCta } from "@/components/home/ContactLink";
import CrmWhatsAppFab from "@/components/product/CrmWhatsAppFab";
import { HomeFooter } from "@/components/home/HomeFooter";
import HomeNavbar from "@/components/home/HomeNavbar";
import SectionHeading from "@/components/home/SectionHeading";
import CrmDemo from "@/components/product/CrmDemo";
import CrmScene, { CrmHero } from "@/components/product/CrmScene";
import TiltCard from "@/components/product/TiltCard";
import { useOnScrollFrame, useReducedMotion } from "@/components/product/useScrollScene";
import {
  comparison,
  crmContacts,
  faqs,
  featureGroups,
  fits,
  meta,
  notFits,
  peopleDo,
  plans,
  robotDoes,
  symptoms,
  type Plan,
} from "@/components/product/crmWhatsapp";

const wrap = "mx-auto max-w-6xl px-4 md:px-6";

const Symptoms = () => (
  <section className="bg-white py-16 md:py-20">
    <div className={wrap}>
      <SectionHeading label="ONDE O ATENDIMENTO QUEBRA" title="O problema não é falta de cliente. É conversa perdida no caminho.">
        <p>Sua empresa reconhece estes sintomas?</p>
      </SectionHeading>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {symptoms.map((x) => (
          <li key={x.title} className="rounded-[20px] bg-h-paper p-6 md:p-7">
            <h3 className="font-editorial text-[22px] font-semibold leading-tight text-h-ink">{x.title}</h3>
            <p className="mt-2 text-[15.5px] leading-relaxed text-h-soft">{x.desc}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-xl text-[16.5px] leading-relaxed text-h-ink">
          Não é falta de esforço do time. É falta de sistema: conversa sem dono, sem histórico e sem próximo passo vira venda perdida.
        </p>
        <MainCta contact={crmContacts.dor} label="Quero organizar meu WhatsApp" />
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="funcoes" className="bg-white pt-10 md:pt-14">
    <div className={wrap}>
      <SectionHeading label="O QUE TEM DENTRO" title="Tudo que o atendimento precisa, num lugar só." />
      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
        {featureGroups.map((g) => (
          <div key={g.title}>
            <h3 className="border-b-2 border-h-ink pb-3 font-editorial text-[24px] font-semibold text-h-ink">{g.title}</h3>
            <dl className="mt-5 space-y-5">
              {g.items.map((f) => (
                <div key={f.title}>
                  <dt className="text-[16px] font-semibold text-h-ink">{f.title}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-h-soft">{f.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>

    <div className="px-2 pb-2 pt-16 md:px-3 md:pb-3 md:pt-20">
      <div className="dots-light rounded-[28px] bg-h-deep py-16 text-white md:py-20">
        <div className={`${wrap} grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-8 lg:gap-12`}>
          <div>
            <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.05]">O robô tria. Quem fecha é gente.</h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/75">
              Ele segue o roteiro que você aprovou. Decisão sensível passa por uma pessoa, e a conversa inteira fica no histórico do cliente.
            </p>
            <div className="mt-8">
              <MainCta light contact={crmContacts.robo} label="Quero o robô qualificando meus leads" />
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {[
              { t: "O robô faz sozinho", items: robotDoes, dot: "bg-h-sky" },
              { t: "Fica com o seu time", items: peopleDo, dot: "bg-white/50" },
            ].map((c) => (
              <div key={c.t} className="border-t-2 border-white/25 pt-5">
                <h3 className="text-[16px] font-semibold">{c.t}</h3>
                <ul className="mt-4 space-y-3">
                  {c.items.map((t) => (
                    <li key={t} className="flex gap-3 text-[15px] leading-snug text-white/85">
                      <span aria-hidden className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${c.dot}`} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PlanCard = ({ p }: { p: Plan }) => (
  <article
    className={`relative flex h-full flex-col rounded-[24px] bg-white p-6 md:p-5 lg:p-7 ${
      p.featured ? "border-2 border-h-blue shadow-[0_30px_60px_-32px_rgba(20,82,176,0.55)] md:py-8 lg:py-10" : "border border-h-line"
    }`}
  >
    {p.featured && <span className="absolute -top-3.5 left-6 rounded-full bg-h-blue px-3 py-1 text-[12.5px] font-semibold text-white">comece por aqui</span>}
    <h3 className="font-editorial text-[23px] font-semibold leading-tight text-h-ink">{p.title}</h3>
    <p className="mt-4 text-[22px] font-semibold leading-tight tracking-tight text-h-ink">{p.price}</p>
    <p className="mt-1.5 text-[13.5px] leading-snug text-h-blue">{p.term}</p>
    <ul className="mb-7 mt-5 space-y-2.5 border-t border-h-line pt-5">
      {p.bullets.map((b) => (
        <li key={b} className="flex gap-2.5 text-[14.5px] leading-snug text-h-soft">
          <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-h-blue" strokeWidth={2.6} />
          {b}
        </li>
      ))}
    </ul>
    <ContactLink
      contact={p.contact}
      className={`mt-auto inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-semibold text-white transition-colors ${
        p.featured ? "bg-h-blue hover:bg-h-bluehover" : "bg-h-ink hover:bg-h-deep2"
      }`}
    >
      {p.cta}
    </ContactLink>
  </article>
);

const Pricing = () => {
  const list = useRef<HTMLUListElement>(null);
  const still = useReducedMotion();
  // Os planos laterais saem de trás do piloto conforme a seção sobe na tela.
  const spread = useCallback((el: HTMLElement) => {
    const y = el.getBoundingClientRect().top / window.innerHeight;
    el.style.setProperty("--tuck", String(Math.min(1, Math.max(0, (y - 0.35) / 0.5))));
  }, []);
  useOnScrollFrame(list, spread, !still);

  return (
  <section id="preco" className="py-16 md:py-20">
    <div className={wrap}>
      <SectionHeading label="PREÇO, SEM LETRA MIÚDA" title="Comece pelo piloto. A mensalidade só faz sentido com resultado.">
        <p>Nada de assinar ferramenta no escuro e torcer. Você começa com o sistema rodando no seu número, com meta combinada antes, e decide se continua com o relatório na mão.</p>
      </SectionHeading>
      <ul ref={list} className="mt-12 grid gap-4 md:grid-cols-[1fr_1.12fr_1fr] lg:gap-6">
        {plans.map((p, i) => (
          // no celular o piloto vem primeiro
          <li key={p.title} className={p.featured ? "relative z-10 order-first md:order-none" : `md:py-5 ${i === 0 ? "md:[transform:translateX(calc(var(--tuck,0)*85%))_rotate(calc(var(--tuck,0)*-5deg))]" : "md:[transform:translateX(calc(var(--tuck,0)*-85%))_rotate(calc(var(--tuck,0)*5deg))]"}`}>
            <TiltCard>
              <PlanCard p={p} />
            </TiltCard>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] leading-relaxed text-h-soft">
        Estes são os valores de partida: o preço do seu caso vai por escrito, antes de começar, sem hora trabalhada. Ferramenta pronta te entrega um tutorial; aqui, implantação e treinamento estão inclusos no piloto, feitos por quem construiu o sistema.
      </p>
    </div>
  </section>
  );
};

const cols = [
  { key: "phone", label: "Celular e planilha" },
  { key: "tool", label: "Ferramenta pronta" },
  { key: "kelmor", label: "Kelmor" },
] as const;

const Comparison = () => (
  <section className="bg-white py-16 md:py-20">
    <div className={wrap}>
      <SectionHeading title="Celular e planilha, ferramenta pronta ou Kelmor?" />

      <table className="mt-12 hidden w-full border-separate border-spacing-0 text-left text-[15px] md:table">
        <thead>
          <tr>
            <td />
            {cols.map((c) => (
              <th key={c.key} scope="col" className={`px-5 py-4 font-semibold ${c.key === "kelmor" ? "rounded-t-2xl bg-h-blue/[0.07] text-h-blue" : "text-h-ink"}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((r, i) => (
            <tr key={r.topic}>
              <th scope="row" className="border-t border-h-line py-4 pr-5 font-semibold text-h-ink">{r.topic}</th>
              {cols.map((c) => (
                <td
                  key={c.key}
                  className={`border-t border-h-line px-5 py-4 leading-snug ${
                    c.key === "kelmor" ? `bg-h-blue/[0.07] font-medium text-h-ink ${i === comparison.length - 1 ? "rounded-b-2xl" : ""}` : "text-h-soft"
                  }`}
                >
                  {c.key === "kelmor" && <Check aria-hidden className="mr-2 inline h-4 w-4 align-[-3px] text-h-blue" strokeWidth={2.6} />}
                  {r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-10 space-y-4 md:hidden">
        {[...cols].reverse().map((c) => (
          <div key={c.key} className={`rounded-[20px] p-5 ${c.key === "kelmor" ? "bg-h-blue/[0.07]" : "bg-h-paper"}`}>
            <h3 className={`text-[17px] font-semibold ${c.key === "kelmor" ? "text-h-blue" : "text-h-ink"}`}>{c.label}</h3>
            <dl className="mt-3 space-y-2.5">
              {comparison
                .filter((r) => r[c.key] !== "—")
                .map((r) => (
                  <div key={r.topic} className="grid grid-cols-[104px_1fr] gap-3 text-[14.5px] leading-snug">
                    <dt className="text-h-soft">{r.topic}</dt>
                    <dd className="text-h-ink">{r[c.key]}</dd>
                  </div>
                ))}
            </dl>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-3xl text-[16px] leading-relaxed text-h-soft">
        Ferramenta pronta resolve para quem quer configurar sozinho pelo menor preço. A Kelmor é para quem quer o sistema
        rodando no processo da empresa, com gente responsável do outro lado: a mesma que construiu.
      </p>
    </div>
  </section>
);

const Fit = () => (
  <section className="py-16 md:py-20">
    <div className={wrap}>
      <SectionHeading label="PROVA, SEM ENFEITE" title="Produto rodando, não slide bonito.">
        <p>
          O CRM de WhatsApp da Kelmor é produto próprio, em produção e operado pela Kelmor todos os dias. Depoimento e case com
          número entram nesta página quando o cliente autorizar publicar. Até lá, a prova é simples: no piloto, você vê o sistema
          rodando no seu próprio número, com meta combinada antes e relatório no fim.
        </p>
      </SectionHeading>
      <div className="mt-8">
        <MainCta contact={crmContacts.prova} label="Ver o sistema rodando" />
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {[
          { t: "É para você se…", items: fits, icon: Check, color: "text-h-blue" },
          { t: "Não é para você se…", items: notFits, icon: X, color: "text-h-muted" },
        ].map(({ t, items, icon: Icon, color }) => (
          <div key={t} className="rounded-[22px] bg-white p-6 ring-1 ring-h-line md:p-8">
            <h3 className="font-editorial text-[22px] font-semibold text-h-ink">{t}</h3>
            <ul className="mt-5 space-y-3.5">
              {items.map((x) => (
                <li key={x} className="flex gap-3 text-[15.5px] leading-snug text-h-soft">
                  <Icon aria-hidden className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} strokeWidth={2.6} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section id="perguntas" className="bg-white py-16 md:py-20">
    <div className={`${wrap} grid gap-10 md:grid-cols-[0.6fr_1.4fr] lg:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
      <SectionHeading title="Perguntas frequentes" />
      <div className="border-t border-h-line">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group border-b border-h-line">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-h-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-h-soft transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-2xl pb-6 text-[15.5px] leading-relaxed text-h-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const Closing = () => (
  <section className="px-4 py-16 md:px-6 md:py-24">
    <div className="mx-auto max-w-6xl rounded-[28px] bg-h-deep px-6 py-14 text-center text-white md:py-20">
      <h2 className="mx-auto max-w-3xl font-editorial text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.08]">
        Quantos clientes estão esperando resposta no seu WhatsApp agora?
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-white/75">
        Conte em poucas linhas como é o atendimento hoje. A gente responde pelo WhatsApp com o próximo passo: ver o CRM rodando com o seu processo e, se fizer sentido, começar pelo piloto com meta combinada.
      </p>
      <div className="mt-9">
        <MainCta light contact={crmContacts.final} label="Chamar no WhatsApp" />
      </div>
      <p className="mt-4 text-[14px] text-white/65">Resposta em horário comercial, falando com quem constrói o sistema.</p>
    </div>
  </section>
);

/** Página de vendas do CRM de WhatsApp (/crm-whatsapp). A copy fica em components/product/crmWhatsapp.ts. */
const CrmWhatsappPage = () => {
  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, []);

  // Link com #secao: a seção só existe depois que o React monta.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div className="home min-h-screen">
      <HomeNavbar page="Produtos" />
      <main>
        <CrmHero />
        <Symptoms />
        <CrmScene />
        <CrmDemo />
        <Features />
        <Pricing />
        <Comparison />
        <Fit />
        <Faq />
        <Closing />
      </main>
      <HomeFooter />
      <CrmWhatsAppFab contact={crmContacts.final} />
    </div>
  );
};

export default CrmWhatsappPage;
