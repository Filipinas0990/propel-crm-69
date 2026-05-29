const testimonials = [
  {
    quote: "Dobrei o número de clientes atendidos no primeiro mês. A IA respondendo de madrugada mudou o jogo.",
    name: "Rafael Pinto",
    role: "Gestor comercial, São Paulo",
  },
  {
    quote: "Antes a equipe vivia perdida no WhatsApp. Hoje cada lead tem um dono, uma etapa e um próximo passo claro.",
    name: "Camila Mendes",
    role: "Diretora de vendas, Horizonte",
  },
  {
    quote: "O que me convenceu foi a simplicidade. Não é tecnologia complicada — é uma ferramenta que cabe no meu dia.",
    name: "Bruno Rocha",
    role: "Empreendedor, Belo Horizonte",
  },
];

const TestimonialsSection = () => (
  <section className="relative py-24 md:py-32" style={{ background: "#f5f3ee" }}>
    <div className="mx-auto max-w-7xl px-6">
      <div className="max-w-2xl mb-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#1452B0] mb-3">Quem usa</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-[#05091a] tracking-tight">
          Empresas que mudaram o ritmo.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="p-8 rounded-2xl bg-white border border-[#05091a]/5"
            style={{ boxShadow: "0 1px 2px rgba(5,9,26,0.04)" }}
          >
            <blockquote className="font-display text-lg text-[#05091a] leading-snug">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-6 pt-6 border-t border-[#05091a]/8">
              <div className="font-semibold text-[#05091a]">{t.name}</div>
              <div className="text-sm text-[#2d3142]/60">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
