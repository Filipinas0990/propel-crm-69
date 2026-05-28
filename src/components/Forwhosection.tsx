const whatYouGet = [
  {
    icon: "🏗️",
    title: "Estrutura do seu funil",
    desc: "Quais das 6 ferramentas estão quebradas na sua operação imobiliária, e em que ordem consertar para sentir resultado rápido.",
  },
  {
    icon: "⚖️",
    title: "Quantos leads você precisa",
    desc: "Quanto tráfego e quantos corretores você precisa para bater a meta — com base no seu ticket médio e taxa de conversão atual.",
  },
  {
    icon: "📊",
    title: "Indicadores que importam",
    desc: "Os 6 números que um dono de imobiliária precisa olhar toda semana para parar de tomar decisão na base do feeling.",
  },
  {
    icon: "💡",
    title: "Onde você está perdendo comissão",
    desc: "5 pontos do processo onde o corretor perde o cliente para o concorrente — e como fechar esse vazamento sem gastar mais em lead.",
  },
  {
    icon: "👥",
    title: "Como reter bons corretores",
    desc: "Como estruturar plano de carreira e comissão para o corretor querer ficar, crescer e parar de levar sua carteira para outra imobiliária.",
  },
  {
    icon: "⚙️",
    title: "Ferramentas que valem o investimento",
    desc: "Quais integrações geram resultado real para corretores brasileiros — e quais são só custo a mais sem retorno mensurável.",
  },
];

const ForWhoSection = () => (
  <section style={{ background: "#0a0a0a", padding: "88px 24px" }}>
    <style>{`
      .forwho-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        margin-bottom: 48px;
      }
      .forwho-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
        padding-bottom: 0;
      }
      @media (max-width: 900px) {
        .forwho-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .forwho-stats { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 560px) {
        .forwho-grid { grid-template-columns: 1fr !important; }
        .forwho-stats { grid-template-columns: repeat(2, 1fr) !important; }
      }
    `}</style>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
          O QUE VOCÊ RECEBE
        </p>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: 20 }}>
          O que você sai sabendo da{" "}
          <span style={{ color: "#1452B0" }}>reunião gratuita</span>
        </h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", maxWidth: 580, margin: "0 auto", lineHeight: 1.7 }}>
          É uma análise real da sua operação imobiliária. Você sai com o mapa dos gargalos e o que precisa ser feito. Se houver fit, conversamos. Você decide depois, sem pressão.
        </p>
      </div>

      <div className="forwho-grid">
        {whatYouGet.map((item, i) => (
          <div
            key={i}
            style={{ background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "28px 24px", textAlign: "center", transition: "border-color 0.2s, transform 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(20,82,176,0.4)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
          >
            <div style={{ width: 56, height: 56, borderRadius: 14, background: "rgba(20,82,176,0.12)", border: "1px solid rgba(20,82,176,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px" }}>
              {item.icon}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{item.title}</h3>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="forwho-stats">
        {[
          { value: "450+", label: "corretores ativos" },
          { value: "R$14k+", label: "comissão média/mês" },
          { value: "4.9★", label: "avaliação média" },
          { value: "3 anos", label: "no mercado imobiliário" },
        ].map((s) => (
          <div key={s.value} style={{ padding: "20px 16px", background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.2)", borderRadius: 12, textAlign: "center" }}>
            <div style={{ fontSize: "1.7rem", fontWeight: 900, color: "#1452B0", lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default ForWhoSection;
