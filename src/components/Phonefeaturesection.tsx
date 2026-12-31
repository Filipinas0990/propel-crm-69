import { openWhatsApp, siteMessages } from "@/components/home/contact";


// ─── Phone Mock ───────────────────────────────────────────────────────────────
const PhoneMock = () => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
    <style>{`
      @keyframes phoneFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-12px); }
      }
      .phone-float { animation: phoneFloat 3.5s ease-in-out infinite; }
    `}</style>
    <div className="phone-float" style={{ width: 200, maxWidth: "80vw" }}>
      <svg viewBox="0 0 180 340" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", filter: "drop-shadow(0 24px 48px rgba(20,82,176,0.3))" }}>
        <ellipse cx="90" cy="336" rx="50" ry="6" fill="#1452B0" opacity="0.15" />
        <rect x="4" y="4" width="172" height="332" rx="24" fill="#0a0a0a" stroke="#1452B0" strokeWidth="1.5" />
        <rect x="10" y="10" width="160" height="320" rx="20" fill="#111" />
        <rect x="62" y="14" width="56" height="10" rx="5" fill="#0a0a0a" />
        <rect x="10" y="28" width="160" height="32" rx="4" fill="#0a2d6e" />
        <circle cx="32" cy="44" r="10" fill="#0d3a8a" stroke="#1452B0" strokeWidth="0.8" />
        <text x="28" y="48" fontSize="10">🏠</text>
        <text x="48" y="42" fontSize="8" fill="#fff" fontWeight="bold">Kelmor</text>
        <text x="48" y="52" fontSize="6" fill="#93b4ef">● online</text>
        <rect x="16" y="68" width="100" height="28" rx="8" fill="#1e1e1e" stroke="#333" strokeWidth="0.5" />
        <text x="24" y="80" fontSize="6.5" fill="#ccc">Oi! Vi o ap. na Rua das Flores.</text>
        <text x="24" y="90" fontSize="6.5" fill="#ccc">Ainda disponível?</text>
        <rect x="54" y="104" width="106" height="22" rx="8" fill="#0a2d6e" />
        <text x="62" y="119" fontSize="6.5" fill="#fff">Sim! Posso te mostrar 😊</text>
        <rect x="16" y="134" width="90" height="22" rx="8" fill="#1e1e1e" stroke="#333" strokeWidth="0.5" />
        <text x="24" y="149" fontSize="6.5" fill="#ccc">Que horas podemos ver?</text>
        <rect x="34" y="164" width="126" height="34" rx="8" fill="#0a2d6e" />
        <text x="42" y="176" fontSize="6.5" fill="#fff">Sábado às 10h! Já reservei</text>
        <text x="42" y="186" fontSize="6.5" fill="#fff">para você ✓</text>
        <rect x="42" y="196" width="72" height="12" rx="4" fill="#071a42" stroke="#1452B0" strokeWidth="0.6" />
        <text x="48" y="205" fontSize="5.5" fill="#1452B0">⚡ Follow-up automático</text>
        <rect x="16" y="216" width="80" height="22" rx="8" fill="#1e1e1e" stroke="#333" strokeWidth="0.5" />
        <text x="24" y="231" fontSize="6.5" fill="#ccc">Perfeito! Combinado 🙌</text>
        <rect x="14" y="298" width="152" height="24" rx="12" fill="#1a1a1a" stroke="#333" strokeWidth="0.5" />
        <text x="26" y="313" fontSize="6.5" fill="#555">Mensagem...</text>
        <circle cx="154" cy="310" r="9" fill="#1452B0" />
        <path d="M150 310 L156 310 M153 307 L156 310 L153 313" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </div>
);

