const features = [
  { icon: "🎯", title: "Funil de Vendas Inteligente", desc: "Veja cada lead na etapa certa, com a próxima ação definida. Nunca mais perca oportunidades por esquecimento." },
  { icon: "📅", title: "Agenda Automática e Visual", desc: "O calendário integra tarefas, visitas e follow-ups para você acordar já sabendo onde agir e em quem focar." },
  { icon: "🏠", title: "Carteira de Imóveis", desc: "Todos os seus imóveis centralizados, com informações atualizadas, fotos e status de cada negociação." },
  { icon: "📄", title: "Propostas e Negociações", desc: "Gerencie propostas e negociações até o fechamento, com histórico completo de cada interação." },
  { icon: "💰", title: "Comissões e Metas", desc: "Veja suas comissões e metas de forma simples e transparente. Sem planilha, sem fórmula." },
  { icon: "📊", title: "Métricas Simples e Poderosas", desc: "Acompanhe carteira, comissões, conversão e metas de forma visual e objetiva." },
];

const FeaturesSection = () => (
  <section id="funcionalidades" className="py-24 px-4">
    <div className="max-w-6xl mx-auto text-center">
      <span className="section-badge mb-6">FUNCIONALIDADES</span>
      <h2 className="text-3xl sm:text-4xl font-black mb-3">
        Feito para corretores que querem <span className="text-primary">resultado</span>
      </h2>
      <p className="text-muted-foreground mb-12 max-w-lg mx-auto">
        Você só preenche suas informações e começa a usar. Sem aprender sistemas complexos.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl p-6 text-left glow-border bg-card hover:border-primary/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-lg mb-4">
              {f.icon}
            </div>
            <h3 className="font-bold mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
