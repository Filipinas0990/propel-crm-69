import { useState } from "react";

const faqs = [
  { q: "O que é o ImovelPro?", a: "O ImovelPro é um CRM completo feito especialmente para corretores de imóveis brasileiros. Ele organiza seus leads, visitas, propostas, comissões e tarefas em um só lugar." },
  { q: "Preciso de conta no Notion ou outra plataforma?", a: "Não! O ImovelPro é uma plataforma própria, 100% independente. Você não precisa de Notion, Google Sheets ou qualquer outra ferramenta." },
  { q: "Posso acessar pelo celular?", a: "Sim! A plataforma é totalmente responsiva e funciona perfeitamente no celular, tablet e computador." },
  { q: "Vocês ensinam a usar?", a: "Sim! Após a compra você recebe acesso a uma trilha de implementação em vídeo e suporte via WhatsApp 24/7." },
  { q: "Dá para usar em parceria com outro corretor?", a: "Sim, a plataforma permite que você organize seus leads e imóveis individualmente, e no futuro teremos funcionalidades de equipe." },
  { q: "Meus dados ficam seguros?", a: "Sim! Utilizamos criptografia e servidores seguros para garantir que todas as suas informações fiquem protegidas." },
];

const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <span className="section-badge mb-6">FAQ</span>
        <h2 className="text-3xl sm:text-4xl font-black mb-12">
          Ainda com <span className="text-primary">dúvida?</span>
        </h2>

        <div className="space-y-3 text-left">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-xl glow-border bg-card overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-bold text-sm">{f.q}</span>
                <span className="text-primary text-xl shrink-0 ml-4">{openIdx === i ? "−" : "+"}</span>
              </button>
              {openIdx === i && (
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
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
