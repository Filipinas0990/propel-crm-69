import { ArrowRight } from "lucide-react";
import KelmorLogo from "@/components/KelmorLogo";
import Reveal, { SplitText } from "./Reveal";
import { products, solutions } from "./content";

type Props = { onContact: () => void };

export const FinalCta = ({ onContact }: Props) => (
  <section className="pb-20 md:pb-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <Reveal className="relative overflow-hidden rounded-[28px] border border-h-line bg-white px-6 py-14 text-center md:px-12 md:py-20">
        <div aria-hidden className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000,transparent_80%)]" />
        <div aria-hidden className="h-drift pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-h-blue/10 blur-3xl" />
        <div aria-hidden className="h-drift-slow pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-h-sky/30 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-editorial text-[clamp(2rem,4.4vw,3.3rem)] font-semibold leading-[1.06] text-h-ink">
            <SplitText text="Qual tarefa você quer tirar do caminho do seu time?" step={45} />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-relaxed text-h-soft">
            Conte em poucas linhas. A gente responde pelo WhatsApp com o próximo passo.
          </p>
          <button
            type="button"
            onClick={onContact}
            className="h-shine h-shine-auto group mt-8 inline-flex items-center gap-2 rounded-full bg-h-blue px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(20,82,176,0.7)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-h-bluehover"
          >
            Vamos conversar
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </Reveal>
    </div>
  </section>
);

const linkCls = "text-[14px] text-white/70 transition-colors hover:text-white";

export const HomeFooter = ({ onContact }: Props) => (
  <footer className="bg-h-deep pb-10 pt-16 text-white">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <KelmorLogo variant="light" size={20} />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/55">
            Software, automações e IA sob medida para empresas que querem sair do trabalho manual.
          </p>
        </div>

        <div>
          <p className="mb-4 font-term text-[11px] text-white/40">soluções</p>
          <ul className="space-y-2.5">
            {solutions.map((s) => (
              <li key={s.title}>
                <a href="#solucoes" className={linkCls}>
                  {s.title}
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
              <a href="#cases" className={linkCls}>Cases</a>
            </li>
            <li>
              <a href="#processo" className={linkCls}>Como funciona</a>
            </li>
            <li>
              <a href="#faq" className={linkCls}>Perguntas frequentes</a>
            </li>
            <li>
              <a href="/privacidade" className={linkCls}>Privacidade</a>
            </li>
            <li>
              <button type="button" onClick={onContact} className={linkCls}>
                Contato
              </button>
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
