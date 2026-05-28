const products = [
  {
    tag: "IMOBILIÁRIO",
    icon: "📊",
    name: "Kelmor Gestão",
    desc: "Pipeline de vendas, gestão de leads, follow-up automático, histórico de visitas e controle de comissões. Tudo em um só lugar, feito para o ritmo do corretor brasileiro.",
    href: "/gestao",
    features: ["Funil de leads visual", "Follow-up automático", "Controle de comissões", "Integração com WhatsApp"],
    cta: "Conhecer o Kelmor Gestão",
    badge: null,
  },
  {
    tag: "IMOBILIÁRIO",
    icon: "🤖",
    name: "Kelmor IA",
    desc: "Inteligência artificial que qualifica leads, responde perguntas e agenda visitas automaticamente pelo WhatsApp — sem o corretor precisar estar online.",
    href: "/ia",
    features: ["Qualificação automática", "Atendimento 24h", "Agendamento por IA", "Integrado ao funil"],
    cta: "Conhecer o Kelmor IA",
    badge: "Em breve",
  },
  {
    tag: "IMOBILIÁRIO",
    icon: "💬",
    name: "Kelmor Chat",
    desc: "Assistente virtual que fica no WhatsApp do corretor. Responde leads, agenda visitas e mantém o contato aquecido — tudo dentro do número do próprio corretor.",
    href: "/whatsapp",
    features: ["No WhatsApp do corretor", "Respostas automáticas", "Agendamento de visitas", "Histórico integrado"],
    cta: "Conhecer o Kelmor Chat",
    badge: "Em breve",
  },
  {
    tag: "IMOBILIÁRIO",
    icon: "🌐",
    name: "Kelmor Sites",
    desc: "Site profissional para corretor ou imobiliária gerado automaticamente, com catálogo de imóveis, formulário de contato e integração com o sistema de leads.",
    href: "/sites",
    features: ["Site em minutos", "Catálogo de imóveis", "Captação automática", "Domínio próprio"],
    cta: "Conhecer o Kelmor Sites",
    badge: "Em breve",
  },
  {
    tag: "ATENDIMENTO",
    icon: "🎧",
    name: "Kelmor Atendimento",
    desc: "Sistema multicanal de atendimento para qualquer empresa. Centralize WhatsApp, e-mail e chat em um único painel — com times, filas e automações.",
    href: "/chat",
    features: ["Multicanal unificado", "Times e filas", "Respostas rápidas", "Relatórios de atendimento"],
    cta: "Conhecer o Kelmor Atendimento",
    badge: "Em breve",
  },
];

const ProductsSection = () => (
  <section id="produtos" style={{ background: "#fff", padding: "88px 20px" }}>
    <style>{`
      .prod-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 24px;
      }
      @media (max-width: 768px) {
        .prod-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
          PRODUTOS
        </p>
        <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: "#111", lineHeight: 1.1, marginBottom: 16 }}>
          Uma plataforma completa<br />para o mercado imobiliário
        </h2>
        <p style={{ fontSize: 16, color: "#888", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
          Cada produto resolve um problema específico. Use separado ou integrado — o Kelmor se adapta ao seu momento.
        </p>
      </div>

      <div className="prod-grid">
        {products.map((p) => (
          <a
            key={p.name}
            href={p.href}
            style={{ textDecoration: "none", display: "flex", flexDirection: "column", background: "#f8f9fb", border: "1.5px solid rgba(0,0,0,0.07)", borderRadius: 20, padding: "28px 28px 24px", transition: "border-color 0.2s, box-shadow 0.2s", cursor: "pointer" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(20,82,176,0.3)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(20,82,176,0.08)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,0,0,0.07)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
          >
            {/* Tag + Badge */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: "#1452B0", letterSpacing: "0.1em", textTransform: "uppercase" as const }}>{p.tag}</span>
              {p.badge && (
                <span style={{ fontSize: 10, fontWeight: 700, color: "#fff", background: "#2d3142", padding: "3px 10px", borderRadius: 999, letterSpacing: "0.05em" }}>{p.badge}</span>
              )}
            </div>

            {/* Icon + Name */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(20,82,176,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                {p.icon}
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: "#111", margin: 0 }}>{p.name}</h3>
            </div>

            {/* Description */}
            <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: "0 0 18px", flex: 1 }}>{p.desc}</p>

            {/* Features */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              {p.features.map((f) => (
                <span key={f} style={{ fontSize: 12, color: "#1452B0", background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.15)", borderRadius: 6, padding: "4px 10px", fontWeight: 500 }}>{f}</span>
              ))}
            </div>

            {/* CTA */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, color: "#1452B0" }}>
              {p.cta}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="#1452B0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </a>
        ))}
      </div>

    </div>
  </section>
);

export default ProductsSection;
