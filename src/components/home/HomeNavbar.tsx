import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import KelmorLogo from "@/components/KelmorLogo";
import ContactLink from "./ContactLink";
import { contacts } from "./contact";
import { navLinks } from "./content";
import { useIntroReleased } from "./hooks";

const HomeNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);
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
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);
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
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 md:px-6">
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
        </nav>

        <div className="h-rise flex items-center gap-2" style={{ animationDelay: "200ms" }}>
          <ContactLink
            contact={contacts.diagnostico}
            onClick={closeMenu}
            className="h-shine group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-h-blue px-3 py-2.5 text-[12.5px] min-[360px]:px-4 min-[360px]:text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(20,82,176,0.6)] transition-colors hover:bg-h-bluehover sm:px-5 sm:text-[14px]"
          >
            Diagnóstico gratuito
            <ArrowRight className="hidden h-4 w-4 transition-transform group-hover:translate-x-1 sm:block" />
          </ContactLink>
          <button
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-h-line bg-white/70 text-h-ink lg:hidden"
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
                onClick={closeMenu}
                className="h-rise border-b border-h-line py-4 font-editorial text-[22px] font-medium text-h-ink"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default HomeNavbar;
