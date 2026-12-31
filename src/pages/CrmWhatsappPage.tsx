import { useEffect } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, X } from "lucide-react";
import ContactLink, { MainCta, WhatsAppFab } from "@/components/home/ContactLink";
import { HomeFooter } from "@/components/home/HomeFooter";
import HomeNavbar from "@/components/home/HomeNavbar";
import Reveal from "@/components/home/Reveal";
import SectionHeading from "@/components/home/SectionHeading";
import CrmMock from "@/components/product/CrmMock";
import {
  comparison,
  crmContacts,
  faqs,
  features,
  fits,
  meta,
  notFits,
  peopleDo,
  plans,
  robotDoes,
  seals,
  steps,
  symptoms,
  type Plan,
} from "@/components/product/crmWhatsapp";

const wrap = "mx-auto max-w-6xl px-4 md:px-6";

const Hero = () => (
  <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
    <div aria-hidden className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_30%,transparent_75%)]" />
    <div className={`relative ${wrap}`}>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.08fr]">
        <div className="h-rise">
          <p className="text-[14px] font-semibold text-h-blue">Para PMEs que vendem e atendem pelo WhatsApp</p>
          <h1 className="mt-4 font-editorial text-[clamp(2.3rem,4.3vw,3.4rem)] font-semibold leading-[1.05] text-h-ink">
            O WhatsApp da empresa não pode morar no celular de <span className="text-h-blue">uma pessoa só.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-h-soft">
            Seu time inteiro atende no mesmo número, com o histórico de cada cliente à mão e cada conversa no pipeline. Fora
            do horário, o robô recebe e tria. Quem fecha é gente.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
            <MainCta contact={crmContacts.hero} label="Quero ver o CRM funcionando" />
            <a href="#preco" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-h-ink underline decoration-h-ink/25 underline-offset-[6px] hover:decoration-h-ink">
              Ver preço e piloto
              <ArrowDown aria-hidden className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-[13.5px] text-h-soft">Conversa de 30–45 min, sem custo, com o sistema rodando no seu processo.</p>
        </div>
        <div className="h-rise" style={{ animationDelay: "150ms" }}>
          <CrmMock />
        </div>
      </div>
      <ul className="mt-12 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
        {seals.map((s) => (
          <li key={s} className="flex gap-2.5 text-[14px] leading-snug text-h-ink">
            <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-h-ok" strokeWidth={2.6} />
            {s}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Symptoms = () => (
  <section className="bg-white py-16 md:py-24">
    <div className={`${wrap} grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
      <div>
        <SectionHeading title="O problema não é falta de cliente. É conversa perdida no caminho.">
          <p>Não é falta de esforço do time. Conversa sem dono, sem histórico e sem próximo passo vira venda perdida.</p>
        </SectionHeading>
        <div className="mt-8">
          <MainCta contact={crmContacts.dor} label="Quero organizar meu WhatsApp" />
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {symptoms.map(({ icon: Icon, title, desc }, i) => (
          <Reveal as="li" key={title} delay={(i % 2) * 80}>
            <div className="h-full rounded-[22px] bg-h-paper p-6">
              <Icon aria-hidden className="h-6 w-6 text-h-blue" strokeWidth={1.8} />
              <h3 className="mt-4 font-editorial text-[20px] font-semibold leading-tight text-h-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-h-soft">{desc}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="como-funciona" className="py-16 md:py-24">
    <div className={wrap}>
      <SectionHeading title="Do número bagunçado ao atendimento organizado, em quatro passos." />
      <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-h-blue text-[15px] font-semibold text-white">{i + 1}</span>
            <h3 className="mt-4 text-[17.5px] font-semibold leading-snug text-h-ink">{s.title}</h3>
            <p className="mb-5 mt-2 text-[15px] leading-relaxed text-h-soft">{s.desc}</p>
            <p className="mt-auto rounded-xl bg-white px-4 py-3 text-[14px] leading-snug text-h-soft ring-1 ring-h-line">
              <strong className="font-semibold text-h-ok">Você recebe:</strong> {s.get}
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Features = () => (
  <section id="funcoes" className="bg-white pt-16 md:pt-24">
    <div className={wrap}>
      <SectionHeading title="Tudo que o atendimento precisa, num lugar só." />
      <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, desc }) => (
          <li key={title}>
            <Icon aria-hidden className="h-6 w-6 text-h-blue" strokeWidth={1.8} />
            <h3 className="mt-3 text-[16.5px] font-semibold text-h-ink">{title}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-h-soft">{desc}</p>
          </li>
        ))}
      </ul>
    </div>

    <div className="px-2 pb-2 pt-16 md:px-3 md:pb-3 md:pt-20">
      <div className="dots-light rounded-[28px] bg-h-deep py-16 text-white md:py-20">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center`}>
          <div>
            <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.05]">O robô tria. Quem fecha é gente.</h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/75">
              Ele segue o roteiro que você aprovou e não inventa resposta. Decisão sensível sempre passa por uma pessoa.
            </p>
            <div className="mt-8">
              <MainCta light contact={crmContacts.robo} label="Quero o robô triando meus leads" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "O robô faz sozinho", items: robotDoes, dot: "bg-h-okdark" },
              { t: "Fica com o seu time", items: peopleDo, dot: "bg-[#f3a868]" },
            ].map((c) => (
              <div key={c.t} className="rounded-[20px] bg-white/[0.07] p-6">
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
    className={`relative flex h-full flex-col rounded-[24px] bg-white p-6 md:p-7 ${
      p.featured ? "border-2 border-h-blue shadow-[0_30px_60px_-32px_rgba(20,82,176,0.55)] lg:py-10" : "border border-h-line"
    }`}
  >
    {p.featured && <span className="absolute -top-3.5 left-6 rounded-full bg-h-blue px-3 py-1 text-[12.5px] font-semibold text-white">comece por aqui</span>}
    <h3 className="font-editorial text-[23px] font-semibold leading-tight text-h-ink">{p.title}</h3>
    <p className="mt-4 text-[22px] font-semibold leading-tight tracking-tight text-h-ink">{p.price}</p>
    <p className="mt-1.5 text-[13.5px] leading-snug text-h-blue">{p.term}</p>
    <ul className="mb-7 mt-5 space-y-2.5 border-t border-h-line pt-5">
      {p.bullets.map((b) => (
        <li key={b} className="flex gap-2.5 text-[14.5px] leading-snug text-h-soft">
          <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-h-ok" strokeWidth={2.6} />
          {b}
        </li>
      ))}
    </ul>
    <ContactLink
      contact={p.contact}
      className={`group/cta mt-auto inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-semibold text-white transition-colors ${
        p.featured ? "bg-h-blue hover:bg-h-bluehover" : "bg-h-ink hover:bg-h-deep2"
      }`}
    >
      {p.cta}
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
    </ContactLink>
  </article>
);

const Pricing = () => (
  <section id="preco" className="py-16 md:py-24">
    <div className={wrap}>
      <SectionHeading title="Comece pelo piloto. A mensalidade só faz sentido com resultado.">
        <p>O sistema roda no seu número, com meta combinada antes. Você só continua se o atendimento melhorar de verdade.</p>
      </SectionHeading>
      <ul className="mt-12 grid items-center gap-6 lg:grid-cols-[1fr_1.12fr_1fr]">
        {plans.map((p) => (
          // no celular o piloto vem primeiro
          <li key={p.title} className={p.featured ? "order-first lg:order-none" : ""}>
            <PlanCard p={p} />
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] leading-relaxed text-h-soft">
        Preço fechado antes de começar, sem hora trabalhada e sem surpresa. Implantação e treinamento estão inclusos no piloto.
      </p>
    </div>
  </section>
);

const cols = [
  { key: "phone", label: "Celular e planilha" },
  { key: "tool", label: "Ferramenta pronta" },
  { key: "kelmor", label: "Kelmor" },
] as const;

const Comparison = () => (
  <section className="bg-white py-16 md:py-24">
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
                  {c.key === "kelmor" && <Check aria-hidden className="mr-2 inline h-4 w-4 align-[-3px] text-h-ok" strokeWidth={2.6} />}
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
        rodando no processo da empresa, com gente responsável do outro lado.
      </p>
    </div>
  </section>
);

const Fit = () => (
  <section className="py-16 md:py-24">
    <div className={wrap}>
      <SectionHeading title="Produto rodando, não slide bonito.">
        <p>
          O CRM é produto próprio, operado pela Kelmor todos os dias. No piloto você vê o sistema no seu próprio número, com
          relatório no fim.
        </p>
      </SectionHeading>
      <div className="mt-8">
        <MainCta contact={crmContacts.prova} label="Ver o sistema rodando" />
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {[
          { t: "É para você se…", items: fits, icon: Check, color: "text-h-ok" },
          { t: "Não é para você se…", items: notFits, icon: X, color: "text-h-warn" },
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
  <section id="perguntas" className="bg-white py-16 md:py-24">
    <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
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
        Conte em poucas linhas como é o atendimento hoje. A gente responde com o próximo passo.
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
        <Hero />
        <Symptoms />
        <HowItWorks />
        <Features />
        <Pricing />
        <Comparison />
        <Fit />
        <Faq />
        <Closing />
      </main>
      <HomeFooter />
      <WhatsAppFab contact={crmContacts.final} />
    </div>
  );
};

export default CrmWhatsappPage;
