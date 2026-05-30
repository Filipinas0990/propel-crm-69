import { useState } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

const logos = [
  "Imovix", "Casa&Co", "Urbe", "Habitar", "Lumen", "Solar",
  "Pátio", "Morada", "Atrium", "Verso", "Norte", "Ipê",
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
  const [step, setStep]       = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm]       = useState({ nome: "", whatsapp: "", email: "", cargo: "" });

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

const HeroSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section
        className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28"
        style={{
          background: "radial-gradient(ellipse 90% 70% at 50% 0%, #dbe7ff 0%, #eef3ff 35%, #ffffff 75%)",
        }}
      >
        {/* subtle grid */}
        <div className="absolute inset-0 grid-bg-light opacity-60 pointer-events-none" />

        {/* soft blobs */}
        <div className="orb" style={{ width: 520, height: 520, top: -180, left: "10%", background: "radial-gradient(circle, rgba(20,82,176,0.18), transparent 70%)" }} />
        <div className="orb" style={{ width: 460, height: 460, top: -140, right: "8%", background: "radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)" }} />

        <div className="relative mx-auto max-w-7xl px-6 text-center">

          {/* Brand mark */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <span
                className="grid place-items-center w-16 h-16 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #1452B0, #3b82f6)",
                  boxShadow: "0 20px 50px rgba(20,82,176,0.35), 0 0 0 8px rgba(20,82,176,0.06)",
                }}
              >
                <Zap className="w-7 h-7 text-white" strokeWidth={2.5} fill="white" />
              </span>
              <span
                className="absolute -right-2 -top-2 px-2 py-0.5 rounded-full bg-white text-[10px] font-semibold text-[#1452B0] border border-[#1452B0]/15"
                style={{ boxShadow: "0 2px 8px rgba(5,9,26,0.08)" }}
              >
                IA
              </span>
            </div>
          </div>

          <h1 className="font-display font-bold text-[#05091a] tracking-tight text-[1.9rem] sm:text-5xl md:text-7xl lg:text-[5.25rem] leading-[1.1] md:leading-[1.02]">
            Feche mais negócios com
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #1452B0, #3b82f6 60%, #6366f1)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              atendimento e IA no WhatsApp
            </span>
          </h1>

          <p className="mt-7 text-lg md:text-xl text-[#2d3142]/75 max-w-2xl mx-auto leading-relaxed">
            Plataforma feita para organizar leads, automatizar follow-up
            e nunca mais deixar um cliente esfriar.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-2 px-7 py-4 text-base font-semibold text-white rounded-full transition-all hover:scale-[1.02] hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, #1452B0, #2563eb)",
                boxShadow: "0 12px 40px rgba(20,82,176,0.4)",
                border: "none",
                cursor: "pointer",
              }}
            >
              Agendar demonstração
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Logo strip */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2d3142]/55">
              Mais de <span className="text-[#05091a]">2.000 clientes</span> já confiam na kelmor
            </p>
            <div
              className="mt-8 relative overflow-hidden"
              style={{
                maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              }}
            >
              <div className="flex gap-14 animate-marquee whitespace-nowrap">
                {[...logos, ...logos].map((l, i) => (
                  <span key={i} className="font-display font-semibold text-2xl text-[#2d3142]/40 shrink-0">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default HeroSection;
