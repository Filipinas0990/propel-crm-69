const features = [
  {
    num: "01",
    icon: "🎯",
    title: "Funil de Vendas Imobiliário",
    desc: "Veja cada lead na etapa certa — do primeiro contato ao fechamento. Nunca mais perca uma oportunidade porque o corretor esqueceu de ligar.",
  },
  {
    num: "02",
    icon: "💬",
    title: "WhatsApp no coração do sistema",
    desc: "Integre seu WhatsApp direto no sistema. Histórico completo de cada conversa dentro do perfil do cliente, sem sair da plataforma.",
  },
  {
    num: "03",
    icon: "📅",
    title: "Follow-ups Automáticos",
    desc: "O sistema seleciona os 10 leads mais quentes do dia e lembra o corretor de entrar em contato no momento certo. Zero cliente esquecido.",
  },
  {
    num: "04",
    icon: "🏠",
    title: "Carteira de Imóveis Centralizada",
    desc: "Todos os imóveis com status de cada negociação, fotos e histórico completo — sem planilha, sem confusão de versão, sem imóvel duplicado.",
  },
  {
    num: "05",
    icon: "💰",
    title: "Comissões e Metas Claras",
    desc: "Veja suas comissões e metas em tempo real. Sem surpresa no fechamento do mês, sem planilha quebrada, sem discussão sobre cálculo.",
  },
  {
    num: "06",
    icon: "📊",
    title: "Métricas que fazem sentido",
    desc: "Conversão por etapa do funil, custo por lead, tempo médio até o fechamento. Dados reais para você saber onde o processo está falhando.",
  },
];

const WHATSAPP_URL =
  "https://wa.me/5564993307382?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20o%20Kelmor!";

const FeaturesSection = () => (
  <section id="funcionalidades" style={{ background: "#0a0a0a", padding: "88px 24px" }}>
    <style>{`
      .feat-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        margin-bottom: 48px;
      }
      @media (max-width: 900px) {
        .feat-grid { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 560px) {
        .feat-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
          O SISTEMA COMPLETO
        </p>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: 20 }}>
          As 6 ferramentas que corretores de alta<br />
          performance <span style={{ color: "#1452B0" }}>não abrem mão</span>
        </h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
          Cada ferramenta isolada não muda nada. Conectadas, viram o processo que faz o corretor vender mais sem trabalhar mais horas.
        </p>
      </div>

      <div className="feat-grid">
        {features.map((f) => (
          <div
            key={f.num}
            style={{ background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "28px 24px", transition: "border-color 0.2s, transform 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(20,82,176,0.4)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 24 }}>{f.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em" }}>{f.num}</span>
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{f.title}</h3>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", padding: "0 24px 48px" }}>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.3)", fontStyle: "italic", maxWidth: 620, margin: "0 auto" }}>
          Planilha solta, WhatsApp solto e portal solto não resolvem — você está mexendo em uma peça enquanto as outras cinco continuam quebradas.
        </p>
      </div>

      <div style={{ textAlign: "center" }}>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 40px", background: "#1452B0", color: "#fff", borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none", boxShadow: "0 8px 32px rgba(20,82,176,0.4)", letterSpacing: "0.01em", transition: "all 0.2s" }}
        >
          Quero começar agora
        </a>
      </div>

    </div>
  </section>
);

export default FeaturesSection;
