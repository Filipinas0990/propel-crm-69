const testimonials = [
  {
    text: "Muito fácil de usar, com instruções bem explicadas. Gosto principalmente do calendário e de como consigo ver cada etapa da venda.",
    name: "Jade M.",
    role: "Corretora Autônoma — SC",
  },
  {
    text: "Testei vários CRMs mas nenhum era feito para corretor de verdade. Esse é diferente — já abro e sei exatamente o que fazer no dia. Tudo visual, simples e direto ao ponto.",
    name: "Carlos Silva",
    role: "Corretor Autônomo — SC",
  },
  {
    text: "Amei. Fácil de usar e super prático. Em poucos minutos já estava com meus atendimentos organizados. O sistema me ajuda a não deixar nada passar.",
    name: "Paula R.",
    role: "Corretora Autônoma — RS",
  },
];

const Stars = () => (
  <div className="flex gap-0.5 mb-3">
    {[...Array(5)].map((_, i) => (
      <span key={i} className="text-primary text-sm">★</span>
    ))}
  </div>
);

const TestimonialsSection = () => (
  <section id="depoimentos" className="py-24 px-4">
    <div className="max-w-6xl mx-auto text-center">
      <span className="section-badge mb-6">DEPOIMENTOS</span>
      <h2 className="text-3xl sm:text-4xl font-black mb-3">
        Corretores que pararam de <span className="text-primary">improvisar</span>
      </h2>
      <p className="text-muted-foreground mb-12 max-w-lg mx-auto">
        Veja o que dizem quem já usa a plataforma no dia a dia.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-xl p-6 text-left glow-border bg-card">
            <Stars />
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">"{t.text}"</p>
            <p className="font-bold text-sm">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
