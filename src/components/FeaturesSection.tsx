const features = [
  {
    icon: "🎯",
    tag: "VENDAS",
    title: "Funil de Vendas Inteligente",
    desc: "Veja cada lead na etapa certa, com a próxima ação definida. Nunca mais perca oportunidades por esquecimento.",
    color: "text-primary border-primary/20 bg-primary/5",
  },
  {
    icon: "📅",
    tag: "AGENDA",
    title: "Agenda Automática e Visual",
    desc: "O calendário integra tarefas, visitas e follow-ups para você acordar já sabendo onde agir e em quem focar.",
    color: "text-blue-400 border-blue-400/20 bg-blue-400/5",
  },
  {
    icon: "🏠",
    tag: "IMÓVEIS",
    title: "Carteira de Imóveis",
    desc: "Todos os seus imóveis centralizados, com informações atualizadas, fotos e status de cada negociação.",
    color: "text-amber-400 border-amber-400/20 bg-amber-400/5",
  },
  {
    icon: "📄",
    tag: "NEGOCIAÇÃO",
    title: "Propostas e Negociações",
    desc: "Gerencie propostas e negociações até o fechamento, com histórico completo de cada interação.",
    color: "text-purple-400 border-purple-400/20 bg-purple-400/5",
  },
  {
    icon: "💰",
    tag: "FINANCEIRO",
    title: "Comissões e Metas",
    desc: "Veja suas comissões e metas de forma simples e transparente. Sem planilha, sem fórmula.",
    color: "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  },
  {
    icon: "📊",
    tag: "MÉTRICAS",
    title: "Métricas Simples e Poderosas",
    desc: "Acompanhe carteira, comissões, conversão e metas de forma visual e objetiva.",
    color: "text-cyan-400 border-cyan-400/20 bg-cyan-400/5",
  },
];

const whatsappFeatures = [
  {
    icon: "🔁",
    title: "Automação de Follow-ups",
    desc: "Sequências automáticas de mensagens que mantêm o lead quente sem você precisar lembrar de nada.",
  },
  {
    icon: "🚀",
    title: "Disparo Diário de 10 Conversas",
    desc: "Todo dia o sistema seleciona os 10 leads mais quentes e te lembra de entrar em contato. Foco máximo.",
  },
  {
    icon: "💬",
    title: "WhatsApp Conectado",
    desc: "Integre seu WhatsApp direto no CRM. Histórico de conversa dentro do perfil de cada lead.",
  },
  {
    icon: "📲",
    title: "Fluxo de Mensagens",
    desc: "Crie fluxos personalizados de mensagens para cada etapa do funil. Do primeiro contato ao fechamento.",
  },
  {
    icon: "🗓️",
    title: "Agendamento de Visitas",
    desc: "Agende visitas direto pelo WhatsApp com confirmação automática e lembrete para o cliente.",
  },
];

const FeaturesSection = () => (
  <section id="funcionalidades" className="py-16 sm:py-24 px-4">
    <div className="max-w-6xl mx-auto text-center">
      <span className="section-badge mb-6">FUNCIONALIDADES</span>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 leading-tight">
        Feito para corretores que querem{" "}
        <span className="text-primary">resultado</span>
      </h2>
      <p className="text-muted-foreground text-sm sm:text-base mb-10 sm:mb-14 max-w-lg mx-auto">
        Você só preenche suas informações e começa a usar. Sem aprender sistemas complexos.
      </p>

      {/* Grid principal */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-14 sm:mb-20">
        {features.map((f) => (
          <div
            key={f.title}
            className={`rounded-2xl p-5 sm:p-6 text-left border ${f.color} bg-card hover:scale-[1.02] transition-transform duration-200`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-secondary flex items-center justify-center text-xl shrink-0">
                {f.icon}
              </div>
              <span className={`text-[10px] font-bold tracking-widest px-2 py-0.5 rounded-full border ${f.color}`}>
                {f.tag}
              </span>
            </div>
            <h3 className="font-bold text-sm sm:text-base mb-2">{f.title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Bloco WhatsApp */}
      <div className="relative rounded-2xl overflow-hidden border border-primary/20 bg-card">
        {/* faixa decorativa */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />

        <div className="p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center mb-2">
            <span className="text-3xl">💬</span>
            <h3 className="text-xl sm:text-2xl font-black text-primary">
              WhatsApp no coração do CRM
            </h3>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Pare de alternar entre apps. Tudo que você precisa para fechar no WhatsApp está aqui dentro.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            {whatsappFeatures.map((f) => (
              <div
                key={f.title}
                className="rounded-xl p-4 sm:p-5 bg-secondary/40 border border-primary/10 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{f.icon}</span>
                  <h4 className="font-bold text-sm text-primary">{f.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}

            {/* Card destaque — CTA */}
            <div className="rounded-xl p-4 sm:p-5 bg-primary/10 border border-primary/30 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
              <p className="text-sm font-bold text-primary mb-2">
                Pronto para fechar mais com menos esforço?
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                Tudo integrado, sem precisar de outro app.
              </p>
              <a
                href="#preco"
                className="inline-block text-center py-2.5 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wide hover:opacity-90 active:scale-95 transition-all"
              >
                Quero começar agora →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FeaturesSection;