import { MainCta } from "./ContactLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { steps } from "./content";
import { useInView } from "./hooks";

const ProcessSection = () => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="como-funciona" className="bg-white px-2 md:px-3">
      <div className="dots-light relative overflow-hidden rounded-[28px] bg-h-deep py-20 text-white md:py-28">
        <div aria-hidden className="h-drift-slow h-glow pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[420px] text-h-blue/25" />
        <div className="relative mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading dark label="COMO FUNCIONA" title="Você conta como funciona. A gente faz o resto." />

          <div ref={ref} className={`relative mt-14 ${inView ? "is-in" : ""}`}>
            {/* Linha que liga os passos e se desenha ao aparecer: vertical no mobile, horizontal a partir de md */}
            <div aria-hidden className="absolute bottom-8 left-[15px] top-4 w-px md:hidden">
              <span className="h-grow-y absolute inset-0 bg-h-okdark/40" />
              {inView && (
                <span className="h-scan-y absolute -left-[3px] h-10 w-[7px] -translate-y-1/2 rounded-full bg-gradient-to-b from-transparent via-h-okdark to-transparent blur-[1px]" />
              )}
            </div>
            <div aria-hidden className="absolute left-4 right-4 top-[15px] hidden h-px md:block">
              <span className="h-grow-x absolute inset-0 bg-h-okdark/40" />
              {inView && (
                <span className="h-scan-x absolute -top-[3px] h-[7px] w-16 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-h-okdark to-transparent blur-[1px]" />
              )}
            </div>

            <ol className="relative grid gap-10 md:grid-cols-3 md:gap-10">
              {steps.map((s, i) => (
                <li key={s.title} className="relative pl-12 md:pl-0">
                  <span
                    className={`absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-h-okdark/50 bg-h-deep font-term text-[12px] text-h-okdark md:relative ${
                      inView ? "h-pop" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${300 + i * 320}ms` }}
                  >
                    {i + 1}
                  </span>
                  <div className={inView ? "h-rise" : "opacity-0"} style={{ animationDelay: `${420 + i * 320}ms` }}>
                    <h3 className="text-[18px] font-semibold leading-snug md:mt-6">{s.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">{s.desc}</p>
                    <p className="mt-4 rounded-xl bg-white/[0.06] px-4 py-3 text-[14px] leading-relaxed text-white/80">
                      <strong className="font-semibold text-h-okdark">Você recebe:</strong> {s.get}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 text-center">
            <MainCta light />
          </div>

          {/* Treinamento e autonomia */}
          <Reveal className="mt-16 grid gap-6 border-t border-white/10 pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <h3 className="font-editorial text-[clamp(1.7rem,3vw,2.2rem)] font-semibold leading-tight">Entregamos com o seu time sabendo usar.</h3>
            <div className="space-y-4 text-[16px] leading-relaxed text-white/70">
              <p>
                Toda entrega da Kelmor inclui treinamento com quem vai usar, manual simples em linguagem do dia a dia e 30
                dias de ajustes inclusos para corrigir o que só aparece no uso real. Contas, dados e acessos ficam no nome
                da sua empresa.
              </p>
              <p className="text-white">A gente continua junto no Acompanha porque você quer — não porque ficou refém.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
