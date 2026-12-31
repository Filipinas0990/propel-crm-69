import KelmorLogo from "@/components/KelmorLogo";
import ContactLink, { MainCta } from "./ContactLink";
import Reveal, { SplitText } from "./Reveal";
import { contacts } from "./contact";
import { offers, products } from "./content";

export const FinalCta = () => (
  <section className="pb-20 md:pb-28">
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

const linkCls = "text-[14px] text-white/70 transition-colors hover:text-white";

export const HomeFooter = () => (
  <footer className="bg-h-deep pb-10 pt-16 text-white">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <KelmorLogo variant="light" size={20} />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/70">
            Automação, agentes de IA e software sob medida para PMEs
          </p>
          <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-white/55">
            Goiás e todo o Brasil · atendimento pelo WhatsApp e por chamada
          </p>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            <a href="https://www.instagram.com/kelmordigital" target="_blank" rel="noopener noreferrer" className={linkCls}>
              Instagram: @kelmordigital
            </a>
            <a href="https://kelmor.online" className={linkCls}>
              kelmor.online
            </a>
          </p>
        </div>

        <div>
          <p className="mb-4 font-term text-[11px] text-white/40">ofertas</p>
          <ul className="space-y-2.5">
            {offers.map((o) => (
              <li key={o.id}>
                <a href={`/#oferta-${o.id}`} className={linkCls}>
                  {o.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-term text-[11px] text-white/40">produtos</p>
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
          <p className="mb-4 font-term text-[11px] text-white/40">empresa</p>
          <ul className="space-y-2.5">
            <li>
              <a href="/#agentes" className={linkCls}>Agentes</a>
            </li>
            <li>
              <a href="/#como-funciona" className={linkCls}>Como funciona</a>
            </li>
            <li>
              <a href="/#faq" className={linkCls}>Perguntas frequentes</a>
            </li>
            <li>
              <a href="/privacidade" className={linkCls}>Privacidade</a>
            </li>
            <li>
              <ContactLink contact={contacts.fixo} className={linkCls}>
                Contato
              </ContactLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-[12.5px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Kelmor. Todos os direitos reservados.</p>
        <p>Feito no Brasil</p>
      </div>
    </div>
  </footer>
);
