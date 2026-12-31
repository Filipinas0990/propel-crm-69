import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import KelmorLogo from "@/components/KelmorLogo";
import ContactLink from "./ContactLink";
import { contacts } from "./contact";
import { navItems } from "./content";
import { useIntroReleased } from "./hooks";
import NavMenu from "./NavMenu";

const toHome = (href: string) => (href.startsWith("#") ? `/${href}` : href);

/** Barra do site. Fora da home, `page` é o item do menu que fica aceso, e os links #secao voltam para a home. */
const HomeNavbar = ({ page }: { page?: string }) => {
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

  const items = page
    ? navItems.map((n) => ({ ...n, href: n.href && toHome(n.href), links: n.links?.map((l) => ({ ...l, href: toHome(l.href) })) }))
    : navItems;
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
          {items.map((item) => (
            <NavMenu key={item.label} item={item} active={page ? page === item.label : item.sections.includes(active)} />
          ))}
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
            {items.map((item, i) => (
              <div key={item.label} className="h-rise border-b border-h-line py-4" style={{ animationDelay: `${i * 60}ms` }}>
                {item.links ? (
                  <>
                    <p className="font-editorial text-[22px] font-medium text-h-ink">{item.label}</p>
                    <ul className="mt-2">
                      {item.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} onClick={closeMenu} className="block py-2.5 text-[16px] text-h-ink">
                            {l.label}
                            {l.hint && <span className="block text-[13.5px] text-h-muted">{l.hint}</span>}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={item.href} onClick={closeMenu} className="block font-editorial text-[22px] font-medium text-h-ink">
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default HomeNavbar;
