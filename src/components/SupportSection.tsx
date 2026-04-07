const steps = [
  { n: "1", title: "Trilha de implementação na área de membros", desc: "Vídeos curtos e práticos mostrando como configurar cada área do sistema sem complicação." },
  { n: "2", title: "Passo a passo das seções principais", desc: "Você aprende o essencial de Leads, Imóveis, Visitas, Propostas, Tarefas e Comissões para começar a usar no mesmo dia." },
  { n: "3", title: "Suporte no WhatsApp 24/7", desc: "Se travar em qualquer etapa, chama no WhatsApp. Você recebe orientação para resolver rápido e seguir operando." },
];

const SupportSection = () => (
  <section className="py-24 px-4">
    <div className="max-w-4xl mx-auto rounded-2xl p-8 sm:p-12 glow-border bg-card text-center">
      <span className="section-badge mb-6">SUPORTE</span>
      <h2 className="text-3xl sm:text-4xl font-black mb-3">Suporte e Implementação</h2>
      <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-sm">
        Após a compra, você recebe acesso à área de membros com a trilha de implementação em vídeo e suporte no WhatsApp.
      </p>

      <div className="space-y-8 text-left max-w-md mx-auto">
        {steps.map((s) => (
          <div key={s.n} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
              {s.n}
            </div>
            <div>
              <h3 className="font-bold mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <a href="#preco" className="inline-block mt-10 px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold uppercase tracking-wide hover:opacity-90 transition-opacity">
        QUERO TER ACESSO AO SUPORTE
      </a>
    </div>
  </section>
);

export default SupportSection;
