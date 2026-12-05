import { ArrowRight, Briefcase, CircleAlert, CircleCheck, Package, Server } from "lucide-react";
import Reveal, { SplitText } from "./Reveal";
import { projectKinds, projects, type Interesse, type Project, type ProjectKind } from "./content";
import { trackSpotlight } from "./hooks";
import { ProjectVisual } from "./PortfolioVisuals";

type Props = { onContact: (interesse?: Interesse) => void };

const kindIcon: Record<ProjectKind, typeof Package> = {
  "Produto Kelmor": Package,
  "Projeto para cliente": Briefcase,
  Infraestrutura: Server,
};

const num = (i: number) => String(i + 1).padStart(2, "0");

const KindBadge = ({ kind, dark }: { kind: ProjectKind; dark?: boolean }) => {
  const Icon = kindIcon[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${
        dark ? "bg-white/10 text-white/85" : "bg-h-paper text-h-soft ring-1 ring-h-line"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {kind}
    </span>
  );
};

const LiveBadge = ({ dark }: { dark?: boolean }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium ${
      dark ? "bg-h-okdark/15 text-h-okdark" : "bg-h-ok/10 text-h-ok"
    }`}
  >
    <span className="h-live h-1.5 w-1.5 rounded-full bg-current" />
    Em produção
  </span>
);

/** "O problema" → "O que entregamos": o miolo que explica cada projeto. */
const ProblemSolution = ({ p, dark, wide }: { p: Project; dark?: boolean; wide?: boolean }) => (
  <dl className={`mt-5 grid gap-2.5 ${wide ? "sm:grid-cols-2" : ""}`}>
    <div className={`rounded-xl p-3.5 ${dark ? "bg-white/[0.06]" : "bg-h-warnsoft/70"}`}>
      <dt className={`flex items-center gap-1.5 font-term text-[10.5px] uppercase tracking-wider ${dark ? "text-[#f3a868]" : "text-[#b45a1c]"}`}>
        <CircleAlert className="h-3.5 w-3.5" />O problema
      </dt>
      <dd className={`mt-1.5 text-[14px] leading-snug ${dark ? "text-white/80" : "text-h-ink/85"}`}>{p.problem}</dd>
    </div>
    <div className={`rounded-xl p-3.5 ${dark ? "bg-h-okdark/[0.09]" : "bg-h-ok/[0.07]"}`}>
      <dt className={`flex items-center gap-1.5 font-term text-[10.5px] uppercase tracking-wider ${dark ? "text-h-okdark" : "text-h-ok"}`}>
        <CircleCheck className="h-3.5 w-3.5" />O que entregamos
      </dt>
      <dd className={`mt-1.5 text-[14px] leading-snug ${dark ? "text-white/90" : "text-h-ink"}`}>{p.solution}</dd>
    </div>
  </dl>
);

const Tags = ({ tags, dark }: { tags: string[]; dark?: boolean }) => (
  <ul className="mt-4 flex flex-wrap gap-1.5">
    {tags.map((t) => (
      <li
        key={t}
        className={`rounded-full px-2.5 py-1 text-[12px] ${dark ? "border border-white/15 text-white/75" : "border border-h-line text-h-soft"}`}
      >
        {t}
      </li>
    ))}
  </ul>
);

const ProjectCta = ({ p, dark, onContact }: { p: Project; dark?: boolean; onContact: Props["onContact"] }) => {
  const cls = `group/cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
    dark ? "bg-white text-h-ink hover:bg-h-paper" : "bg-h-ink text-white hover:bg-h-deep2"
  }`;
  const arrow = <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />;
  return p.link ? (
    <a href={p.link.href} className={cls}>
      {p.link.label}
      {arrow}
    </a>
  ) : (
    <button type="button" onClick={() => onContact(p.interesse)} className={cls}>
      Quero um projeto assim
      {arrow}
    </button>
  );
};

/** Área da ilustração, com o fundo na cor do projeto. */
const VisualStage = ({ p, className = "" }: { p: Project; className?: string }) => (
  <div className={`relative flex items-center justify-center overflow-hidden ${className}`} style={{ background: p.tint }}>
    <div aria-hidden className="dots pointer-events-none absolute inset-0 opacity-70" />
    <div aria-hidden className="h-glow pointer-events-none absolute -right-10 -top-10 h-40 w-40" style={{ color: `${p.accent}26` }} />
    <div className="relative flex w-full justify-center transition-transform duration-500 ease-out group-hover/card:scale-[1.03]">
      <ProjectVisual project={p} />
    </div>
    <span className="absolute bottom-2.5 right-3.5 font-term text-[9.5px] text-h-muted/80">ilustração</span>
  </div>
);

// ── Projeto em destaque: largura toda, fundo escuro ──
const FeaturedProject = ({ p, i, onContact }: { p: Project; i: number; onContact: Props["onContact"] }) => (
  <article
    onMouseMove={trackSpotlight}
    className="h-spot h-spot-dark group/card relative grid overflow-hidden rounded-[28px] bg-h-deep text-white lg:grid-cols-[1fr_1.08fr]"
  >
    <div aria-hidden className="h-drift h-glow pointer-events-none absolute -left-24 -top-24 h-72 w-72 text-h-blue/30" />
    <div className="relative order-2 flex flex-col p-7 md:p-10 lg:order-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-term text-[12px]" style={{ color: "#9cbcf3" }}>
          {num(i)}
        </span>
        <KindBadge kind={p.kind} dark />
        {p.live && <LiveBadge dark />}
      </div>
      <h3 className="mt-5 font-editorial text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-[1.08]">{p.title}</h3>
      <p className="mt-2 text-[16px] text-white/65">{p.summary}</p>
      <ProblemSolution p={p} dark wide />
      <Tags tags={p.tags} dark />
      <div className="mt-7">
        <ProjectCta p={p} dark onContact={onContact} />
      </div>
    </div>
    <VisualStage p={p} className="order-1 m-2.5 min-h-[320px] rounded-[22px] px-5 py-10 sm:px-8 lg:order-2 lg:min-h-0" />
  </article>
);

// ── Demais projetos: ilustração grande em cima, explicação embaixo ──
const ProjectCard = ({ p, i, onContact }: { p: Project; i: number; onContact: Props["onContact"] }) => (
  <article className="group/card flex h-full flex-col overflow-hidden rounded-[24px] border border-h-line bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(11,19,36,0.5)]">
    <VisualStage p={p} className="m-2 h-[280px] rounded-[18px] px-5" />
    <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-term text-[12px]" style={{ color: p.accent }}>
          {num(i)}
        </span>
        <KindBadge kind={p.kind} />
        {p.live && <LiveBadge />}
      </div>
      <h3 className="mt-4 font-editorial text-[24px] font-semibold leading-tight text-h-ink">{p.title}</h3>
      <p className="mt-1.5 text-[15px] text-h-soft">{p.summary}</p>
      <ProblemSolution p={p} />
      <Tags tags={p.tags} />
      <div className="mt-auto pt-6">
        <ProjectCta p={p} onContact={onContact} />
      </div>
    </div>
  </article>
);

const CasesSection = ({ onContact }: Props) => {
  const [featured, ...rest] = projects;

  return (
    <section id="cases" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-term text-[12px] tracking-[0.18em] text-h-blue">
              <span className="h-px w-6 bg-h-blue" />
              PORTFÓLIO
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] text-h-ink">
              <SplitText text="Projetos que já estão rodando." />
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-h-soft">
              Sistemas que a Kelmor criou e opera, e projetos sob medida entregues a clientes. Em cada um: qual era o
              problema e o que construímos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onContact()}
            className="group inline-flex shrink-0 items-center gap-1.5 self-start text-[14px] font-semibold text-h-ink md:self-auto"
          >
            Falar sobre o seu projeto
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>

        {/* Legenda das categorias: diz de cara o que é cada tipo de projeto */}
        <Reveal delay={80}>
          <ul className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {projectKinds.map(({ kind, hint }) => {
              const Icon = kindIcon[kind];
              return (
                <li key={kind} className="flex items-center gap-2.5 text-[13.5px]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-h-ink ring-1 ring-h-line">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {/* no celular a explicação vai para a linha de baixo */}
                  <span className="leading-tight">
                    <span className="font-semibold text-h-ink">{kind}</span>
                    <span className="block text-h-muted sm:inline">
                      <span className="hidden sm:inline"> · </span>
                      {hint}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="mt-10 space-y-5">
          <Reveal>
            <FeaturedProject p={featured} i={0} onContact={onContact} />
          </Reveal>

          {/* grid-cols-1 (minmax(0,1fr)): impede que um conteúdo largo estique o card além da tela */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 120}>
                <ProjectCard p={p} i={i + 1} onContact={onContact} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-5">
          <button
            type="button"
            onClick={() => onContact()}
            onMouseMove={trackSpotlight}
            className="h-spot group flex w-full flex-col items-start justify-between gap-3 rounded-[24px] border border-dashed border-h-ink/20 bg-transparent px-6 py-6 text-left transition-colors hover:border-h-blue/50 hover:bg-white/60 sm:flex-row sm:items-center"
          >
            <span>
              <span className="block font-editorial text-[22px] font-semibold text-h-ink">O seu projeto pode ser o próximo.</span>
              <span className="mt-1 block text-[14.5px] text-h-soft">Conte o problema. A gente mostra o que dá para construir.</span>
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
};

export default CasesSection;
