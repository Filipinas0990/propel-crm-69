const ComparisonSection = () => (
  <section id="comparativo" style={{ background: "#f8f8f8", padding: "60px 24px 80px" }}>
    <style>{`
      .comparison-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
        max-width: 680px;
        margin: 0 auto 48px;
      }
      @media (max-width: 640px) {
        .comparison-stats { grid-template-columns: 1fr !important; gap: 12px !important; }
      }
    `}</style>

    <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>

      <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
        A VIRADA
      </p>

      <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", fontWeight: 900, color: "#111", lineHeight: 1.15, marginBottom: 24 }}>
        O problema do seu negócio é{" "}
        <span style={{ color: "#1452B0" }}>estrutural</span>, não de esforço.
      </h2>

      <p style={{ fontSize: 16, color: "#555", lineHeight: 1.8, maxWidth: 640, margin: "0 auto 32px" }}>
        Você não precisa trabalhar mais horas, contratar mais corretor ou comprar mais lead. Você precisa de um <strong style={{ color: "#111" }}>processo comercial completo</strong> — onde captação, qualificação, visita, proposta e fechamento funcionam como engrenagens encaixadas, não no improviso de cada corretor.
      </p>

      <p style={{ fontSize: 16, color: "#555", lineHeight: 1.8, maxWidth: 640, margin: "0 auto 48px" }}>
        Foi isso que o Kelmor construiu para o mercado imobiliário brasileiro. Não é teoria; é a arquitetura que <strong style={{ color: "#1452B0" }}>450+ corretores e imobiliárias</strong> já implementaram.
      </p>

      <div className="comparison-stats">
        {[
          { value: "450+", label: "usuários ativos" },
          { value: "R$14k+", label: "comissão média/mês" },
          { value: "8×", label: "mais leads convertidos" },
        ].map((s) => (
          <div key={s.value} style={{ padding: "24px 16px", background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, textAlign: "center" }}>
            <div style={{ fontSize: "2rem", fontWeight: 900, color: "#1452B0", lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 13, color: "#888", marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em" }}>VEJA COMO FUNCIONA</span>
        <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
          <path d="M12 0 L12 24 M4 16 L12 28 L20 16" stroke="#1452B0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

    </div>
  </section>
);

export default ComparisonSection;
