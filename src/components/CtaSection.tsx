const CtaSection = () => (
  <section className="py-24 px-4 relative overflow-hidden">
    <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, hsl(152 100% 45% / 0.06) 0%, transparent 70%)" }} />
    <div className="relative max-w-3xl mx-auto text-center">
      <h2 className="text-3xl sm:text-4xl font-black mb-2">Chega de Planilhas.</h2>
      <h2 className="text-3xl sm:text-4xl font-black text-primary mb-6">Chega de Desorganização.</h2>

      <p className="text-muted-foreground text-sm mb-4">Enquanto outras imobiliárias:</p>

      <div className="flex justify-center gap-3 flex-wrap mb-8">
        {["Perdem leads", "Esquecem contratos", "Não sabem o lucro real"].map((t) => (
          <span key={t} className="px-4 py-1.5 rounded-full border border-border text-xs text-muted-foreground flex items-center gap-2">
            <span className="text-destructive">✕</span> {t}
          </span>
        ))}
      </div>

      <p className="text-sm mb-1">
        Você pode operar como <strong>uma imobiliária profissional,</strong>
      </p>
      <p className="text-sm text-muted-foreground mb-2">organizada e pronta para crescer.</p>
      <p className="text-primary text-sm font-semibold mb-8">
        👉 Comece agora e leve sua imobiliária para o próximo nível.
      </p>

      <a href="#preco" className="inline-block px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity">
        Começar agora →
      </a>
    </div>
  </section>
);

export default CtaSection;
