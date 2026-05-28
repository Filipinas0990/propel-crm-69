import { useState } from "react";

const faqs = [
  {
    q: "O que é o Kelmor?",
    a: "O Kelmor é um sistema feito do zero para corretores e imobiliárias brasileiras. Ele organiza seus leads, registra o histórico de cada conversa, agenda visitas, controla comissões e automatiza o follow-up — tudo em um só lugar. Sem Notion, sem planilha, sem WhatsApp misturado com vida pessoal."
  },
  {
    q: "Sou corretor autônomo. Funciona para mim ou só para imobiliárias?",
    a: "Funciona perfeitamente para corretor solo. Você tem um painel individual com todos os seus leads, visitas, propostas e comissões. O sistema é pensado para o dia a dia do corretor que trabalha sozinho e precisa de organização sem precisar de equipe para operar."
  },
  {
    q: "Posso usar no celular entre uma visita e outra?",
    a: "Sim! A plataforma é 100% responsiva — funciona perfeitamente no celular, tablet e computador. Você registra a conversa logo após a visita, agenda o follow-up e manda o WhatsApp de confirmação sem precisar abrir o notebook."
  },
  {
    q: "Como funciona o follow-up automático?",
    a: "O sistema identifica os leads que estão sem contato há mais de X dias, te avisa e pode enviar uma mensagem automática de retomada pelo WhatsApp. Você define a cadência — primeiro contato, pós-visita, pós-proposta — e o sistema executa. Zero lead esquecido."
  },
  {
    q: "Vocês ajudam na configuração inicial?",
    a: "Sim. Após o acesso você recebe uma trilha de implementação em vídeo específica para corretores e suporte direto via WhatsApp. Você configura o funil do jeito que funciona para o seu produto (lançamento, locação, venda) e começa a operar em menos de 48h."
  },
  {
    q: "Meus dados de clientes ficam seguros?",
    a: "Sim. Utilizamos criptografia de ponta e servidores seguros para garantir que seus leads, histórico de negociações e dados de clientes fiquem protegidos. Seus clientes são seus — e ficam com você."
  },
];

const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" style={{ background: "#f8f8f8", padding: "88px 20px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
            FAQ
          </p>
          <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.6rem)", fontWeight: 900, color: "#111", lineHeight: 1.15 }}>
            Ainda com <span style={{ color: "#1452B0" }}>dúvida?</span>
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((f, i) => (
            <div
              key={i}
              style={{ background: "#fff", border: `1.5px solid ${openIdx === i ? "rgba(20,82,176,0.25)" : "rgba(0,0,0,0.07)"}`, borderRadius: 14, overflow: "hidden", transition: "border-color 0.2s" }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", background: "transparent", border: "none", cursor: "pointer", textAlign: "left", gap: 16 }}
              >
                <span style={{ fontSize: 15, fontWeight: 700, color: "#111", lineHeight: 1.4 }}>{f.q}</span>
                <span style={{ color: "#1452B0", fontSize: 22, flexShrink: 0, transition: "transform 0.2s", display: "inline-block", transform: openIdx === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
              </button>
              {openIdx === i && (
                <div style={{ padding: "0 24px 20px", fontSize: 15, color: "#555", lineHeight: 1.75 }}>
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FaqSection;
