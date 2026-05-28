const benefits = [
  {
    icon: "📈",
    title: "Previsibilidade que dispensa achismo",
    desc: "Você olha o painel na segunda-feira e sabe quanto vai fechar até o fim do mês. Não estima — sabe. Chega de fechar a sexta sem saber se o mês foi bom.",
  },
  {
    icon: "💵",
    title: "Comissão real, não só visita marcada",
    desc: "Você sabe qual lead vai fechar e quanto sobra. Decisões de investimento em tráfego e portais baseadas em dados reais, não em intuição.",
  },
  {
    icon: "⬆️",
    title: "Mais fechamentos, mesmas horas",
    desc: "O processo trabalha por você. O follow-up sai automático, a visita é confirmada pelo sistema, e o cliente sente que você é o corretor mais atencioso da cidade.",
  },
  {
    icon: "⏰",
    title: "Sábado em família, de verdade",
    desc: "Você desliga o celular às 19h de sexta e nenhum lead some. O sistema registra, lembra e agenda. Domingo é descanso, não plantão de WhatsApp.",
  },
  {
    icon: "🔒",
    title: "Férias sem perder cliente para o concorrente",
    desc: "Você sai por 15 dias e os leads continuam recebendo resposta, confirmação de visita e follow-up. O cliente nem percebe que você estava de férias.",
  },
  {
    icon: "🏆",
    title: "Imobiliária que vale dinheiro",
    desc: "Negócio que não depende de um corretor estrela é um ativo. Você constrói uma operação vendável, não só uma comissão mensal que para quando você para.",
  },
];

const ShowcaseSection = () => (
  <section style={{ background: "#f8f8f8", padding: "88px 24px" }}>
    <style>{`
      .benefits-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }
      @media (max-width: 900px) {
        .benefits-grid { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 560px) {
        .benefits-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
          A TRANSFORMAÇÃO
        </p>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", fontWeight: 900, color: "#111", lineHeight: 1.15, marginBottom: 20 }}>
          A vida do corretor que tem{" "}
          <span style={{ color: "#1452B0" }}>processo funcionando</span>
        </h2>
        <p style={{ fontSize: 16, color: "#666", maxWidth: 580, margin: "0 auto", lineHeight: 1.7 }}>
          Não é teoria. É o cotidiano dos 450+ corretores e imobiliárias que já implementaram. Veja se você quer isso:
        </p>
      </div>

      <div className="benefits-grid">
        {benefits.map((b, i) => (
          <div
            key={i}
            style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "28px 24px", transition: "box-shadow 0.2s, transform 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(20,82,176,0.1)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
          >
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 16 }}>
              {b.icon}
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111", marginBottom: 10 }}>{b.title}</h3>
            <p style={{ fontSize: 14, color: "#666", lineHeight: 1.65, margin: 0 }}>{b.desc}</p>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default ShowcaseSection;
