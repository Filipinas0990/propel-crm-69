import { Check } from "lucide-react";
import Reveal, { SplitText } from "./Reveal";
import { arrivalMoments, fitChecks, reasons } from "./content";
import { trackSpotlight } from "./hooks";

export const WhySection = () => (
  <section className="py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <Reveal className="max-w-2xl">
        <h2 className="font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] text-h-ink">
          <SplitText text="Por que a Kelmor" />
        </h2>
        <p className="mt-4 text-[16.5px] leading-relaxed text-h-soft">
          Três motivos para confiar o seu processo a quem opera tecnologia todos os dias.
        </p>
      </Reveal>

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
    </div>
  </section>
);

export const ForWhoSection = () => (
  <section className="bg-white py-20 md:py-28">
    <div className="mx-auto max-w-5xl px-4 md:px-6">
      <Reveal>
        <h2 className="font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] text-h-ink">
          <SplitText text="Para quem quer parar de fazer no braço" />
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <Reveal>
          <h3 className="text-[15px] font-semibold text-h-ink">Faz sentido para você se…</h3>
          <ul className="h-stagger mt-5 space-y-4">
            {fitChecks.map((t, i) => (
              <li key={t} style={{ "--i": i } as React.CSSProperties} className="flex gap-3 text-[15px] leading-relaxed text-h-soft">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-h-ok/10 text-h-ok">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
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
    </div>
  </section>
);
