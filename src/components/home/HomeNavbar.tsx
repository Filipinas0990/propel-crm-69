import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import KelmorLogo from "@/components/KelmorLogo";
import { navLinks, products } from "./content";
import { useIntroReleased } from "./hooks";

type Props = { onContact: () => void };

const HomeNavbar = ({ onContact }: Props) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("inicio");
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  // com a abertura na tela, as animações de entrada esperam a cortina subir (classe ki-hold, src/index.css)
  const released = useIntroReleased();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressRef.current?.style.setProperty("transform", `scaleX(${max > 0 ? window.scrollY / max : 0})`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Destaca no menu a seção que está no meio da tela (nenhuma, se ela não estiver no menu).
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!productsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setProductsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setProductsOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [productsOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const contact = () => {
    setMobileOpen(false);
    setProductsOpen(false);
    onContact();
  };

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${released ? "" : "ki-hold"}`}
      style={{
        background: solid ? "rgba(245,244,239,0.9)" : "transparent",
        borderColor: scrolled ? "rgba(11,19,36,0.08)" : "transparent",
        backdropFilter: solid ? "blur(14px)" : undefined,
        WebkitBackdropFilter: solid ? "blur(14px)" : undefined,
      }}
    >
      {/* progresso de leitura */}
      <span
        ref={progressRef}
        aria-hidden
        className={`absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-gradient-to-r from-h-blue to-h-sky transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{ transform: "scaleX(0)" }}
      />
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <span className="h-rise">
          <KelmorLogo variant="dark" size={20} />
        </span>

        {/* Desktop */}
        <nav
          aria-label="Principal"
          className="h-rise relative hidden items-center rounded-full border border-h-line bg-white/70 p-1 shadow-[0_1px_2px_rgba(11,19,36,0.04)] lg:flex"
          style={{ animationDelay: "120ms" }}
        >
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                  isActive ? "text-white" : "text-h-soft hover:bg-black/[0.04] hover:text-h-ink"
                }`}
              >
                {/* pílula escura que "pula" para o item ativo */}
                <span
                  aria-hidden
                  className={`absolute inset-0 -z-0 rounded-full bg-h-deep transition-[opacity,transform] duration-300 ${
                    isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"
                  }`}
                />
                <span className="relative">{l.label}</span>
              </a>
            );
          })}

          <div ref={dropdownRef} className="relative" onMouseLeave={() => setProductsOpen(false)}>
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onMouseEnter={() => setProductsOpen(true)}
              onClick={() => setProductsOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-medium text-h-soft transition-colors hover:bg-black/[0.04] hover:text-h-ink"
            >
              Produtos
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${productsOpen ? "rotate-180" : ""}`} />
            </button>

            {productsOpen && (
              <div className="absolute right-0 top-full w-[420px] pt-3">
                <div className="h-rise rounded-2xl border border-h-line bg-white p-3 shadow-[0_24px_60px_-20px_rgba(11,19,36,0.28)]" style={{ animationDuration: "0.3s" }}>
                  <p className="px-3 pb-2 pt-1 font-term text-[11px] text-h-muted">// produtos kelmor</p>
                  {products.map((p) => {
                    const Icon = p.icon;
                    return (
                      <a
                        key={p.href}
                        href={p.href}
                        className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-h-paper"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-h-blue/[0.08] text-h-blue">
                          <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14px] font-semibold text-h-ink group-hover:text-h-blue">{p.name}</span>
                          <span className="block text-[12.5px] text-h-muted">{p.desc}</span>
                        </span>
                      </a>
                    );
                  })}
                  <button
                    type="button"
                    onClick={contact}
                    className="mt-2 flex w-full items-center justify-between gap-3 rounded-xl bg-h-paper px-3 py-3 text-left text-[13px] text-h-soft transition-colors hover:bg-h-paper2"
                  >
                    <span>
                      Não achou o que precisa? <strong className="font-semibold text-h-ink">Construímos sob medida.</strong>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-h-blue" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="h-rise flex items-center gap-2" style={{ animationDelay: "200ms" }}>
          <button
            type="button"
            onClick={contact}
            className="h-shine group hidden items-center gap-2 rounded-full bg-h-blue px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(20,82,176,0.6)] transition-colors hover:bg-h-bluehover sm:inline-flex"
          >
            Vamos conversar
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-h-line bg-white/70 text-h-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {mobileOpen && (
        <div className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-h-line px-4 pb-8 pt-2 lg:hidden">
          <nav aria-label="Principal (mobile)" className="flex flex-col">
            {navLinks.map((l, i) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setMobileOpen(false)}
                className="h-rise border-b border-h-line py-4 font-editorial text-[22px] font-medium text-h-ink"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <p className="mb-2 mt-6 font-term text-[11px] text-h-muted">// produtos kelmor</p>
          <div className="grid gap-1">
            {products.map((p) => {
              const Icon = p.icon;
              return (
                <a key={p.href} href={p.href} className="flex items-center gap-3 rounded-xl px-2 py-2.5 active:bg-white">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-h-blue/[0.08] text-h-blue">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="text-[15px] font-semibold text-h-ink">{p.name}</span>
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={contact}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-h-blue py-3.5 text-[15px] font-semibold text-white"
          >
            Vamos conversar
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
};

export default HomeNavbar;
