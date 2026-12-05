import { useState, useEffect } from "react";
import { ChevronDown, ArrowRight, LayoutGrid, Bot, MessageCircle, Globe, Headphones, Menu, X } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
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
      { icon: Headphones,  color: "#e11d48", bg: "#fff0f3", name: "Sistema de atendimento", desc: "WhatsApp, e-mail e chat num só lugar", href: "/speedchat" },
    ],
  },
];

const cargos = [
  { valor: "Corretor",            emoji: "🏠", label: "Corretor" },
  { valor: "Corretor Autônomo",   emoji: "🧑‍💼", label: "Corretor Autônomo" },
  { valor: "Gerente de Vendas",   emoji: "📊", label: "Gerente de Vendas" },
  { valor: "Dono de Imobiliária", emoji: "🏢", label: "Dono de Imobiliária" },
];

const inputStyle: React.CSSProperties = { width: "100%", padding: "12px 16px", marginBottom: 16, border: "1.5px solid #e5e5e5", borderRadius: 10, fontSize: 15, boxSizing: "border-box", outline: "none", color: "#111" };
const labelStyle: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 500, color: "#444", marginBottom: 6 };
const btnStyle:   React.CSSProperties = { width: "100%", padding: "14px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 8 };
const backBtn:    React.CSSProperties = { width: "100%", padding: "10px", background: "transparent", color: "#888", border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer" };

const LeadFormModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep]     = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm]     = useState({ nome: "", whatsapp: "", email: "", cargo: "" });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleClose = () => {
    setStep(1); setSuccess(false);
    setForm({ nome: "", whatsapp: "", email: "", cargo: "" });
    onClose();
  };

  const handleSubmit = async () => {
    setLoading(true);
    const { error } = await supabase.from("leads").insert([form]);
    setLoading(false);
    if (!error) setSuccess(true);
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "1rem" }}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div style={{ background: "#fff", borderRadius: 20, padding: "2rem", width: "100%", maxWidth: 420, position: "relative", boxShadow: "0 32px 80px rgba(0,0,0,0.25)" }}>
        <button onClick={handleClose} style={{ position: "absolute", top: 16, right: 16, background: "#f1f1f1", border: "none", borderRadius: "50%", width: 32, height: 32, fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#666" }}>×</button>

        {success ? (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: "#111" }}>Agendamento confirmado!</h2>
            <p style={{ color: "#666", marginBottom: 24 }}>Entraremos em contato em breve pelo WhatsApp.</p>
            <button onClick={handleClose} style={btnStyle}>Fechar</button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
              {[1, 2, 3].map((n) => (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, background: step >= n ? "#1452B0" : "#eee", color: step >= n ? "#fff" : "#999", transition: "all 0.2s" }}>{n}</div>
                  {n < 3 && <div style={{ width: 24, height: 2, background: step > n ? "#1452B0" : "#eee", transition: "all 0.2s" }} />}
                </div>
              ))}
            </div>
            <p style={{ textAlign: "center", color: "#999", fontSize: 13, marginBottom: 4 }}>Passo {step} de 3 — {step === 1 ? "Dados" : step === 2 ? "Contato" : "Confirmação"}</p>
            <h2 style={{ textAlign: "center", fontSize: 22, fontWeight: 700, marginBottom: 4, color: "#111" }}>Preencha seus dados</h2>
            <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 24 }}>Para garantir sua vaga na reunião</p>

            {step === 1 && (
              <>
                <label style={labelStyle}>Nome completo</label>
                <input name="nome" placeholder="Ex: João Silva" value={form.nome} onChange={handleChange} style={inputStyle} />
                <label style={labelStyle}>WhatsApp</label>
                <input name="whatsapp" placeholder="(64) 99999-9999" value={form.whatsapp} onChange={handleChange} style={inputStyle} />
                <button onClick={() => form.nome && form.whatsapp && setStep(2)} style={{ ...btnStyle, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}>Continuar →</button>
              </>
            )}

            {step === 2 && (
              <>
                <label style={labelStyle}>Email</label>
                <input name="email" placeholder="seuemail@gmail.com" value={form.email} onChange={handleChange} style={inputStyle} />
                <label style={labelStyle}>Qual cargo você ocupa?</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                  {cargos.map(({ valor, emoji, label }) => (
                    <button key={valor} onClick={() => setForm({ ...form, cargo: valor })} style={{ padding: "12px 8px", border: form.cargo === valor ? "2px solid #1452B0" : "2px solid #eee", borderRadius: 12, background: form.cargo === valor ? "#eff4ff" : "#fafafa", cursor: "pointer", textAlign: "center", transition: "all 0.15s", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 24 }}>{emoji}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3, color: form.cargo === valor ? "#1452B0" : "#555" }}>{label}</span>
                    </button>
                  ))}
                </div>
                <button onClick={() => form.email && form.cargo && setStep(3)} style={{ ...btnStyle, opacity: form.email && form.cargo ? 1 : 0.5 }}>Continuar →</button>
                <button onClick={() => setStep(1)} style={backBtn}>← Voltar</button>
              </>
            )}

            {step === 3 && (
              <>
                <div style={{ background: "#f9f9f9", borderRadius: 12, padding: "1rem", marginBottom: 16, fontSize: 14 }}>
                  {[{ label: "Nome", value: form.nome }, { label: "WhatsApp", value: form.whatsapp }, { label: "Email", value: form.email }, { label: "Cargo", value: form.cargo }].map(({ label, value }) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}>
                      <span style={{ color: "#888" }}>{label}</span>
                      <span style={{ color: "#111", fontWeight: 500 }}>{value}</span>
                    </div>
                  ))}
                </div>
                <button onClick={handleSubmit} disabled={loading} style={btnStyle}>{loading ? "Enviando..." : "✓ Confirmar agendamento"}</button>
                <button onClick={() => setStep(2)} style={backBtn}>← Voltar</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const allMobileProducts = [
  { icon: LayoutGrid, color: "#1452B0", bg: "#e8eeff", name: "kelmor Gestão", href: "/gestao" },
  { icon: Bot,        color: "#7c3aed", bg: "#f0ecff", name: "kelmor IA",     href: "/ia" },
  { icon: MessageCircle, color: "#059669", bg: "#e8fdf4", name: "kelmor Chat", href: "/whatsapp" },
  { icon: Globe,      color: "#d97706", bg: "#fff7e6", name: "kelmor Sites",  href: "/sites" },
  { icon: Headphones, color: "#e11d48", bg: "#fff0f3", name: "Sistema de atendimento",     href: "/speedchat" },
];

const Navbar = () => {
  const [open, setOpen]           = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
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
                                onClick={() => { setOpen(false); setModalOpen(true); }}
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
              onClick={() => setModalOpen(true)}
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
                onClick={() => setModalOpen(true)}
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
                  onClick={() => { setMobileOpen(false); setModalOpen(true); }}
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

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Navbar;
