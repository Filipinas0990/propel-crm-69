const PricingSection = () => (
  <section id="preco" className="py-24 px-4">
    <div className="max-w-5xl mx-auto text-center">
      <span className="section-badge mb-6">PREÇO</span>
      <h2 className="text-3xl sm:text-4xl font-black mb-3">
        CRM para o corretor que quer{" "}
        <span className="text-primary">VENDER mais</span>
      </h2>
      <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
        Um painel pronto para uso que organiza seu funil, suas visitas e suas propostas, sem planilhas e sem mensalidade.
      </p>

      <div className="max-w-xl mx-auto rounded-xl p-6 glow-border bg-card text-center mb-10">
        <p className="font-bold text-sm mb-1">Essa oferta está disponível somente nestes dias:</p>
        <p className="text-primary text-xl font-bold">⏰ 6, 7 e 8 de março!</p>
        <p className="text-xs text-muted-foreground mt-1">Após esse período, o valor retorna ao preço normal.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 text-left">
        <div className="rounded-xl p-8 glow-border bg-card">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-destructive/20 text-destructive text-xs font-bold uppercase">Oferta por tempo limitado</span>
            <span className="text-primary text-xs font-semibold">● MAIS COMPLETO</span>
          </div>
          <h3 className="text-xl font-bold text-primary mb-2">ImovelPro, CRM Imobiliário</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Para corretores que querem parar de perder follow-up, ganhar clareza do pipeline e aumentar a taxa de fechamento com uma rotina comercial simples de executar.
          </p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { top: "MENOS", mid: "ESQUECIMENTO", bot: "Follow up e próximos passos sempre visíveis" },
              { top: "MAIS", mid: "CONTROLE", bot: "Leads, visitas, propostas e imóveis conectados" },
              { top: "MAIS", mid: "FECHAMENTO", bot: "Cadência clara para você não perder timing" },
            ].map((c) => (
              <div key={c.mid} className="rounded-lg p-3 bg-secondary/50 border border-border/50">
                <p className="text-[10px] text-muted-foreground uppercase">{c.top}</p>
                <p className="text-xs font-bold text-primary mb-1">{c.mid}</p>
                <p className="text-[11px] text-muted-foreground leading-tight">{c.bot}</p>
              </div>
            ))}
          </div>

          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Pipeline de leads por etapa, com histórico e status do contato</li>
            <li>• Gestão de imóveis, visitas e propostas em um único fluxo</li>
            <li>• Tarefas e lembretes para manter a cadência sem planilha</li>
          </ul>
        </div>

        <div className="rounded-xl p-8 glow-border bg-card">
          <p className="font-bold mb-1">Oferta de hoje</p>
          <p className="text-xs text-muted-foreground mb-3">Condição especial por tempo limitado</p>
          <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold mb-4">Economize R$ 200,00</span>

          <div className="flex items-baseline gap-6 mb-2 flex-wrap">
            <div>
              <p className="text-xs text-muted-foreground uppercase">Parcelado</p>
              <p className="text-sm text-muted-foreground">12x de <span className="text-3xl font-black text-foreground">R$10,03</span></p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase">Preço normal</p>
              <p className="text-sm text-muted-foreground line-through">R$ 297,00</p>
              <p className="font-bold">POR R$ 97,00 à vista</p>
            </div>
          </div>

          <div className="flex gap-2 my-4 flex-wrap">
            <span className="px-3 py-1 rounded-full border border-primary/30 text-primary text-xs">Sem juros no cartão</span>
            <span className="px-3 py-1 rounded-full border border-border text-xs">À vista R$ 97,00</span>
          </div>

          <p className="text-xs text-muted-foreground mb-4">
            Acesso vitalício, sem mensalidade. Use no dia a dia e tenha clareza do seu funil, das suas visitas e das suas propostas.
          </p>

          <div className="flex gap-4 text-xs text-muted-foreground mb-6 flex-wrap">
            <span>🔒 Compra segura</span>
            <span>⚡ Acesso imediato</span>
            <span>💬 Suporte no WhatsApp</span>
          </div>

          <a href="#" className="block w-full text-center py-4 rounded-xl bg-destructive text-destructive-foreground font-bold uppercase tracking-wide hover:opacity-90 transition-opacity">
            QUERO MEU CRM AGORA
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default PricingSection;
