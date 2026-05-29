import { Wallet, MessageCircle, Zap, Bot, Send, BarChart3 } from "lucide-react";

const items = [
  {
    icon: Wallet,
    title: "Controle financeiro",
    desc: <>Acompanhe <b>receita, contratos e recebíveis</b> em um só lugar, com relatórios claros e exportáveis.</>,
    visual: "finance",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp conectado",
    desc: <>Seu número oficial integrado ao sistema. <b>Toda conversa</b> com lead fica registrada no histórico do contato.</>,
    visual: "whatsapp",
  },
  {
    icon: Zap,
    title: "Automação de mensagens",
    desc: <>Crie fluxos de <b>follow-up automático</b> que respondem visitas, lembram do produto e reaquecem leads frios.</>,
    visual: "automation",
  },
  {
    icon: Bot,
    title: "Atendimento com IA",
    desc: <>Uma <b>SDR virtual 24h</b> qualifica leads, agenda visitas e só passa pra você quem está pronto pra comprar.</>,
    visual: "ai",
  },
  {
    icon: Send,
    title: "Disparo de mensagens",
    desc: <>Envie <b>campanhas segmentadas</b> para a base certa de clientes sem cair em spam.</>,
    visual: "broadcast",
  },
  {
    icon: BarChart3,
    title: "Relatórios e métricas",
    desc: <>Veja origem dos leads, taxa de conversão e desempenho do time com <b>dashboards em tempo real</b>.</>,
    visual: "metrics",
  },
];

