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
  <section id="comparativo" className="py-16 sm:py-24 px-4">
    <div className="max-w-5xl mx-auto text-center">
      <span className="section-badge mb-6">ANTES × DEPOIS</span>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 leading-tight">
        O que está{" "}
        <span className="text-destructive relative inline-block">
          travando
        </span>{" "}
        suas vendas hoje
      </h2>
      <p className="text-muted-foreground text-sm sm:text-base mb-10 max-w-md mx-auto">
        A diferença entre fechar mais negócios e continuar perdendo tempo está no que você usa para se organizar.
      </p>

      <div className="flex flex-col md:grid md:grid-cols-2 gap-4 sm:gap-6 text-left">

        {/* Card — Sem o Kelmor */}
        <div className="relative rounded-2xl p-6 sm:p-8 bg-card overflow-hidden border border-destructive/20">
          {/* faixa decorativa top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-destructive/60 rounded-t-2xl" />

          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-destructive/15 flex items-center justify-center shrink-0">
              <span className="text-destructive text-sm font-black">✕</span>
            </div>
            <h3 className="text-destructive font-bold text-base sm:text-lg">
              Sem o Kelmor
            </h3>
          </div>

          <ul className="space-y-3 sm:space-y-4">
            {without.map((item) => (
              <li key={item} className="flex gap-3 items-start group">
                <div className="w-5 h-5 rounded-full bg-destructive/10 border border-destructive/25 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-destructive text-[10px] font-black">✕</span>
                </div>
                <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card — Com o Kelmor */}
        <div className="relative rounded-2xl p-6 sm:p-8 bg-card overflow-hidden border border-primary/20">
          {/* faixa decorativa top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary/70 rounded-t-2xl" />

          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
              <span className="text-primary text-sm font-black">✓</span>
            </div>
            <h3 className="text-primary font-bold text-base sm:text-lg">
              Com o Kelmor
            </h3>
          </div>

          <ul className="space-y-3 sm:space-y-4">
            {withCRM.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary text-[10px] font-black">✓</span>
                </div>
                <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Rodapé motivacional */}
      <p className="mt-8 text-xs sm:text-sm text-muted-foreground/60 italic">
        Mais de 200 corretores já pararam de perder negócios por desorganização.
      </p>
    </div>
  </section>
);

export default ComparisonSection;