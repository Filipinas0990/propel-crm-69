import { useState, useEffect } from "react";
import { ChevronDown, ArrowRight, LayoutGrid, Bot, MessageCircle, Globe, Headphones, Menu, X } from "lucide-react";
import { openWhatsApp, siteMessages } from "@/components/home/contact";
import KelmorLogo from "./KelmorLogo";

const products = [
  {
    group: "Para imobiliárias",
    items: [
      { icon: LayoutGrid, color: "#1452B0", bg: "#e8eeff", name: "kelmor Gestão",      desc: "Pipeline, follow-up e comissões",     href: "/gestao" },
      { icon: Bot,         color: "#7c3aed", bg: "#f0ecff", name: "kelmor IA",          desc: "SDR de IA atendendo 24h no WhatsApp", href: "/ia" },
      { icon: MessageCircle,color:"#059669", bg: "#e8fdf4", name: "kelmor Chat",        desc: "Assistente virtual no seu número",    href: "/whatsapp" },
      { icon: Globe,       color: "#d97706", bg: "#fff7e6", name: "kelmor Sites",       desc: "Site profissional gerado para você",  href: "/sites" },
    ],
  },
  {
    group: "Para qualquer empresa",
    items: [
      { icon: Headphones,  color: "#e11d48", bg: "#fff0f3", name: "Kelmor CRM", desc: "Vendas organizadas no WhatsApp", href: "/crm" },
    ],
  },
];

const allMobileProducts = [
  { icon: LayoutGrid, color: "#1452B0", bg: "#e8eeff", name: "kelmor Gestão", href: "/gestao" },
  { icon: Bot,        color: "#7c3aed", bg: "#f0ecff", name: "kelmor IA",     href: "/ia" },
  { icon: MessageCircle, color: "#059669", bg: "#e8fdf4", name: "kelmor Chat", href: "/whatsapp" },
  { icon: Globe,      color: "#d97706", bg: "#fff7e6", name: "kelmor Sites",  href: "/sites" },
  { icon: Headphones, color: "#e11d48", bg: "#fff0f3", name: "Kelmor CRM",     href: "/crm" },
];

/** O menu é o mesmo em várias páginas: a mensagem segue a página aberta. */
const pageMessage = () => {
  const byPath: Record<string, string> = { "/ia": siteMessages.ia, "/whatsapp": siteMessages.chat, "/speedchat": siteMessages.crm };
  return byPath[window.location.pathname] ?? siteMessages.imobiliarias;
};

const Navbar = () => {
  const [open, setOpen]           = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div
            className="mt-4 flex items-center justify-between rounded-full px-4 md:px-6 py-3"
            style={{
              background: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(5,9,26,0.07)",
              boxShadow: "0 4px 24px rgba(5,9,26,0.05)",
            }}
          >
            <KelmorLogo variant="dark" size={20} />

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">

              {/* Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
              >
                <button className="inline-flex items-center gap-1 px-4 py-2 text-sm font-medium text-[#2d3142] hover:text-[#05091a] transition-colors rounded-lg hover:bg-black/5">
                  Produtos
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                </button>

                {open && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3" style={{ width: 620 }}>
                    <div
                      className="rounded-2xl bg-white p-6 grid grid-cols-2 gap-6 border border-black/5"
                      style={{ boxShadow: "0 20px 60px rgba(5,9,26,0.13)" }}
                    >
                      {products.map((group) => (
                        <div key={group.group}>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#aaa] mb-3">
                            {group.group}
                          </p>
                          <div className="space-y-0.5">
                            {group.items.map((item) => {
                              const Icon = item.icon;
                              return (
                                <a
                                  key={item.name}
                                  href={item.href}
                                  className="flex items-center gap-3 p-2.5 -mx-2 rounded-xl hover:bg-[#f5f7ff] transition-colors group"
                                  style={{ textDecoration: "none" }}
                                >
                                  <span
                                    className="grid place-items-center w-9 h-9 rounded-lg shrink-0"
                                    style={{ background: item.bg }}
                                  >
                                    <Icon className="w-4 h-4" style={{ color: item.color }} strokeWidth={1.9} />
                                  </span>
                                  <span>
                                    <span className="block text-[13px] font-semibold text-[#111] group-hover:text-[#1452B0] transition-colors">{item.name}</span>
                                    <span className="block text-[11px] text-[#aaa] mt-0.5">{item.desc}</span>
                                  </span>
                                </a>
                              );
                            })}

                            {/* Promo card only in second column */}
                            {group.group === "Para qualquer empresa" && (
                              <div
                                className="mt-3 rounded-xl p-4 cursor-pointer"
                                style={{ background: "#f0f5ff", border: "1px solid rgba(20,82,176,0.12)" }}
                                onClick={() => { setOpen(false); openWhatsApp(pageMessage()); }}
                              >
                                <div className="text-[13px] font-bold text-[#1452B0] mb-1">Novo na kelmor?</div>
                                <p className="text-[11.5px] text-[#555] leading-snug">Veja em 15 minutos como tudo se encaixa no seu dia a dia.</p>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <a href="#faq" className="px-4 py-2 text-sm font-medium text-[#2d3142] hover:text-[#05091a] transition-colors rounded-lg hover:bg-black/5">
                FAQ
              </a>
            </nav>

            {/* Desktop CTA */}
            <button
              onClick={() => openWhatsApp(pageMessage())}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-full transition-all hover:brightness-110 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #1452B0, #2563eb)",
                boxShadow: "0 4px 14px rgba(20,82,176,0.35)",
              }}
            >
              Agendar demo
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile right side */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => openWhatsApp(pageMessage())}
                className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-white rounded-full"
                style={{ background: "linear-gradient(135deg, #1452B0, #2563eb)" }}
              >
                Demo
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="grid place-items-center w-9 h-9 rounded-full"
                style={{ background: "rgba(5,9,26,0.05)" }}
              >
                {mobileOpen ? <X className="w-5 h-5 text-[#05091a]" /> : <Menu className="w-5 h-5 text-[#05091a]" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
            <div
              className="md:hidden mt-2 rounded-2xl bg-white border border-black/5 overflow-hidden"
              style={{ boxShadow: "0 20px 60px rgba(5,9,26,0.13)" }}
            >
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#aaa] px-2 mb-2">Produtos</p>
                {allMobileProducts.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 px-2 py-2.5 rounded-xl hover:bg-[#f5f7ff] transition-colors"
                      style={{ textDecoration: "none" }}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="grid place-items-center w-8 h-8 rounded-lg shrink-0" style={{ background: item.bg }}>
                        <Icon className="w-4 h-4" style={{ color: item.color }} strokeWidth={1.9} />
                      </span>
                      <span className="text-sm font-semibold text-[#111]">{item.name}</span>
                    </a>
                  );
                })}
                <div className="my-3 h-px bg-black/5" />
                <a
                  href="#faq"
                  className="flex items-center px-2 py-2.5 rounded-xl hover:bg-[#f5f7ff] transition-colors text-sm font-medium text-[#2d3142]"
                  style={{ textDecoration: "none" }}
                  onClick={() => setMobileOpen(false)}
                >
                  FAQ
                </a>
                <button
                  onClick={() => { setMobileOpen(false); openWhatsApp(pageMessage()); }}
                  className="mt-3 w-full py-3.5 text-sm font-semibold text-white rounded-xl flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg, #1452B0, #2563eb)", boxShadow: "0 4px 14px rgba(20,82,176,0.35)" }}
                >
                  Agendar demonstração
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

    </>
  );
};

export default Navbar;
