import { useEffect } from "react";
import { ArrowDown, Check, X } from "lucide-react";
import KelmorLogo from "@/components/KelmorLogo";
import ContactLink, { MainCta, WhatsAppFab } from "@/components/home/ContactLink";
import HomeFaq from "@/components/home/HomeFaq";
import { HomeFooter } from "@/components/home/HomeFooter";
import { ProductVisual } from "@/components/home/PortfolioVisuals";
import Reveal from "@/components/home/Reveal";
import SectionHeading from "@/components/home/SectionHeading";
import { productPages, type ProductPageData, type ProductSlug } from "@/components/product/products";

const nav = [
  { href: "#funcoes", label: "O que faz" },
  { href: "#como-comeca", label: "Como começa" },
  { href: "#faq", label: "Dúvidas" },
];

/** Página de um produto. Todo botão leva ao WhatsApp com a mensagem desse produto. */
const ProductPage = ({ slug }: { slug: ProductSlug }) => {
  const p: ProductPageData = productPages[slug];
  const contact = { message: p.message };

  useEffect(() => {
    document.title = p.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", p.description);
  }, [p]);

  return (
    <div className="home min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-h-line bg-h-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
          <KelmorLogo variant="dark" size={20} />
          <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="text-[14px] font-medium text-h-soft transition-colors hover:text-h-ink">
                {l.label}
              </a>
            ))}
          </nav>
          <ContactLink
            contact={contact}
            className="whitespace-nowrap rounded-full bg-h-blue px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-h-bluehover sm:px-5 sm:text-[14px]"
          >
            Chamar no WhatsApp
          </ContactLink>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
          <div aria-hidden className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_30%,transparent_75%)]" />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 md:px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="h-rise">
              <p className="flex flex-wrap items-center gap-3 text-[15px] font-semibold text-h-ink">
                {p.name}
                {p.live && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-h-ok/10 px-2.5 py-1 text-[12px] font-medium text-h-ok">
                    <span aria-hidden className="h-live h-1.5 w-1.5 rounded-full bg-current" />
                    Em produção
                  </span>
                )}
              </p>
              <h1 className="mt-5 font-editorial text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-[1.05] text-h-ink">
                {p.headline[0]} <span className="text-h-blue">{p.headline[1]}</span>
              </h1>
              <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-h-soft">{p.sub}</p>
              <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
                <MainCta contact={contact} label={p.cta} />
                <a href="#funcoes" className="inline-flex items-center gap-2 text-[15px] font-medium text-h-ink underline decoration-h-ink/25 underline-offset-[6px] hover:decoration-h-ink">
                  Ver o que faz
                  <ArrowDown aria-hidden className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="h-rise" style={{ animationDelay: "150ms" }}>
              <div className="flex justify-center">
                <ProductVisual id={p.visual} />
              </div>
              <p className="mt-5 text-center text-[12.5px] text-h-muted">Tela ilustrativa, com dados de exemplo</p>
            </div>
          </div>
        </section>

        <section className="px-2 md:px-3">
          <div className="dots-light rounded-[28px] bg-h-deep py-20 text-white md:py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-6">
              <SectionHeading dark title={p.pain.title} />
              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {p.pain.items.map((t) => (
                  <li key={t} className="flex gap-3 rounded-2xl bg-white/[0.06] p-5 text-[16px] leading-relaxed text-white/85">
                    <X aria-hidden className="mt-1 h-4 w-4 shrink-0 text-[#f3a868]" strokeWidth={2.8} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="funcoes" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <SectionHeading title={p.featuresTitle} />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.features.map((f, i) => (
                <Reveal as="li" key={f.title} delay={(i % 3) * 80}>
                  <div className="h-full rounded-[22px] border border-h-line bg-white p-6 md:p-7">
                    <Check aria-hidden className="h-5 w-5 text-h-ok" strokeWidth={2.6} />
                    <h3 className="mt-4 font-editorial text-[21px] font-semibold leading-tight text-h-ink">{f.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-h-soft">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="como-comeca" className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <SectionHeading title={p.stepsTitle} />
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {p.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-h-blue text-[15px] font-semibold text-white">{i + 1}</span>
                  <h3 className="mt-5 text-[18px] font-semibold text-h-ink">{s.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-h-soft">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <HomeFaq items={p.faqs} intro="O que costumam perguntar antes de começar." />

        <section className="px-4 pb-20 md:px-6 md:pb-28">
          <div className="mx-auto max-w-6xl rounded-[28px] bg-h-deep px-6 py-14 text-center text-white md:py-20">
            <h2 className="mx-auto max-w-2xl font-editorial text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.08]">{p.closing}</h2>
            <div className="mt-9">
              <MainCta light contact={contact} label={p.cta} />
            </div>
            <p className="mt-4 text-[14px] text-white/60">Você fala direto com quem constrói o sistema.</p>
          </div>
        </section>
      </main>
      <HomeFooter />
      <WhatsAppFab contact={contact} />
    </div>
  );
};

export default ProductPage;
