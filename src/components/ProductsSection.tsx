import { ArrowRight, LayoutGrid, Bot, MessageCircle, Globe, Headphones } from "lucide-react";

const products = [
  {
    icon: LayoutGrid,
    color: "#1452B0",
    bg: "#e8eeff",
    name: "kelmor Gestão",
    href: "/gestao",
    desc: "Centralize leads, organize seu pipeline e acompanhe resultados em um só lugar.",
    pills: ["Pipeline visual", "Follow-up", "Relatórios", "Métricas"],
  },
  {
    icon: Bot,
    color: "#7c3aed",
    bg: "#f0ecff",
    name: "kelmor IA",
    href: "/ia",
    desc: "Um agente de IA que atende seus leads no WhatsApp 24 horas como um SDR humano.",
    pills: ["WhatsApp 24h", "Qualifica leads", "Agenda automática", "Aprende com você"],
  },
  {
    icon: MessageCircle,
    color: "#059669",
    bg: "#e8fdf4",
    name: "kelmor Chat",
    href: "/whatsapp",
    desc: "Assistente virtual que responde no seu próprio número, sem perder a personalização.",
    pills: ["Seu número", "Respostas rápidas", "Histórico unificado"],
  },
  {
    icon: Globe,
    color: "#d97706",
    bg: "#fff7e6",
    name: "kelmor Sites",
    href: "/sites",
    desc: "Um site profissional gerado automaticamente, com seu catálogo sempre atualizado.",
    pills: ["Setup em minutos", "SEO pronto", "Catálogo automático"],
  },
  {
    icon: Headphones,
    color: "#e11d48",
    bg: "#fff0f3",
    name: "Sistema de atendimento",
    href: "/speedchat",
    desc: "Sistema multicanal para qualquer empresa: WhatsApp, e-mail e chat unificados.",
    pills: ["Multicanal", "Equipe", "Atribuição automática", "Métricas"],
  },
];


const ProductsSection = () => (
  <section id="produtos" className="relative py-24 md:py-32 bg-white">
    <style>{`
      .prod-card { transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s; }
      .prod-card:hover { border-color: rgba(20,82,176,0.22) !important; box-shadow: 0 12px 40px rgba(20,82,176,0.09); transform: translateY(-2px); }
      .prod-card:hover .prod-cta { color: #1452B0 !important; }
      .prod-card:hover .prod-cta svg { transform: translateX(3px); }
      .prod-cta svg { transition: transform 0.2s; }
    `}</style>

    <div className="mx-auto max-w-7xl px-6">

      {/* Header */}
      <div className="max-w-2xl mb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1452B0] mb-3">Produtos</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-[#05091a] tracking-tight leading-[1.08]">
          Tudo que você precisa para<br />crescer mais.
        </h2>
        <p className="mt-4 text-lg text-[#2d3142]/70">
          Cinco produtos que se conectam — você usa o que faz sentido pro seu ritmo.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {products.map((p) => {
          const Icon = p.icon;
          return (
            <a
              key={p.name}
              href={p.href}
              className="prod-card relative flex flex-col rounded-2xl p-7 no-underline"
              style={{
                border: "1.5px solid rgba(5,9,26,0.07)",
                background: "#fafaf9",
                textDecoration: "none",
                ...(p.name === "Sistema de atendimento"
                  ? { gridColumn: "1 / -1", maxWidth: 620, marginLeft: "auto", marginRight: "auto", width: "100%" }
                  : {}),
              }}
            >
              {/* Icon */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="grid place-items-center w-11 h-11 rounded-xl"
                  style={{ background: p.bg }}
                >
                  <Icon className="w-5 h-5" style={{ color: p.color }} strokeWidth={1.9} />
                </span>
              </div>

              {/* Content */}
              <h3 className="font-display font-bold text-xl mb-2" style={{ color: "#05091a" }}>{p.name}</h3>
              <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "rgba(45,49,66,0.7)" }}>{p.desc}</p>

              {/* Pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {p.pills.map((pill) => (
                  <span
                    key={pill}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                    style={{ color: "#2d3142", border: "1px solid rgba(5,9,26,0.10)", background: "#fff" }}
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* CTA link */}
              <div className="prod-cta flex items-center gap-1.5 text-sm font-semibold" style={{ color: "rgba(5,9,26,0.4)" }}>
                Conhecer o {p.name}
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProductsSection;
