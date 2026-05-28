const problems = [
  {
    icon: "⏱",
    title: "Lead espera",
    description: "O lead quente chega fora do expediente e fica sem resposta até o próximo dia útil.",
  },
  {
    icon: "🔀",
    title: "Corretor faz triagem",
    description: "A negociação é interrompida para responder pergunta repetida de quem ainda nem decidiu.",
  },
  {
    icon: "❄️",
    title: "Contato frio toma tempo",
    description: "Você gasta horas com leads que não estão prontos para avançar.",
  },
  {
    icon: "🌡",
    title: "Quente sem prioridade",
    description: "Sem qualificação, todos os contatos parecem iguais e o realmente bom passa despercebido.",
  },
  {
    icon: "📉",
    title: "Gestão sem clareza",
    description: "Volume de lead vira ruído. Falta visibilidade sobre o que merece foco.",
  },
  {
    icon: "💬",
    title: "Resposta inconsistente",
    description: "Cada corretor responde de um jeito, com um ritmo diferente, em um canal diferente.",
  },
];

const ProblemSection = () => (
  <section style={{ background: "#fff", padding: "88px 20px" }}>
    <style>{`
      .prob-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
        margin-bottom: 32px;
      }
      @media (max-width: 768px) {
        .prob-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .prob-header { flex-direction: column !important; gap: 24px !important; }
        .prob-header-text { max-width: 100% !important; }
      }
      @media (max-width: 480px) {
        .prob-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      {/* Header row */}
      <div className="prob-header" style={{ display: "flex", alignItems: "flex-start", gap: 60, marginBottom: 52 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 32, height: 2, background: "#1452B0" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const }}>
              O PROBLEMA
            </span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", fontWeight: 900, color: "#111", lineHeight: 1.1, margin: 0 }}>
            Enquanto você responde<br />um lead,{" "}
            <em style={{ fontStyle: "italic", fontWeight: 900, color: "#555" }}>outro já esfriou.</em>
          </h2>
        </div>

        <div className="prob-header-text" style={{ maxWidth: 380, paddingTop: 8 }}>
          <p style={{ fontSize: 15, color: "#888", lineHeight: 1.75, margin: 0 }}>
            Corretores recebem contatos por portais, site, campanhas, WhatsApp e redes sociais. Todos exigem resposta rápida. Quando o primeiro atendimento depende só de você, a operação perde velocidade — e comissão.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="prob-grid">
        {problems.map((p) => (
          <div
            key={p.title}
            style={{ background: "#f8f9fb", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "24px 22px" }}
          >
            <div style={{ fontSize: 22, marginBottom: 14, width: 40, height: 40, borderRadius: 10, background: "rgba(20,82,176,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {p.icon}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 8 }}>{p.title}</h3>
            <p style={{ fontSize: 13, color: "#777", lineHeight: 1.65, margin: 0 }}>{p.description}</p>
          </div>
        ))}
      </div>

      {/* Callout */}
      <div style={{ background: "#111", borderRadius: 16, padding: "28px 36px" }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>
          O gargalo não está só em gerar leads.
        </p>
        <p style={{ fontSize: 18, fontStyle: "italic", color: "#1452B0", margin: 0, fontWeight: 600 }}>
          Está em responder, entender e priorizar cada um deles.
        </p>
      </div>

    </div>
  </section>
);

export default ProblemSection;
