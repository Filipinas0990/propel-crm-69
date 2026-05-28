const lies = [
  {
    tag: "MENTIRA #1",
    quote: '"Se eu comprar mais leads nos portais, vou fechar mais."',
    rebuttal: "Falso.",
    text: "Mais leads sem processo de qualificação vira mais custo por lead perdido. Se o corretor não tem cadência de follow-up, não tem script de visita e não tem histórico do cliente, jogar gasolina não apaga o fogo. Leads ampliam o resultado do funil que você TEM — não criam o funil que você NÃO TEM.",
  },
  {
    tag: "MENTIRA #2",
    quote: '"Se eu contratar mais um corretor experiente, vai crescer."',
    rebuttal: "Falso.",
    text: "Você importa talento e em 60 dias ele perde performance porque o ambiente força isso. Corretor experiente dentro de um processo comercial sólido escala. Corretor experiente em meio ao improviso pede demissão — ou se acomoda respondendo WhatsApp igual aos outros.",
  },
  {
    tag: "MENTIRA #3",
    quote: '"Se eu usar uma planilha mais organizada, vou controlar tudo."',
    rebuttal: "Falso.",
    text: "Planilha organiza o que JÁ EXISTE. Ela não avisa qual lead está há 5 dias sem resposta, não registra o histórico da visita, não agenda follow-up automático. Se o gargalo é estrutural, organizar o caos numa planilha só te dá um caos com abas coloridas.",
  },
  {
    tag: "MENTIRA #4",
    quote: '"Se eu ligar mais e mandar mais mensagem no WhatsApp, converto."',
    rebuttal: "Falso.",
    text: "Mais volume sem cadência certa e momento correto vira spam que queima o lead. Cliente que visitou ontem e não recebeu mensagem estruturada hoje já está olhando outro imóvel com o concorrente. Esforço sem processo é ruído. O que converte é contato certo, na hora certa — e isso é sistema, não memória.",
  },
];

const SabotageSection = () => (
  <section style={{ background: "#f8f8f8", padding: "80px 24px" }}>
    <style>{`
      .lies-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
      @media (max-width: 640px) {
        .lies-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
          A GRANDE ARMADILHA
        </p>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", fontWeight: 900, color: "#111", lineHeight: 1.15, marginBottom: 20 }}>
          Você provavelmente está tentando resolver<br />
          isso da <span style={{ color: "#1452B0" }}>forma errada.</span>
        </h2>
        <p style={{ fontSize: 16, color: "#666", maxWidth: 580, margin: "0 auto", lineHeight: 1.7 }}>
          Existem 4 caminhos que parecem certos e custam meses (ou anos) sem resultado real para o corretor.
        </p>
      </div>

      <div className="lies-grid">
        {lies.map((lie, i) => (
          <div
            key={i}
            style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "28px 28px" }}
          >
            <span style={{ display: "inline-block", padding: "4px 12px", background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.2)", borderRadius: 999, fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.08em", marginBottom: 16 }}>
              {lie.tag}
            </span>
            <blockquote style={{ fontSize: 16, fontWeight: 700, color: "#111", lineHeight: 1.4, marginBottom: 16, fontStyle: "normal", margin: "0 0 16px" }}>
              {lie.quote}
            </blockquote>
            <p style={{ fontSize: 14, color: "#555", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#1452B0" }}>{lie.rebuttal}</strong>{" "}{lie.text}
            </p>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default SabotageSection;
