const ComparisonSection = () => (
  <section id="comparativo" className="py-16 sm:py-24 px-4">
    <style>{`
      @media (max-width: 640px) {
        .comparison-title { font-size: 2.4rem !important; line-height: 1.15 !important; }
      }
    `}</style>

    <div className="max-w-4xl mx-auto">

      {/* Header */}
      <div className="mb-8 sm:mb-10">
        <span style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.1em", textTransform: "uppercase" as const, display: "block", marginBottom: 12 }}>
          O DESAFIO
        </span>
        <h2
          className="comparison-title text-3xl sm:text-4xl md:text-5xl font-black leading-tight"
          style={{ color: "var(--foreground)" }}
        >
          Pare de perder leads por falta de processo
        </h2>
      </div>

      {/* Card ❌ — Problema */}
      <div style={{
        background: "var(--card)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        padding: "36px 40px",
        marginBottom: 32,
        display: "flex",
        gap: 20,
        alignItems: "flex-start",
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
          border: "2px solid #ef4444",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginTop: 2,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <line x1="3" y1="3" x2="11" y2="11" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
            <line x1="11" y1="3" x2="3" y2="11" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-muted-foreground" style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>
          Quando o lead chega por muitos canais, a operação vira "apagar incêndio": resposta lenta, falta de histórico, retrabalho e pouca visibilidade de performance por corretor.
        </p>
      </div>

      {/* Card ✅ — Solução */}
      <div style={{
        background: "rgba(20, 82, 176, 0.06)",
        border: "1px solid rgba(20, 82, 176, 0.2)",
        borderRadius: 16,
        padding: "36px 40px",
        display: "flex",
        gap: 20,
        alignItems: "flex-start",
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
          border: "2px solid #1452B0",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginTop: 2,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <polyline points="2,7 6,11 12,3" stroke="#1452B0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-muted-foreground" style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>
          Com o <strong style={{ color: "var(--foreground)", fontWeight: 700 }}>Kelmor CRM</strong>, o lead entra automaticamente, segue um fluxo claro — captação, distribuição, atendimento, negociação e fechamento — e você acompanha tudo em tempo real.
        </p>
      </div>

    </div>
  </section>
);

export default ComparisonSection;