// ─── Phone Feature Section ────────────────────────────────────────────────────
const PhoneFeatureSection = () => {

  return (
    <>
      <style>{`
        .qual-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 48px;
        }
        .phone-flex {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 56px;
          flex-wrap: wrap;
        }
        .mini-feat-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          flex: 1;
          min-width: 280px;
        }
        @media (max-width: 700px) {
          .qual-grid { grid-template-columns: 1fr !important; }
          .phone-flex { flex-direction: column !important; gap: 32px !important; }
          .mini-feat-grid { min-width: unset !important; width: 100% !important; }
        }
        @media (max-width: 440px) {
          .mini-feat-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Qualification Section */}
      <section style={{ background: "#f8f8f8", padding: "88px 20px 64px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>

          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
              PRA SER DIRETO
            </p>
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.6rem)", fontWeight: 900, color: "#111", lineHeight: 1.15, marginBottom: 16 }}>
              Essa reunião <span style={{ color: "#1452B0" }}>não é pra qualquer um.</span>
            </h2>
            <p style={{ fontSize: 16, color: "#666", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              A gente prefere te dizer "não" agora do que perder o tempo de todo mundo. Leia com sinceridade:
            </p>
          </div>

          <div className="qual-grid">

            {/* É pra você */}
            <div style={{ background: "#fff", border: "1.5px solid rgba(20,82,176,0.2)", borderRadius: 16, padding: "24px 24px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.2)", borderRadius: 999, marginBottom: 20 }}>
                <span style={{ color: "#1452B0", fontWeight: 700, fontSize: 14 }}>✓</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.06em" }}>É PRA VOCÊ SE</span>
              </div>
              {[
                "Você fatura R$5k+/mês em comissão de forma consistente",
                "Você reconhece pelo menos 3 problemas da lista acima",
                "Você está disposto a implementar, não só ouvir teoria",
                "Você quer escalar sem precisar ser o único que fecha",
                "Você sabe que vai precisar mudar processo, não só ferramenta",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12 }}>
                  <span style={{ color: "#1452B0", fontWeight: 700, fontSize: 15, flexShrink: 0, marginTop: 1 }}>✓</span>
                  <span style={{ fontSize: 14, color: "#444", lineHeight: 1.55 }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Não é pra você */}
            <div style={{ background: "#fff", border: "1.5px solid rgba(239,68,68,0.15)", borderRadius: 16, padding: "24px 24px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 999, marginBottom: 20 }}>
                <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 14 }}>✕</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#ef4444", letterSpacing: "0.06em" }}>NÃO É PRA VOCÊ SE</span>
              </div>
              {[
                "Você acha que um app diferente vai resolver sozinho",
                "Você espera que alguém faça a implementação por você",
                "Você não tem certeza se quer manter o negócio em 2 anos",
                "Você fatura menos de R$3k mensais (volte em 3 meses)",
                "Você quer uma reunião só de curiosidade, sem agir depois",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12 }}>
                  <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 15, flexShrink: 0, marginTop: 1 }}>✕</span>
                  <span style={{ fontSize: 14, color: "#444", lineHeight: 1.55 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p style={{ textAlign: "center", fontSize: 15, color: "#666", marginBottom: 20 }}>
            Se você se reconheceu na coluna da esquerda:
          </p>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={() => openWhatsApp(siteMessages.imobiliarias)}
              style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "17px 40px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 32px rgba(20,82,176,0.35)", letterSpacing: "0.01em", transition: "all 0.2s", width: "auto", maxWidth: "100%" }}
            >
              📅 Agendar demonstração gratuita
            </button>
          </div>

        </div>
      </section>

      {/* Phone + Features Section */}
      <section style={{ background: "#0a0a0a", padding: "88px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
              AUTOMAÇÃO PARA CORRETOR
            </p>
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.6rem)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: 16 }}>
              Converta mais visitas em{" "}
              <span style={{ color: "#1452B0" }}>fechamentos reais</span>
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
              O sistema trabalha por você entre uma visita e outra — para o lead não esfriar e a comissão não ir para o concorrente.
            </p>
          </div>

          <div className="phone-flex">
            <div style={{ flexShrink: 0 }}>
              <PhoneMock />
            </div>
            <div className="mini-feat-grid">
              {[
                { icon: "🔁", title: "Follow-up Automático", desc: "Sequências de mensagens que mantêm o lead quente após a visita, sem você precisar lembrar de nada." },
                { icon: "🚀", title: "Top 10 Leads do Dia", desc: "Todo dia o sistema seleciona os leads mais quentes e lembra o corretor de entrar em contato na hora certa." },
                { icon: "💬", title: "WhatsApp Integrado", desc: "Histórico de cada conversa dentro do perfil do lead — do primeiro contato até o fechamento da proposta." },
                { icon: "📅", title: "Confirmação de Visita", desc: "Confirmação automática por WhatsApp antes de cada visita. Menos furo de agenda, mais visita que converte." },
              ].map((card) => (
                <div key={card.title} style={{ background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "20px", transition: "border-color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(20,82,176,0.35)"}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"}
                >
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{card.icon}</div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{card.title}</h3>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: 0 }}>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default PhoneFeatureSection;
