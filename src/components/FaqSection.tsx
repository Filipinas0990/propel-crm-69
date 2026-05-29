import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  { q: "Preciso ter conhecimento técnico para usar?",    a: "Não. A kelmor foi feita para ser simples — você configura em minutos e nosso time te ajuda no que precisar." },
  { q: "Funciona com o WhatsApp que eu já uso?",         a: "Sim. Integramos com o seu número atual, sem você perder histórico nem ter que avisar nenhum contato." },
  { q: "Os dados ficam onde?",                           a: "Em nuvem brasileira, com criptografia em trânsito e em repouso, em conformidade com a LGPD." },
  { q: "Posso usar só um produto?",                      a: "Sim. Você escolhe os módulos que fazem sentido pro seu momento e adiciona o resto quando quiser." },
  { q: "Tem fidelidade ou multa?",                       a: "Não. Plano mensal sem fidelidade — você fica enquanto a kelmor entrega resultado." },
  { q: "Como funciona a IA no WhatsApp?",                a: "A kelmor IA atende, qualifica e agenda seguindo o seu tom. Ela aprende com seus diálogos e melhora a cada conversa." },
];

const FaqSection = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1452B0] mb-3">
            Perguntas frequentes
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#05091a] tracking-tight">
            Respostas diretas.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="rounded-2xl border overflow-hidden"
                style={{ borderColor: "rgba(5,9,26,0.08)", background: "#fafaf7" }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-semibold text-[#05091a]">{f.q}</span>
                  <Plus
                    className={`w-5 h-5 text-[#1452B0] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
                <div
                  className="grid transition-all duration-200"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[#2d3142]/75 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
