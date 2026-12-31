import KelmorLogo from "@/components/KelmorLogo";
import ContactLink, { MainCta } from "./ContactLink";
import Reveal, { SplitText } from "./Reveal";
import { contacts } from "./contact";
import { offers, products } from "./content";

export const FinalCta = () => (
  <section className="py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <Reveal className="relative overflow-hidden rounded-[28px] border border-h-line bg-white px-6 py-14 text-center md:px-12 md:py-20">
        <div aria-hidden className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000,transparent_80%)]" />
        <div aria-hidden className="h-drift h-glow pointer-events-none absolute -left-24 -top-24 h-72 w-72 text-h-blue/10" />
        <div aria-hidden className="h-drift-slow h-glow pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 text-h-sky/30" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-editorial text-[clamp(2rem,4.4vw,3.3rem)] font-semibold leading-[1.06] text-h-ink">
            <SplitText text="Qual tarefa você quer tirar do caminho do seu time?" step={45} />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-relaxed text-h-soft">
            Conte em poucas linhas pelo WhatsApp. A gente responde com o próximo passo — diagnóstico gratuito ou Volta pra
            Casa — sem compromisso e sem reunião de vendas disfarçada.
          </p>
          <div className="mt-8">
            <MainCta contact={contacts.final} label="Chamar no WhatsApp" />
          </div>
          <p className="mt-4 text-[13.5px] text-h-muted">Resposta em horário comercial, falando com quem constrói.</p>
        </div>
      </Reveal>
    </div>
  </section>
);

const linkCls = "text-[15px] text-white/75 transition-colors hover:text-white";

export const HomeFooter = () => (
  <footer className="bg-h-deep pb-8 pt-14 text-white">
    <div className="mx-auto max-w-[1320px] px-4 md:px-6">
      <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1.2fr_0.8fr] lg:grid-cols-[1.5fr_1.6fr_1.1fr_0.7fr] lg:gap-14">
        <div className="sm:col-span-2 md:col-span-3 md:flex md:items-end md:justify-between md:gap-10 lg:col-span-1 lg:block">
          <div>
            <KelmorLogo variant="light" size={24} />
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-white/80">
              Automação, agentes de IA e software sob medida para PMEs
            </p>
            <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-white/60">
              Goiás e todo o Brasil · atendimento pelo WhatsApp e por chamada
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-0 lg:mt-6">
            <ContactLink
              contact={contacts.fixo}
              className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-[14px] font-semibold text-h-ink transition-colors hover:bg-h-paper"
            >
              Chamar no WhatsApp
            </ContactLink>
            <a href="https://www.instagram.com/kelmordigital" target="_blank" rel="noopener noreferrer" className={linkCls}>
              @kelmordigital
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 font-term text-[12px] text-white/60">ofertas</p>
          <ul className="gap-x-8 md:columns-2">
            {offers.map((o) => (
              <li key={o.id} className="mb-2.5 break-inside-avoid">
                <a href={`/#oferta-${o.id}`} className={linkCls}>
                  {o.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-term text-[12px] text-white/60">produtos</p>
          <ul className="space-y-2.5">
            {products.map((p) => (
              <li key={p.href}>
                <a href={p.href} className={linkCls}>
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-term text-[12px] text-white/60">empresa</p>
          <ul className="space-y-2.5">
            <li>
              <a href="/#agentes" className={linkCls}>Agentes</a>
            </li>
            <li>
              <a href="/#como-funciona" className={linkCls}>Como funciona</a>
            </li>
            <li>
              <a href="/privacidade" className={linkCls}>Privacidade</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Kelmor. Todos os direitos reservados.</p>
        <p>Feito no Brasil</p>
      </div>
    </div>
  </footer>
);
