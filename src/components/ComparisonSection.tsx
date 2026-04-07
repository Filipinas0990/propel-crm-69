const without = [
  "Anota contatos e informações em cadernos, planilhas e WhatsApp",
  "Se perde no acompanhamento dos leads",
  "Não tem clareza do que precisa fazer no dia",
  "Vive apagando incêndios em vez de focar nas vendas",
  "Começa a semana motivado, mas termina exausto e frustrado",
];

const withCRM = [
  "Organize todos os leads, imóveis, tarefas e propostas em um só lugar",
  "Tenha visão clara das suas metas, comissões e visitas da semana",
  "Use filtros inteligentes para saber quem contatar e quando agir",
  "Automatize seu progresso e ganhe tempo com fluxo que funciona",
  "Acesse de qualquer dispositivo, a qualquer momento — é sua plataforma",
];

const ComparisonSection = () => (
  <section id="comparativo" className="py-24 px-4">
    <div className="max-w-5xl mx-auto text-center">
      <span className="section-badge mb-6">ANTES × DEPOIS</span>
      <h2 className="text-3xl sm:text-4xl font-black mb-12">
        O que está <span className="text-destructive">travando</span> suas vendas hoje
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl p-8 text-left glow-border-red bg-card">
          <h3 className="text-destructive font-bold text-lg mb-6 flex items-center gap-2">
            ✕ Sem o ImovelPro
          </h3>
          <ul className="space-y-4">
            {without.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <span className="text-destructive mt-0.5 shrink-0">✕</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl p-8 text-left glow-border bg-card">
          <h3 className="text-primary font-bold text-lg mb-6 flex items-center gap-2">
            ✅ Com o ImovelPro
          </h3>
          <ul className="space-y-4">
            {withCRM.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <span className="text-primary mt-0.5 shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default ComparisonSection;
