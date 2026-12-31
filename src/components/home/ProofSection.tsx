import Reveal from "./Reveal";

const running = [
  "CRM para imobiliárias",
  "Atendimento multicanal (WhatsApp + e-mail + chat do site)",
  "App desktop Windows/Linux",
  "Conexão de WhatsApp própria",
];

/** Faixa logo abaixo do hero: prova com o que é verdade hoje (produto rodando), sem logo de cliente. */
export const ProofStrip = () => (
  <section aria-label="Produtos em produção" className="pb-16 md:pb-20">
    <Reveal className="mx-auto max-w-6xl px-4 text-center md:px-6">
      <p className="flex items-center justify-center gap-2.5 text-[15px] font-semibold text-h-ink">
        <span aria-hidden className="h-live inline-block h-2 w-2 shrink-0 rounded-full bg-h-ok text-h-ok" />
        Produto próprio em produção, operado pela Kelmor todos os dias
      </p>
      <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {running.map((p) => (
          <li key={p} className="flex items-center justify-center rounded-2xl border border-h-line bg-white/60 px-4 py-3.5 text-[14px] leading-snug text-h-soft">
            {p}
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);