function Visual({ kind }: { kind: string }) {
  switch (kind) {
    case "finance":
      return (
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="w-full max-w-[260px] rounded-xl bg-white shadow-[0_10px_30px_rgba(5,9,26,0.08)] p-4 border border-[#05091a]/5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-[#2d3142]/60 uppercase tracking-wider">Receita</span>
              <span className="text-[10px] font-semibold text-[#059669] bg-[#059669]/10 px-2 py-0.5 rounded-full">+12%</span>
            </div>
            <div className="mt-2 font-display font-bold text-2xl text-[#05091a]">R$ 84.320</div>
            <div className="mt-3 flex items-end gap-1 h-10">
              {[40, 65, 50, 80, 55, 90, 70].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 5 ? "#1452B0" : "#dbe7ff" }} />
              ))}
            </div>
          </div>
        </div>
      );
    case "whatsapp":
      return (
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="w-full max-w-[260px] rounded-xl bg-white shadow-[0_10px_30px_rgba(5,9,26,0.08)] p-3 border border-[#05091a]/5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center w-7 h-7 rounded-full bg-[#25D366]/15">
                <MessageCircle className="w-3.5 h-3.5 text-[#059669]" />
              </span>
              <div className="flex-1">
                <div className="text-[11px] font-semibold text-[#05091a]">Mariana — Lead novo</div>
                <div className="text-[10px] text-[#2d3142]/60">online agora</div>
              </div>
            </div>
            <div className="bg-[#f5f3ee] rounded-lg px-2.5 py-1.5 text-[11px] text-[#05091a] w-fit max-w-[80%]">
              Quero saber mais sobre o produto
            </div>
            <div className="ml-auto bg-[#1452B0] text-white rounded-lg px-2.5 py-1.5 text-[11px] w-fit max-w-[80%]">
              Posso te ligar amanhã às 15h?
            </div>
          </div>
        </div>
      );
    case "automation":
      return (
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="w-full max-w-[260px] space-y-2">
            {["Primeiro contato", "Aguardar 24h", "Enviar follow-up", "Lead respondeu ✓"].map((s, i) => (
              <div key={s} className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-[#05091a]/5 shadow-sm">
                <span className="w-5 h-5 rounded-md grid place-items-center text-[10px] font-bold" style={{ background: i === 3 ? "#1452B0" : "#dbe7ff", color: i === 3 ? "white" : "#1452B0" }}>
                  {i + 1}
                </span>
                <span className="text-[11px] text-[#05091a]">{s}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "ai":
      return (
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="relative">
            <div className="grid place-items-center w-20 h-20 rounded-2xl" style={{ background: "linear-gradient(135deg, #1452B0, #6366f1)", boxShadow: "0 20px 50px rgba(20,82,176,0.4)" }}>
              <Bot className="w-9 h-9 text-white" strokeWidth={2} />
            </div>
            <div className="absolute -inset-4 rounded-3xl border border-[#1452B0]/20 animate-pulse" />
            <div className="absolute -right-16 top-1 bg-white rounded-lg px-2.5 py-1.5 text-[10px] font-semibold text-[#05091a] shadow-md border border-[#05091a]/5">Lead quente 🔥</div>
            <div className="absolute -left-14 bottom-1 bg-white rounded-lg px-2.5 py-1.5 text-[10px] font-semibold text-[#05091a] shadow-md border border-[#05091a]/5">Agendado ✓</div>
          </div>
        </div>
      );
    case "broadcast":
      return (
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="relative w-full max-w-[260px] h-32">
            <div className="absolute left-1/2 top-2 -translate-x-1/2 grid place-items-center w-10 h-10 rounded-full bg-[#1452B0] text-white shadow-lg">
              <Send className="w-4 h-4" />
            </div>
            {[{ x: "10%", y: "70%", label: "1.2k" }, { x: "50%", y: "85%", label: "Campanha" }, { x: "85%", y: "70%", label: "3 segmentos" }].map((b) => (
              <div key={b.label} className="absolute bg-white rounded-full px-2.5 py-1 text-[10px] font-semibold text-[#05091a] shadow-md border border-[#05091a]/5 -translate-x-1/2" style={{ left: b.x, top: b.y }}>
                {b.label}
              </div>
            ))}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 260 128" fill="none">
              <path d="M130 18 L40 90"  stroke="#1452B0" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
              <path d="M130 18 L130 108" stroke="#1452B0" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
              <path d="M130 18 L220 90" stroke="#1452B0" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            </svg>
          </div>
        </div>
      );
    case "metrics":
      return (
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="w-full max-w-[260px] rounded-xl bg-white shadow-[0_10px_30px_rgba(5,9,26,0.08)] p-4 border border-[#05091a]/5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-[10px] text-[#2d3142]/60">Conversão</div>
                <div className="font-display font-bold text-xl text-[#05091a]">7,41%</div>
              </div>
              <div>
                <div className="text-[10px] text-[#2d3142]/60">Leads</div>
                <div className="font-display font-bold text-xl text-[#1452B0]">+1.294</div>
              </div>
            </div>
            <svg className="mt-3 w-full h-10" viewBox="0 0 200 40" fill="none">
              <path d="M0 30 L30 25 L60 28 L90 15 L120 18 L150 8 L200 10" stroke="#1452B0" strokeWidth="2" fill="none" />
              <path d="M0 30 L30 25 L60 28 L90 15 L120 18 L150 8 L200 10 L200 40 L0 40 Z" fill="url(#g2)" opacity="0.2" />
              <defs>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="40">
                  <stop offset="0%" stopColor="#1452B0" />
                  <stop offset="100%" stopColor="#1452B0" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      );
    default:
      return null;
  }
}

const CapabilitiesSection = () => (
  <section className="relative py-24 md:py-32" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, #eef3ff 0%, #ffffff 60%)" }}>
    <div className="mx-auto max-w-7xl px-6">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1452B0] mb-4">
          Conheça a kelmor
        </p>
        <h2 className="font-display font-bold text-4xl md:text-6xl text-[#05091a] tracking-tight leading-[1.05]">
          Tudo o que seu negócio precisa
          <br />
          <span style={{ background: "linear-gradient(135deg, #1452B0, #3b82f6 60%, #6366f1)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            do primeiro contato ao contrato
          </span>
        </h2>
        <div className="mt-5 inline-flex items-center gap-2 text-sm text-[#2d3142]/70">
          <span className="grid place-items-center w-5 h-5 rounded-full bg-[#1452B0]/10">
            <Zap className="w-3 h-3 text-[#1452B0]" fill="#1452B0" />
          </span>
          Pronta para LGPD
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="group relative rounded-3xl border border-[#05091a]/5 p-7 transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(20,82,176,0.12)]"
              style={{ background: "#f3f5fb" }}
            >
              <div className="relative h-44 mb-6 rounded-2xl overflow-hidden" style={{ background: "linear-gradient(to bottom, #fff, rgba(238,243,255,0.4))" }}>
                <Visual kind={item.visual} />
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="grid place-items-center w-8 h-8 rounded-lg" style={{ background: "linear-gradient(135deg, rgba(20,82,176,0.15), rgba(99,102,241,0.08))" }}>
                  <Icon className="w-4 h-4 text-[#1452B0]" strokeWidth={2.2} />
                </span>
                <h3 className="font-display font-bold text-xl text-[#05091a]">{item.title}</h3>
              </div>
              <p className="text-sm text-[#2d3142]/75 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default CapabilitiesSection;
