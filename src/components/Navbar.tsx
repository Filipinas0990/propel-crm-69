import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import KelmorLogo from "./KelmorLogo";
import { LayoutGrid, Bot, MessageCircle, Globe, Headphones } from "lucide-react";

const produtos = {
  imobiliario: [
    { name: "kelmor Gestão", desc: "Pipeline, follow-up e comissões", href: "/gestao", icon: <LayoutGrid size={18} color="#1452B0" strokeWidth={1.8} />, iconBg: "#e8eeff" },
    { name: "kelmor IA", desc: "SDR de IA atendendo 24h no WhatsApp", href: "/ia", icon: <Bot size={18} color="#7c3aed" strokeWidth={1.8} />, iconBg: "#f0ecff" },
    { name: "kelmor Chat", desc: "Assistente virtual no seu número", href: "/whatsapp", icon: <MessageCircle size={18} color="#059669" strokeWidth={1.8} />, iconBg: "#e8fdf4" },
    { name: "kelmor Sites", desc: "Site profissional gerado para você", href: "/sites", icon: <Globe size={18} color="#d97706" strokeWidth={1.8} />, iconBg: "#fff7e6" },
  ],
  atendimento: [
    { name: "kelmor Atendimento", desc: "WhatsApp, e-mail e chat num só lugar", href: "/chat", icon: <Headphones size={18} color="#e11d48" strokeWidth={1.8} />, iconBg: "#fff0f3" },
  ],
};

const cargos = [
  { valor: "Corretor", emoji: "🏠", label: "Corretor" },
  { valor: "Corretor Autônomo", emoji: "🧑‍💼", label: "Corretor Autônomo" },
  { valor: "Gerente de Vendas", emoji: "📊", label: "Gerente de Vendas" },
  { valor: "Dono de Imobiliária", emoji: "🏢", label: "Dono de Imobiliária" },
];

const LeadFormModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ nome: "", whatsapp: "", email: "", cargo: "" });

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
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "1rem" }}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div style={{ background: "#fff", borderRadius: 20, padding: "2rem", width: "100%", maxWidth: 420, position: "relative", boxShadow: "0 32px 80px rgba(0,0,0,0.3)" }}>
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
                <button onClick={() => setStep(1)} style={backBtnStyle}>← Voltar</button>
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
                <button onClick={() => setStep(2)} style={backBtnStyle}>← Voltar</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = { width: "100%", padding: "12px 16px", marginBottom: 16, border: "1.5px solid #e5e5e5", borderRadius: 10, fontSize: 15, boxSizing: "border-box", outline: "none", color: "#111" };
