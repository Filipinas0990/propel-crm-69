import { ArrowRight, MessageCircle, Clock, TrendingDown, PhoneOff, AlertTriangle, Flame } from "lucide-react";
import { openWhatsApp, siteMessages } from "@/components/home/contact";

const floatingPains = [
  { icon: Clock,         title: "47min de resposta",         sub: "lead já esfriou",       color: "#ef4444", pos: { top: "6%",  left: "4%"  }, anim: "animate-float-slow",   delay: "0s" },
  { icon: PhoneOff,      title: "8 chamadas perdidas",       sub: "fora do horário",        color: "#f59e0b", pos: { top: "20%", right: "2%" }, anim: "animate-float-slower", delay: "1.2s" },
  { icon: TrendingDown,  title: "↓ 32% conversão",           sub: "esse mês",               color: "#dc2626", pos: { bottom: "24%", left: "2%" }, anim: "animate-float-slower", delay: "0.6s" },
  { icon: MessageCircle, title: '"Oi, ainda tá disponível?"', sub: "cliente esperando há 2h", color: "#1452B0", pos: { bottom: "6%", right: "6%" }, anim: "animate-float-slow", delay: "1.8s" },
];

const PainPitchSection = () => {
  return (
  <>
  <section
    className="relative py-24 md:py-32 overflow-hidden"
    style={{ background: "radial-gradient(ellipse 70% 60% at 20% 50%, #eaf1ff 0%, #ffffff 60%)" }}
  >
    <div className="absolute inset-0 grid-bg-light opacity-40 pointer-events-none" />

    <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

      {/* Copy + CTA */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[#1452B0] text-xs font-semibold uppercase tracking-wider mb-6" style={{ background: "rgba(20,82,176,0.08)" }}>
          <Flame className="w-3.5 h-3.5" />
          Pare de perder receita
        </div>

        <h2 className="font-display font-bold text-4xl md:text-6xl text-[#05091a] tracking-tight leading-[1.05]">
          Não perca mais nenhum
          <br />
          <span className="relative inline-block">
            <span style={{ background: "linear-gradient(135deg, #1452B0, #3b82f6 60%, #6366f1)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              lead qualificado
            </span>
            <span className="ml-1 inline-block w-[3px] h-[0.85em] align-middle bg-[#1452B0] animate-caret" />
            <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 600 40" fill="none" preserveAspectRatio="none" aria-hidden>
              <path d="M8 24 C 120 8, 280 6, 420 16 S 590 26, 595 18" stroke="#1452B0" strokeWidth="4" strokeLinecap="round" fill="none" className="animate-draw" />
            </svg>
          </span>
        </h2>

        <p className="mt-8 text-lg text-[#2d3142]/75 max-w-md leading-relaxed">
          Teste por 14 dias grátis e veja a diferença na prática.
          Sem cartão, sem cobrança automática.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={() => openWhatsApp(siteMessages.imobiliarias)}
            className="group inline-flex items-center gap-2 px-7 py-4 text-base font-semibold text-white rounded-full transition-all hover:scale-[1.02] hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #1452B0, #2563eb)", boxShadow: "0 12px 40px rgba(20,82,176,0.4)", border: "none", cursor: "pointer" }}
          >
            Começar teste grátis
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Animated illustration — only shown in the 2-col layout */}
      <div className="hidden lg:block relative h-[460px] md:h-[520px]">
        <div className="absolute inset-0 rounded-[2rem] overflow-hidden">
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, rgba(20,82,176,0.08), transparent 60%)" }} />
        </div>

        {/* Orbit rings */}
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <div className="w-[340px] h-[340px] rounded-full border border-dashed border-[#1452B0]/15 animate-spin-slow" />
          <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-[#1452B0]/25 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "20s" }} />
        </div>

        {/* Center core */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative">
            <span className="absolute inset-0 rounded-3xl animate-ping-soft" style={{ background: "rgba(20,82,176,0.35)" }} />
            <div className="relative grid place-items-center w-28 h-28 rounded-3xl" style={{ background: "linear-gradient(135deg, #1452B0, #3b82f6 60%, #6366f1)", boxShadow: "0 30px 80px rgba(20,82,176,0.45)" }}>
              <AlertTriangle className="w-12 h-12 text-white" strokeWidth={2} />
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2d3142]/60">Sem kelmor</p>
              <p className="font-display font-bold text-2xl text-[#05091a]">Receita em risco</p>
              <p className="text-xs text-[#2d3142]/60">por leads não atendidos</p>
            </div>
          </div>
        </div>

        {/* Floating pain cards */}
        {floatingPains.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className={`absolute ${p.anim}`} style={{ ...p.pos, animationDelay: p.delay }}>
              <div className="flex items-center gap-3 bg-white rounded-2xl pl-2.5 pr-4 py-2.5 border border-[#05091a]/5" style={{ boxShadow: "0 12px 36px rgba(5,9,26,0.10)" }}>
                <span className="grid place-items-center w-9 h-9 rounded-xl shrink-0" style={{ background: `${p.color}15` }}>
                  <Icon className="w-4 h-4" style={{ color: p.color }} strokeWidth={2.2} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#05091a] leading-tight">{p.title}</div>
                  <div className="text-[11px] text-[#2d3142]/60">{p.sub}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
  </>
  );
};

export default PainPitchSection;
