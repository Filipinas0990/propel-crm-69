"use client";

const symptoms = [
  {
    icon: "★",
    title: "Tudo depende do corretor estrela",
    description: "Você tem equipe, mas o ranking é claro: 1 corretor carrega o mês inteiro. Se ele sai, adoece ou desmotiva, o faturamento vai junto. A operação roda, mas depende de pessoa — não de processo.",
  },
  {
    icon: "📋",
    title: "Cada corretor fecha do jeito que quer",
    description: "Você sabe que o João fecha bem, mas não sabe COMO ele fecha. Onboarding de corretor novo é \"vai junto pra aprender\". São 90 dias para começar a render. Cada contratação vira aposta, não replicação.",
  },
  {
    icon: "📁",
    title: "Histórico do lead mora na cabeça do corretor",
    description: "Sem pipeline visível, sem registro de conversa, sem anotação de visita. Toda informação fica na memória do corretor. Quando ele sai, leva junto. E o cliente que ia fechar vai com ele.",
  },
  {
    icon: "📞",
    title: "Follow-up é zero ou improviso no WhatsApp",
    description: "Não tem cadência definida. Não tem script. Não tem timing certo. O corretor liga quando lembra, manda mensagem quando quer. O lead esfria, some, e compra com o concorrente que foi mais rápido.",
  },
  {
    icon: "📊",
    title: "Tráfego gasta e você não sabe o que retorna",
    description: "Você investe em portais, Meta e Google. Mas ninguém sabe quanto custou cada lead, quantos viraram visita, quantos fecharam. O portal diz \"leads chegando\", o corretor diz \"lead ruim\". Ninguém é dono do número.",
  },
];

export default function FeaturesStrategicSection() {
  return (
    <section style={{ background: "#f8f8f8", padding: "80px 20px 0" }}>
      <style>{`
        .fss-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        @media (max-width: 640px) {
          .fss-grid { grid-template-columns: 1fr !important; }
          .fss-5th { max-width: 100% !important; }
        }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
            O DIAGNÓSTICO
          </p>
          <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", fontWeight: 900, color: "#111", lineHeight: 1.15, marginBottom: 20 }}>
            Você tem imóveis. Tem leads. Tem corretores.{" "}
            <span style={{ color: "#1452B0" }}>Mas não tem processo.</span>
          </h2>
          <p style={{ fontSize: 16, color: "#666", maxWidth: 640, margin: "0 auto", lineHeight: 1.7 }}>
            Sem processo comercial estruturado, cada um desses sintomas custa comissão real todo mês — sem você perceber. Veja se algum aparece na sua operação:
          </p>
        </div>

        <div className="fss-grid">
          {symptoms.slice(0, 4).map((s, i) => (
            <div
              key={i}
              style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "24px 28px", display: "flex", gap: 16, alignItems: "flex-start" }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                {s.icon}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.65, margin: 0 }}>{s.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
          <div
            className="fss-5th"
            style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "24px 28px", display: "flex", gap: 16, alignItems: "flex-start", maxWidth: 640, width: "100%" }}
          >
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
              {symptoms[4].icon}
            </div>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 8 }}>{symptoms[4].title}</h3>
              <p style={{ fontSize: 14, color: "#666", lineHeight: 1.65, margin: 0 }}>{symptoms[4].description}</p>
            </div>
          </div>
        </div>

        <div style={{ margin: "40px auto 0", maxWidth: 800, background: "#fff", border: "1px solid rgba(20,82,176,0.18)", borderLeft: "4px solid #1452B0", borderRadius: "0 12px 12px 0", padding: "20px 28px" }}>
          <p style={{ fontSize: 15, color: "#444", lineHeight: 1.7, margin: 0, fontStyle: "italic" }}>
            O problema não está no corretor. Está nos <strong style={{ color: "#111" }}>processos que ainda não existem</strong> — captação, qualificação, visita, proposta e fechamento funcionando de forma conectada, não no improviso de cada um.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 36, paddingBottom: 0, gap: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em" }}>A GRANDE ARMADILHA</span>
          <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
            <path d="M12 0 L12 24 M4 16 L12 28 L20 16" stroke="#1452B0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

      </div>
    </section>
  );
}