const labelStyle: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 500, color: "#444", marginBottom: 6 };
const btnStyle: React.CSSProperties = { width: "100%", padding: "14px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 8 };
const backBtnStyle: React.CSSProperties = { width: "100%", padding: "10px", background: "transparent", color: "#888", border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer" };

const Navbar = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <>
      <style>{`
        .kelmor-nav { position: fixed; top: 36px; left: 0; right: 0; z-index: 50; background: #000; border-bottom: 1px solid rgba(255,255,255,0.07); }
        @media (max-width: 500px) { .kelmor-nav { top: 0 !important; } }

        .nav-produtos-btn {
          display: flex; align-items: center; gap: 5px;
          font-size: 14px; color: rgba(255,255,255,0.55); background: none; border: none;
          cursor: pointer; font-weight: 500; padding: 0; transition: color 0.2s;
        }
        .nav-produtos-btn:hover { color: #fff; }
        .nav-produtos-btn svg { transition: transform 0.2s; }
        .nav-produtos-btn.open svg { transform: rotate(180deg); }

        .nav-dropdown {
          position: absolute; top: calc(100% + 10px); left: 50%; transform: translateX(-50%);
          background: #fff; border: 1px solid rgba(0,0,0,0.09); border-radius: 18px;
          width: 620px; overflow: hidden;
          box-shadow: 0 4px 6px -2px rgba(0,0,0,0.06), 0 24px 56px -8px rgba(0,0,0,0.16);
          display: none; z-index: 100;
        }
        .nav-dropdown.open { display: block; }
        .nav-dropdown::before {
          content: ''; position: absolute; top: -6px; left: 50%; transform: translateX(-50%);
          width: 12px; height: 12px; background: #fff; border: 1px solid rgba(0,0,0,0.09);
          border-right: none; border-bottom: none; rotate: 45deg;
        }

        .nav-dd-inner { display: flex; }

        .nav-dd-col-left {
          flex: 1.1; padding: 22px 20px; border-right: 1px solid #f0f0f0;
        }
        .nav-dd-col-right {
          flex: 0.9; padding: 22px 20px;
        }

        .nav-dropdown-category {
          font-size: 10px; font-weight: 700; color: #bbb;
          letter-spacing: 0.11em; text-transform: uppercase; margin-bottom: 6px; padding: 0 2px;
        }

        .nav-dropdown-item {
          display: flex; align-items: center; gap: 11px; padding: 9px 10px;
          border-radius: 10px; text-decoration: none; transition: background 0.13s; cursor: pointer;
        }
        .nav-dropdown-item:hover { background: #f5f7ff; }
        .nav-dropdown-item:hover .nav-item-name { color: #1452B0; }

        .nav-item-icon {
          width: 36px; height: 36px; border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: filter 0.13s;
        }
        .nav-dropdown-item:hover .nav-item-icon { filter: brightness(0.95); }

        .nav-item-name { font-size: 13px; font-weight: 600; color: #111; line-height: 1.2; transition: color 0.13s; }
        .nav-item-desc { font-size: 11px; color: #aaa; margin-top: 1px; line-height: 1.3; }

        .nav-dd-promo {
          margin-top: 14px; background: #f0f5ff; border: 1px solid rgba(20,82,176,0.12);
          border-radius: 12px; padding: 14px 16px; cursor: pointer; transition: background 0.15s;
        }
        .nav-dd-promo:hover { background: #e6eeff; }
      `}</style>

      <nav className="kelmor-nav">
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68, position: "relative" }}>

          <a href="/" style={{ textDecoration: "none" }}>
            <KelmorLogo variant="light" size={22} />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex" style={{ alignItems: "center", gap: 32 }}>

            {/* Dropdown Produtos */}
            <div style={{ position: "relative" }}>
              <button
                className={`nav-produtos-btn${dropdownOpen ? " open" : ""}`}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
              >
                Produtos
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className={`nav-dropdown${dropdownOpen ? " open" : ""}`}>
                <div className="nav-dd-inner">

                  {/* Coluna esquerda — IMOBILIÁRIAS */}
                  <div className="nav-dd-col-left">
                    <div className="nav-dropdown-category">PARA IMOBILIÁRIAS</div>
                    {produtos.imobiliario.map((p) => (
                      <a key={p.href} href={p.href} className="nav-dropdown-item">
                        <span className="nav-item-icon" style={{ background: p.iconBg }}>{p.icon}</span>
                        <div>
                          <div className="nav-item-name">{p.name}</div>
                          <div className="nav-item-desc">{p.desc}</div>
                        </div>
                      </a>
                    ))}
                  </div>

                  {/* Coluna direita — QUALQUER EMPRESA */}
                  <div className="nav-dd-col-right">
                    <div className="nav-dropdown-category">PARA QUALQUER EMPRESA</div>
                    {produtos.atendimento.map((p) => (
                      <a key={p.href} href={p.href} className="nav-dropdown-item">
                        <span className="nav-item-icon" style={{ background: p.iconBg }}>{p.icon}</span>
                        <div>
                          <div className="nav-item-name">{p.name}</div>
                          <div className="nav-item-desc">{p.desc}</div>
                        </div>
                      </a>
                    ))}

                    <div className="nav-dd-promo" onClick={() => setModalOpen(true)}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#1452B0", marginBottom: 5 }}>Novo na kelmor?</div>
                      <p style={{ fontSize: 12, color: "#555", lineHeight: 1.55, margin: 0 }}>Veja em 15 minutos como tudo se encaixa no seu dia a dia.</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {[
              { label: "Funcionalidades", href: "#funcionalidades" },
              { label: "FAQ", href: "#faq" },
            ].map((l) => (
              <a key={l.href} href={l.href} style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setModalOpen(true)}
            style={{ padding: "11px 24px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", letterSpacing: "0.01em" }}
          >
            Agendar demo →
          </button>
        </div>
      </nav>

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Navbar;
