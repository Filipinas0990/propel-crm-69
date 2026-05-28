const testimonials = [
  {
    initials: "RS",
    name: "Rodrigo Santos",
    role: "Corretor Autônomo",
    city: "Goiânia, GO",
    color: "#1452B0",
    text: "Eu perdia lead toda semana e nem sabia. Depois que comecei a usar o Kelmor, vi que tinha mais de 30 contatos sem retorno. No primeiro mês fechei 2 vendas que estavam paradas há meses. O sistema me lembra antes de eu esquecer.",
  },
  {
    initials: "AP",
    name: "Ana Paula Ferreira",
    role: "Gerente de Vendas",
    city: "São Paulo, SP",
    color: "#0e7a3c",
    text: "Minha equipe tinha 6 corretores e cada um trabalhava do jeito que queria. Com o Kelmor a gente padronizou o funil e o resultado apareceu em 45 dias. A taxa de visita para proposta subiu 40%. Hoje eu sei exatamente onde está cada lead.",
  },
  {
    initials: "MO",
    name: "Marcos Oliveira",
    role: "Dono de Imobiliária",
    city: "Campinas, SP",
    color: "#7c3aed",
    text: "Tentei planilha, sistema genérico, WhatsApp Business. Nada funciona para corretor de verdade. O Kelmor é diferente porque foi feito pensando no dia a dia de quem trabalha com imóvel. A curva de aprendizado é zero.",
  },
  {
    initials: "JL",
    name: "Juliana Lima",
    role: "Corretora Autônoma",
    city: "Brasília, DF",
    color: "#b45309",
    text: "O follow-up automático me salvou. Antes eu mandava mensagem quando lembrava. Agora o sistema me avisa quem está esfriando e eu entro em contato na hora certa. Minha taxa de retorno de leads aumentou muito.",
  },
  {
    initials: "FC",
    name: "Felipe Costa",
    role: "Corretor — Construtora",
    city: "Curitiba, PR",
    color: "#0e7a7a",
    text: "Trabalho com lançamentos e a gestão de lista de espera era um caos. O Kelmor organizou tudo em pipeline claro. Hoje eu sei quem está quente, quem está esperando proposta e quem eu preciso ligar agora.",
  },
  {
    initials: "CB",
    name: "Carla Batista",
    role: "Corretora Autônoma",
    city: "Belo Horizonte, MG",
    color: "#be185d",
    text: "Usava o WhatsApp para tudo e confundia conversa pessoal com cliente. Agora tenho histórico completo de cada lead, registro de visita e anotação de proposta. Parece que finalmente estou trabalhando como profissional.",
  },
];

const StarRow = () => (
  <span style={{ color: "#FBBF24", fontSize: 14, letterSpacing: 2 }}>★★★★★</span>
);

const TestimonialsSection = () => (
  <section id="depoimentos" style={{ background: "#f8f9fb", padding: "88px 20px" }}>
    <style>{`
      .dep-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }
      @media (max-width: 900px) {
        .dep-grid { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 560px) {
        .dep-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>

      <div style={{ textAlign: "center", marginBottom: 52 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
          DEPOIMENTOS
        </p>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.6rem)", fontWeight: 900, color: "#111", lineHeight: 1.15, marginBottom: 16 }}>
          Corretores que pararam de{" "}
          <span style={{ color: "#1452B0" }}>perder comissão</span>
        </h2>
        <p style={{ fontSize: 15, color: "#888", maxWidth: 520, margin: "0 auto" }}>
          Mais de 450 corretores e imobiliárias já organizaram seu processo comercial com o Kelmor.
        </p>
      </div>

      <div className="dep-grid">
        {testimonials.map((t) => (
          <div
            key={t.name}
            style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}
          >
            <StarRow />
            <p style={{ fontSize: 14, color: "#444", lineHeight: 1.75, margin: 0, flex: 1 }}>
              "{t.text}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 12, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
                {t.initials}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>{t.name}</div>
                <div style={{ fontSize: 12, color: "#888" }}>{t.role} · {t.city}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40, display: "flex", alignItems: "center", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
        {[
          { value: "4.9/5", label: "Avaliação média" },
          { value: "450+", label: "Corretores ativos" },
          { value: "98%", label: "Recomendam o Kelmor" },
        ].map((item) => (
          <div key={item.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: "#1452B0" }}>{item.value}</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>{item.label}</div>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default TestimonialsSection;
