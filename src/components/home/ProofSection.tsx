import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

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

/**
 * Prova social. Enquanto não há depoimento autorizado, o texto diz isso.
 * Depoimento ou case só entra com texto real e autorização expressa do cliente.
 */
export const SocialProofSection = () => (
  <section className="pb-20 md:pb-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="rounded-[28px] border border-dashed border-h-ink/20 px-6 py-10 md:px-12 md:py-14">
        <SectionHeading label="PROVA, SEM ENFEITE" title="Quem já usa, em produção todos os dias.">
          <p>
            Os produtos desta página rodam em produção, operados pela Kelmor. Depoimento e case com número entram aqui com
            nome, cargo e autorização de quem viveu o resultado — a gente não inventa cliente para enfeitar página.
          </p>
        </SectionHeading>
      </div>
    </div>
  </section>
);
