import { Clock, FileSpreadsheet, MessageCircleOff, UserX, TrendingDown, BarChart2 } from "lucide-react";

const pains = [
  { icon: Clock,           title: "Lead que esfria em minutos",   desc: "Você responde em 2 horas, o concorrente respondeu em 2 minutos." },
  { icon: FileSpreadsheet, title: "Planilha que ninguém atualiza", desc: "Informação espalhada, follow-up esquecido, oportunidade perdida." },
  { icon: MessageCircleOff,title: "WhatsApp virou caos",           desc: "Centenas de conversas misturadas, sem histórico organizado." },
  { icon: UserX,           title: "Lead sumiu sem aviso",          desc: "Você esqueceu de retornar e ele já fechou com o concorrente." },
  { icon: TrendingDown,    title: "Sem visão do funil",            desc: "Você não sabe quantos leads estão em cada etapa nem por que perdeu." },
  { icon: BarChart2,       title: "Sem dados, sem decisão",        desc: "Sem métricas claras, você opera no escuro e repete os mesmos erros." },
];

const ProblemSection = () => (
  <section className="relative py-24 md:py-32" style={{ background: "#fafafa" }}>
    <div className="mx-auto max-w-7xl px-6">
      <div className="max-w-3xl mb-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#1452B0] mb-3">
          O problema
        </p>
        <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-[#05091a] tracking-tight leading-[1.05]">
          Enquanto você responde um lead,
          <br />
          <span className="text-[#2d3142]/60">outro já esfriou.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pains.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className="p-7 rounded-2xl bg-white border border-[#05091a]/5 hover:border-[#05091a]/15 transition-colors"
            >
              <span className="grid place-items-center w-10 h-10 rounded-lg bg-[#05091a]/5 mb-5">
                <Icon className="w-5 h-5 text-[#2d3142]" strokeWidth={2} />
              </span>
              <h3 className="font-semibold text-lg text-[#05091a] mb-2">{p.title}</h3>
              <p className="text-sm text-[#2d3142]/70 leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProblemSection;
