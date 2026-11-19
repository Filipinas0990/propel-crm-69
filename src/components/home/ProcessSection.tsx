import Reveal, { SplitText } from "./Reveal";
import { steps } from "./content";
import { useInView } from "./hooks";

const ProcessSection = () => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="processo" className="px-2 md:px-3">
      <div className="dots-light relative overflow-hidden rounded-[28px] bg-h-deep py-20 text-white md:py-28">
        <div aria-hidden className="h-drift-slow pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[420px] rounded-full bg-h-blue/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <h2 className="font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05]">
              <SplitText text="Como funciona" />
            </h2>
            <p className="mt-3 text-[16.5px] text-white/65">Da primeira conversa ao sistema rodando.</p>
          </Reveal>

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

            <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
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
                    <h3 className="text-[17px] font-semibold md:mt-6">{s.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">{s.desc}</p>
                    {i === 1 && (
                      <a
                        href="#solucoes"
                        className="mt-3 inline-block text-[13.5px] text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                      >
                        Ver o que construímos
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
