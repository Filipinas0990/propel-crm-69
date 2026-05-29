import { Check, ArrowRight, Zap } from "lucide-react";

const oldWay = [
  { strong: "Sem",         rest: "interatividade com o lead" },
  { strong: "WhatsApp",    rest: "virou uma bagunça" },
  { strong: "Lentidão",    rest: "para atender clientes" },
  { strong: "Sem rastrear", rest: "a origem dos leads" },
  { strong: "Ferramentas", rest: "desconectadas entre si" },
  { strong: "Time de vendas", rest: "sobrecarregado e sem foco" },
];

const newWay = [
  { strong: "2x mais leads", rest: "qualificados automaticamente" },
  { strong: "Leads no WhatsApp", rest: "com intenção real de compra" },
  { strong: "Pré-atendimento instantâneo", rest: "com IA 24h" },
  { strong: "Análise rápida", rest: "das melhores origens" },
  { strong: "Marketing",    rest: "com dados pra decisão" },
  { strong: "Time de vendas", rest: "focado nos melhores negócios" },
];

const ComparisonSection = () => (
  <section
    className="relative py-24 md:py-32 overflow-hidden"
    style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, #eaf1ff 0%, #ffffff 60%)" }}
  >
    <div className="mx-auto max-w-6xl px-6">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1452B0] mb-4">
          O futuro do atendimento
        </p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-[#05091a] tracking-tight leading-[1.05]">
          É interativo, rápido e conversacional.
          <br />
          <span className="text-[#2d3142]/55">A kelmor se adapta ao </span>
          novo comportamento do cliente.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Sem kelmor */}
        <div
          className="p-8 md:p-10 rounded-3xl bg-white border border-[#05091a]/6"
          style={{ boxShadow: "0 10px 40px rgba(5,9,26,0.05)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2d3142]/55">Sem kelmor</p>
          <div className="mt-3 flex items-center justify-between gap-4">
            <h3 className="font-display font-bold text-3xl md:text-4xl text-[#05091a]">O jeito antigo</h3>
            <div className="grid place-items-center w-14 h-14 rounded-xl bg-[#fafaf7] text-xs text-[#2d3142]/50 font-mono">404</div>
          </div>
          <ul className="mt-8 space-y-4">
            {oldWay.map((i) => (
              <li key={i.strong} className="flex items-start gap-3">
                <span className="grid place-items-center w-6 h-6 rounded-md shrink-0 mt-0.5" style={{ background: "#fde68a" }}>
                  <span className="text-[#92400e] font-bold text-xs">!</span>
                </span>
                <span className="text-[#05091a] text-base">
                  <span className="font-semibold">{i.strong}</span>{" "}
                  <span className="text-[#2d3142]/75">{i.rest}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Com kelmor */}
        <div
          className="p-8 md:p-10 rounded-3xl text-white relative overflow-hidden md:-mt-6"
          style={{ background: "linear-gradient(160deg, #1452B0 0%, #1d4ed8 60%, #2563eb 100%)", boxShadow: "0 30px 80px rgba(20,82,176,0.35)" }}
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 70%)" }} />
          <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Com kelmor</p>
          <div className="relative mt-3 flex items-center gap-3">
            <span className="grid place-items-center w-9 h-9 rounded-lg" style={{ background: "rgba(255,255,255,0.15)" }}>
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} fill="white" />
            </span>
            <h3 className="font-display font-bold text-3xl md:text-4xl">O jeito novo</h3>
          </div>
          <ul className="relative mt-8 space-y-4">
            {newWay.map((i) => (
              <li key={i.strong} className="flex items-start gap-3">
                <span className="grid place-items-center w-6 h-6 rounded-full bg-white/15 shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                </span>
                <span className="text-white text-base">
                  <span className="font-semibold">{i.strong}</span>{" "}
                  <span className="text-white/75">{i.rest}</span>
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#cta"
            className="relative mt-10 inline-flex w-full items-center justify-center gap-2 px-6 py-4 text-base font-semibold rounded-2xl bg-[#05091a] text-white transition-transform hover:-translate-y-0.5"
          >
            Agendar demonstração
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ComparisonSection;
