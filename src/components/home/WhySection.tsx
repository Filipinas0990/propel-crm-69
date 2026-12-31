import { ArrowRight, Check, X } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { arrivalMoments, fitChecks, notForYou, reasons } from "./content";
import { trackSpotlight } from "./hooks";

export const WhySection = () => (
  <section id="empresa" className="py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading label="POR QUE A KELMOR" title="Três motivos para confiar o seu processo a quem opera tecnologia todos os dias." />

      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-h-line bg-h-line md:grid-cols-3">
        {reasons.map((r, i) => (
          <Reveal as="li" key={r.title} delay={i * 120} className="group/r bg-h-paper transition-colors duration-500 hover:bg-white">
            <div onMouseMove={trackSpotlight} className="h-spot h-full p-7 md:p-8">
              <span className="relative block font-editorial text-[44px] font-semibold leading-none text-h-blue/25 transition-all duration-500 group-hover/r:-translate-y-1 group-hover/r:text-h-blue">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden
                className="relative mt-5 block h-px w-10 origin-left bg-h-blue/40 transition-transform duration-500 group-hover/r:scale-x-[3]"
              />
              <h3 className="relative mt-5 font-editorial text-[22px] font-semibold leading-tight text-h-ink">{r.title}</h3>
              <p className="relative mt-3 text-[15px] leading-relaxed text-h-soft">{r.desc}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      {/* Depoimento ou case só entra com texto real e autorização expressa do cliente. */}
      <p className="mt-6 text-center text-[15px] leading-relaxed text-h-soft">
        Nome e resultado de cliente, a gente só publica com autorização. Nada de número inventado.
      </p>

      {/* Fundador. A foto entra na coluna da esquerda, acima do nome, quando houver o arquivo. */}
      <Reveal className="mt-6 grid gap-8 rounded-[24px] bg-white p-7 ring-1 ring-h-line md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:p-12">
        <div className="flex flex-col justify-between gap-8">
          <p className="font-editorial text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.08] text-h-ink">
            Eu sou o Filipe Oliveira, fundador da Kelmor.
          </p>
          <p className="hidden border-l-2 border-h-blue pl-4 text-[16.5px] font-semibold leading-snug text-h-ink md:block">
            É comigo que você fala, do diagnóstico à entrega.
          </p>
        </div>
        <div className="space-y-4 text-[16.5px] leading-relaxed text-h-soft">
          <p>
            Eu construo software e automação para empresas pararem de perder tempo — e cliente — com trabalho repetitivo. Os
            produtos da Kelmor são meus: eu criei, eu opero e eu mantenho. Quando a sua empresa contrata a Kelmor, é comigo
            que você fala do diagnóstico à entrega — sem telefone sem fio e sem ser jogado de setor em setor.
          </p>
          <p>
            A Kelmor atende de Goiás para todo o Brasil, pelo WhatsApp e por chamada. Se fizer sentido para a sua empresa, o
            primeiro passo é uma conversa de 30 minutos — e o documento do diagnóstico fica seu, feche comigo ou não.
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

export const ForWhoSection = () => (
  <section className="bg-white py-20 md:py-28">
    <div className="mx-auto max-w-5xl px-4 md:px-6">
      <SectionHeading title="Para quem quer parar de fazer no braço" />
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <Reveal>
          <h3 className="text-[15px] font-semibold text-h-ink">Faz sentido para você se…</h3>
          <ul className="h-stagger mt-5 space-y-4">
            {fitChecks.map(({ text, step, offer }, i) => (
              <li key={text} style={{ "--i": i } as React.CSSProperties} className="flex gap-3 text-[15px] leading-relaxed text-h-soft">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-h-blue/10 text-h-blue">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span>
                  {text}{" "}
                  <a href={`#oferta-${offer}`} className="block font-semibold text-h-blue hover:underline">
                    <ArrowRight aria-hidden className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
                    {step}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <h3 className="text-[15px] font-semibold text-h-ink">Você pode chegar em qualquer momento</h3>
          <ul className="h-stagger mt-5 space-y-4">
            {arrivalMoments.map((t, i) => (
              <li key={t} style={{ "--i": i + 1 } as React.CSSProperties} className="flex gap-3 text-[15px] leading-relaxed text-h-soft">
                <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-h-blue" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl bg-h-paper px-4 py-3 text-[14px] text-h-soft">
            A gente entende o contexto e propõe o próximo passo com você.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-12 rounded-[24px] bg-h-paper p-6 md:p-8">
        <h3 className="text-[15px] font-semibold text-h-ink">Não é para você se…</h3>
        <ul className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
          {notForYou.map((t) => (
            <li key={t} className="flex gap-3 text-[14.5px] leading-relaxed text-h-soft">
              <X aria-hidden className="mt-1 h-4 w-4 shrink-0 text-h-muted" strokeWidth={2.6} />
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);
