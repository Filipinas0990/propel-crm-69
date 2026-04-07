const PricingSection = () => (
  <section id="preco" className="py-16 px-4">
    <div className="max-w-5xl mx-auto text-center">
      <span className="section-badge mb-6">PREÇO</span>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 leading-tight">
        TECNOLOGIA para o corretor que quer{" "}
        <span className="text-primary">VENDER mais</span>
      </h2>
      <p className="text-muted-foreground text-sm sm:text-base mb-8 max-w-lg mx-auto">
        Um painel pronto para uso que organiza seu funil, suas visitas e suas propostas, sem planilhas e sem mensalidade.
      </p>


      <div className="max-w-xl mx-auto rounded-xl p-5 glow-border bg-card text-center mb-8">
        <p className="font-bold text-sm mb-1">Essa oferta está disponível somente nestes dias:</p>
        <p className="text-primary text-lg sm:text-xl font-bold">⏰ 6, 7 e 8 de março!</p>
        <p className="text-xs text-muted-foreground mt-1">Após esse período, o valor retorna ao preço normal.</p>
      </div>


      <div className="flex flex-col md:grid md:grid-cols-2 gap-5 text-left">


        <div className="rounded-xl p-6 sm:p-8 glow-border bg-card">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-destructive/20 text-destructive text-xs font-bold uppercase">
              Oferta por tempo limitado
            </span>
            <span className="text-primary text-xs font-semibold">● MAIS COMPLETO</span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-primary mb-2">Kelmor, CRM Imobiliário</h3>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            Para corretores que querem parar de perder follow-up, ganhar clareza do pipeline e aumentar a taxa de fechamento com uma rotina comercial simples de executar.
          </p>


          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
            {[
              { top: "MENOS", mid: "ESQUECIMENTO", bot: "Follow up e próximos passos sempre visíveis" },
              { top: "MAIS", mid: "CONTROLE", bot: "Leads, visitas, propostas e imóveis conectados" },
              { top: "MAIS", mid: "FECHAMENTO", bot: "Cadência clara para você não perder timing" },
            ].map((c) => (
              <div key={c.mid} className="rounded-lg p-2 sm:p-3 bg-secondary/50 border border-border/50">
                <p className="text-[9px] sm:text-[10px] text-muted-foreground uppercase leading-tight">{c.top}</p>
                <p className="text-[10px] sm:text-xs font-bold text-primary my-0.5">{c.mid}</p>
                <p className="text-[10px] sm:text-[11px] text-muted-foreground leading-tight">{c.bot}</p>
              </div>
            ))}
          </div>


          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {[
              "Pipeline de leads por etapa, com histórico e status do contato",
              "Gestão de imóveis, visitas e propostas em um único fluxo",
              "Tarefas e lembretes para manter a cadência sem planilha",
              "Controle de comissões e parceiros com visão do que entra",
              "Painel simples e visual, pensado para uso diário",
            ].map((item) => (
              <li key={item} className="flex gap-2 items-start">
                <span className="text-primary mt-0.5 shrink-0">●</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>


        <div className="rounded-xl p-6 sm:p-8 glow-border bg-card">
          <p className="font-bold text-base mb-0.5">Oferta de hoje</p>
          <p className="text-xs text-muted-foreground mb-3">Condição especial por tempo limitado</p>

          <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold mb-5">
            Economize R$ 200,00
          </span>


          <div className="rounded-lg p-4 bg-secondary/40 border border-border/50 mb-4">
            <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground uppercase mb-2 tracking-wide">
              <span>SOMENTE ESSA SEMANA</span>
              <span>Preço normal</span>
            </div>
            <div className="flex flex-wrap justify-between items-end gap-2">
              <p className="text-sm text-muted-foreground">

                <span className="text-2xl sm:text-3xl font-black text-foreground">R$ 180,00</span>
              </p>
              <div className="text-right">
                <p className="text-sm text-muted-foreground line-through">R$ 297,00</p>
                <p className="font-bold text-sm">POR R$ 180,00 à vista</p>
              </div>
            </div>
          </div>


          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 rounded-full border border-primary/30 text-primary text-xs">
              Sem juros no cartão
            </span>
            <span className="px-3 py-1 rounded-full border border-border text-xs">
              À vista R$ 97,00
            </span>
          </div>

          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            Acesso vitalício, sem mensalidade. Use no dia a dia e tenha clareza do seu funil, das suas visitas e das suas propostas.
          </p>


          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-6">
            <span>🔒 Compra segura</span>
            <span>⚡ Acesso imediato</span>
            <span>💬 Suporte no WhatsApp</span>
          </div>

          {/* CTA principal */}
          <a
            href="#"
            className="block w-full text-center py-4 rounded-xl bg-destructive text-destructive-foreground font-bold uppercase tracking-wide text-sm sm:text-base hover:opacity-90 active:scale-95 transition-all mb-6"
          >
            QUERO MEU CRM AGORA
          </a>

          {/* Resumo de preços */}
          <div className="border-t border-border/50 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Preço normal</span>
              <span className="line-through">R$ 297,00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Hoje</span>

            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">À vista</span>
              <span className="font-semibold">R$ 180,00</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default PricingSection;