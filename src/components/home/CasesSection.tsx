import { ArrowRight } from "lucide-react";
import Reveal, { SplitText } from "./Reveal";
import { caseGroups, type Case } from "./content";
import { trackSpotlight } from "./hooks";

type Props = { onContact: () => void };

const CaseCard = ({ c }: { c: Case }) => {
  const dark = c.featured;
  return (
    <article
      onMouseMove={trackSpotlight}
      className={`h-spot group/card flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(11,19,36,0.45)] ${
        dark ? "h-spot-dark border-transparent bg-h-deep text-white" : "border-h-line bg-white text-h-ink hover:border-h-blue/25"
      }`}
    >
      {dark && (
        <div aria-hidden className="h-drift pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-h-blue/30 blur-3xl" />
      )}
      <div className="relative flex items-center justify-between gap-3">
        <span className={`font-term text-[10.5px] tracking-wider ${dark ? "text-white/50" : "text-h-muted"}`}>{c.tag}</span>
        {c.status && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              dark ? "bg-h-okdark/15 text-h-okdark" : "bg-h-ok/10 text-h-ok"
            }`}
          >
            <span className="h-live h-1.5 w-1.5 rounded-full bg-current" />
            {c.status}
          </span>
        )}
      </div>

      <h3 className={`relative mt-4 font-editorial font-semibold leading-tight ${dark ? "text-[28px] md:text-[32px]" : "text-[22px]"}`}>{c.title}</h3>
      <p className={`relative mt-3 text-[14.5px] leading-relaxed ${dark ? "max-w-xl text-white/70" : "text-h-soft"}`}>{c.desc}</p>

      {c.chips && (
        <ul className="h-stagger relative mt-4 flex flex-wrap gap-2">
          {c.chips.map((chip, i) => (
            <li
              key={chip}
              style={{ "--i": i + 2 } as React.CSSProperties}
              className="rounded-full border border-white/15 px-3 py-1 text-[12px] text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              kelmor {chip}
            </li>
          ))}
        </ul>
      )}

      <dl className={`relative mt-6 grid grid-cols-3 gap-4 border-y py-4 ${dark ? "border-white/10" : "border-h-line"}`}>
        {c.stats.map((s) => (
          <div key={s.k} className="min-w-0">
            <dt className={`font-editorial text-[17px] font-semibold leading-tight ${dark ? "text-white" : "text-h-ink"}`}>{s.k}</dt>
            <dd className={`mt-1 text-[12px] leading-snug ${dark ? "text-white/55" : "text-h-muted"}`}>{s.v}</dd>
          </div>
        ))}
      </dl>

      <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <span className={`font-term text-[10.5px] ${dark ? "text-white/45" : "text-h-muted"}`}>{c.meta}</span>
        {c.link && (
          <a
            href={c.link.href}
            className={`inline-flex items-center gap-1.5 text-[14px] font-semibold ${dark ? "text-white" : "text-h-blue"}`}
          >
            {c.link.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-1" />
          </a>
        )}
      </div>
    </article>
  );
};

const CasesSection = ({ onContact }: Props) => (
  <section id="cases" className="py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] text-h-ink">
            <SplitText text="Tecnologia que já está rodando." />
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-h-soft">
            Produtos da Kelmor e projetos entregues a clientes. Cada um nasceu de um processo real que tomava tempo demais.
          </p>
        </div>
        <button
          type="button"
          onClick={onContact}
          className="group inline-flex shrink-0 items-center gap-1.5 self-start text-[14px] font-semibold text-h-ink md:self-auto"
        >
          Falar sobre o seu projeto
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </Reveal>

      {caseGroups.map((g) => (
        <div key={g.label} className="mt-12">
          <p className="mb-4 font-term text-[12px] text-h-muted">{g.label}</p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {g.items.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className={c.featured ? "md:col-span-2" : ""}>
                <CaseCard c={c} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}

      <Reveal className="mt-4">
        <button
          type="button"
          onClick={onContact}
          onMouseMove={trackSpotlight}
          className="h-spot group flex w-full flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-h-ink/20 bg-transparent px-6 py-5 text-left transition-colors hover:border-h-blue/50 hover:bg-white/60 sm:flex-row sm:items-center"
        >
          <span>
            <span className="block font-editorial text-[20px] font-semibold text-h-ink">O seu processo pode ser o próximo.</span>
            <span className="mt-1 block text-[14px] text-h-soft">Conte o que toma tempo demais no seu dia a dia.</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-h-blue">
            Vamos conversar
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </button>
      </Reveal>
    </div>
  </section>
);

export default CasesSection;
