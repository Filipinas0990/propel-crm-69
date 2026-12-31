import { ArrowRight, Check } from "lucide-react";
import ContactLink from "./ContactLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { contacts } from "./contact";
import { offers, type Offer } from "./content";

const OfferCta = ({ o, className }: { o: Offer; className: string }) => (
  <ContactLink
    contact={contacts[o.id]}
    className={`group/cta inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold transition-colors ${className}`}
  >
    {o.cta}
    <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
  </ContactLink>
);

const Bullets = ({ items, dark }: { items: string[]; dark?: boolean }) => (
  <ul className="space-y-2.5">
    {items.map((b) => (
      <li key={b} className={`flex gap-2.5 text-[14px] leading-snug ${dark ? "text-white/80" : "text-h-soft"}`}>
        <Check aria-hidden className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-h-okdark" : "text-h-ok"}`} strokeWidth={2.6} />
        {b}
      </li>
    ))}
  </ul>
);

/** Degrau 0: gratuito, ocupa a largura toda. */
const FreeCard = ({ o }: { o: Offer }) => (
  <article id={`oferta-${o.id}`} className="grid scroll-mt-24 gap-6 rounded-[24px] border border-h-blue/25 bg-h-blue/[0.05] p-6 md:p-8 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center lg:gap-10">
    <div>
      <h3 className="font-editorial text-[26px] font-semibold leading-tight text-h-ink">{o.title}</h3>
      <p className="mt-1.5 text-[14px] text-h-soft">
        <strong className="font-semibold text-h-blue">{o.price}</strong> · {o.term}
      </p>
      <p className="mt-3 text-[15.5px] leading-relaxed text-h-ink/85">{o.pitch}</p>
    </div>
    <Bullets items={o.bullets} />
    <OfferCta o={o} className="bg-h-blue text-white hover:bg-h-bluehover" />
  </article>
);

const OfferCard = ({ o }: { o: Offer }) => {
  const dark = o.featured;
  return (
    <article
      id={`oferta-${o.id}`}
      className={`relative flex h-full scroll-mt-24 flex-col rounded-[24px] p-6 md:p-7 ${
        dark ? "bg-h-deep text-white shadow-[0_30px_60px_-30px_rgba(11,26,51,0.7)]" : "border border-h-line bg-white"
      }`}
    >
      {dark && (
        <span className="absolute -top-3 left-6 rounded-full bg-h-okdark px-3 py-1 text-[12px] font-semibold text-h-deep">comece por aqui</span>
      )}
      <h3 className={`font-editorial text-[24px] font-semibold leading-tight ${dark ? "text-white" : "text-h-ink"}`}>{o.title}</h3>
      {/* altura mínima: alinha os preços dos cards da mesma linha */}
      <p className={`mt-1 text-[13.5px] lg:min-h-[20px] ${dark ? "text-white/60" : "text-h-muted"}`}>{o.sub}</p>
      <p className={`mt-4 text-[22px] font-semibold leading-tight tracking-tight ${dark ? "text-white" : "text-h-ink"}`}>{o.price}</p>
      <p className={`mt-1 text-[13px] leading-snug ${dark ? "text-h-okdark" : "text-h-blue"}`}>{o.term}</p>
      <p className={`mt-4 text-[15px] leading-relaxed ${dark ? "text-white/85" : "text-h-ink/85"}`}>{o.pitch}</p>
      <div className={`mb-7 mt-5 border-t pt-5 ${dark ? "border-white/10" : "border-h-line"}`}>
        <Bullets items={o.bullets} dark={dark} />
      </div>
      <OfferCta o={o} className={`mt-auto w-full ${dark ? "bg-white text-h-ink hover:bg-h-paper" : "bg-h-ink text-white hover:bg-h-deep2"}`} />
    </article>
  );
};

const OffersSection = () => {
  const [free, ...paid] = offers;
  return (
    <section id="ofertas" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading label="OFERTAS E PREÇOS" title="Comece pequeno. Prove resultado. Depois a gente automatiza o resto.">
          <p>
            Nada de projeto grande de cara. Você entra por um degrau com nome, prazo e preço fechados — e só sobe se o
            número fizer sentido. Os valores abaixo são “a partir de”: o número final vai escrito na proposta, com escopo e
            prazo, antes de começar.
          </p>
        </SectionHeading>

        <Reveal className="mt-12">
          <FreeCard o={free} />
        </Reveal>
        <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
          {paid.map((o, i) => (
            <Reveal as="li" key={o.id} delay={(i % 3) * 100}>
              <OfferCard o={o} />
            </Reveal>
          ))}
        </ul>

        <p className="mx-auto mt-12 max-w-2xl text-center text-[16px] leading-relaxed text-h-soft">
          Não sabe por qual degrau começar? É para isso que serve o diagnóstico gratuito: ele mostra o primeiro passo e o
          preço dele, sem compromisso.
        </p>
      </div>
    </section>
  );
};

export default OffersSection;
