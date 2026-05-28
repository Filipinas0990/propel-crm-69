import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

const cargos = [
  { valor: "Corretor", emoji: "🏠", label: "Corretor" },
  { valor: "Corretor Autônomo", emoji: "🧑‍💼", label: "Corretor Autônomo" },
  { valor: "Gerente de Vendas", emoji: "📊", label: "Gerente de Vendas" },
  { valor: "Dono de Imobiliária", emoji: "🏢", label: "Dono de Imobiliária" },
];

// ─── Modal ────────────────────────────────────────────────────────────────────
const LeadFormModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ nome: "", whatsapp: "", email: "", cargo: "" });

  if (!isOpen) return null;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleClose = () => { setStep(1); setSuccess(false); setForm({ nome: "", whatsapp: "", email: "", cargo: "" }); onClose(); };
  const handleSubmit = async () => { setLoading(true); const { error } = await supabase.from("leads").insert([form]); setLoading(false); if (!error) setSuccess(true); };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "1rem", backdropFilter: "blur(8px)" }} onClick={(e) => e.target === e.currentTarget && handleClose()}>
      <div style={{ background: "#fff", borderRadius: 24, padding: "2rem", width: "100%", maxWidth: 420, position: "relative", boxShadow: "0 40px 100px rgba(0,0,0,0.5)", maxHeight: "90vh", overflowY: "auto" }}>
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
              {[1, 2, 3].map((n) => (<div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, background: step >= n ? "#1452B0" : "#eee", color: step >= n ? "#fff" : "#999", transition: "all 0.2s" }}>{n}</div>{n < 3 && <div style={{ width: 24, height: 2, background: step > n ? "#1452B0" : "#eee", transition: "all 0.2s" }} />}</div>))}
            </div>
            <p style={{ textAlign: "center", color: "#999", fontSize: 13, marginBottom: 4 }}>Passo {step} de 3</p>
            <h2 style={{ textAlign: "center", fontSize: 22, fontWeight: 700, marginBottom: 4, color: "#111" }}>Preencha seus dados</h2>
            <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 24 }}>Para garantir sua vaga na reunião</p>
            {step === 1 && (<><label style={labelStyle}>Nome completo</label><input name="nome" placeholder="Ex: João Silva" value={form.nome} onChange={handleChange} style={inputStyle} /><label style={labelStyle}>WhatsApp</label><input name="whatsapp" placeholder="(64) 99999-9999" value={form.whatsapp} onChange={handleChange} style={inputStyle} /><button onClick={() => form.nome && form.whatsapp && setStep(2)} style={{ ...btnStyle, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}>Continuar →</button></>)}
            {step === 2 && (<><label style={labelStyle}>Email</label><input name="email" placeholder="seuemail@gmail.com" value={form.email} onChange={handleChange} style={inputStyle} /><label style={labelStyle}>Qual cargo você ocupa?</label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>{cargos.map(({ valor, emoji, label }) => (<button key={valor} onClick={() => setForm({ ...form, cargo: valor })} style={{ padding: "12px 8px", border: form.cargo === valor ? "2px solid #1452B0" : "2px solid #eee", borderRadius: 12, background: form.cargo === valor ? "#eff4ff" : "#fafafa", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><span style={{ fontSize: 24 }}>{emoji}</span><span style={{ fontSize: 12, fontWeight: 600, color: form.cargo === valor ? "#1452B0" : "#555" }}>{label}</span></button>))}</div><button onClick={() => form.email && form.cargo && setStep(3)} style={{ ...btnStyle, opacity: form.email && form.cargo ? 1 : 0.5 }}>Continuar →</button><button onClick={() => setStep(1)} style={backBtnStyle}>← Voltar</button></>)}
            {step === 3 && (<><div style={{ background: "#f9f9f9", borderRadius: 12, padding: "1rem", marginBottom: 16, fontSize: 14 }}>{[{ label: "Nome", value: form.nome }, { label: "WhatsApp", value: form.whatsapp }, { label: "Email", value: form.email }, { label: "Cargo", value: form.cargo }].map(({ label, value }) => (<div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}><span style={{ color: "#888" }}>{label}</span><span style={{ color: "#111", fontWeight: 500 }}>{value}</span></div>))}</div><button onClick={handleSubmit} disabled={loading} style={btnStyle}>{loading ? "Enviando..." : "✓ Confirmar agendamento"}</button><button onClick={() => setStep(2)} style={backBtnStyle}>← Voltar</button></>)}
          </>
        )}
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = { width: "100%", padding: "12px 16px", marginBottom: 16, border: "1.5px solid #e5e5e5", borderRadius: 10, fontSize: 15, boxSizing: "border-box", outline: "none", color: "#111" };
const labelStyle: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 500, color: "#444", marginBottom: 6 };
const btnStyle: React.CSSProperties = { width: "100%", padding: "14px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 8 };
const backBtnStyle: React.CSSProperties = { width: "100%", padding: "10px", background: "transparent", color: "#888", border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer" };

// ─── Wave SVG Background ──────────────────────────────────────────────────────
const WaveBg = () => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="w1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#1452B0" stopOpacity="0" /><stop offset="50%" stopColor="#1452B0" stopOpacity="0.18" /><stop offset="100%" stopColor="#1452B0" stopOpacity="0" /></linearGradient>
      <linearGradient id="w2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6366f1" stopOpacity="0" /><stop offset="50%" stopColor="#6366f1" stopOpacity="0.12" /><stop offset="100%" stopColor="#6366f1" stopOpacity="0" /></linearGradient>
      <linearGradient id="w3" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#0ea5e9" stopOpacity="0" /><stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.1" /><stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" /></linearGradient>
    </defs>
    <path d="M-100,450 C200,320 400,560 700,400 C900,280 1100,500 1540,380" stroke="url(#w1)" strokeWidth="1.5" fill="none" />
    <path d="M-100,500 C250,360 450,600 750,440 C950,320 1150,540 1540,430" stroke="url(#w1)" strokeWidth="1" fill="none" opacity="0.6" />
    <path d="M-100,380 C150,260 350,480 650,340 C850,240 1050,440 1540,310" stroke="url(#w2)" strokeWidth="1.5" fill="none" />
    <path d="M-100,340 C200,200 500,440 800,280 C1000,180 1200,380 1540,260" stroke="url(#w2)" strokeWidth="1" fill="none" opacity="0.5" />
    <path d="M-100,560 C300,420 600,640 900,480 C1100,380 1250,560 1540,460" stroke="url(#w3)" strokeWidth="1.5" fill="none" />
    <path d="M-100,600 C250,480 550,680 850,520 C1050,420 1250,600 1540,500" stroke="url(#w3)" strokeWidth="1" fill="none" opacity="0.5" />
  </svg>
);

// ─── Hero Section ─────────────────────────────────────────────────────────────
const HeroSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <style>{`
        @keyframes heroPulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes orbPulse { 0%,100%{opacity:0.55;transform:scale(1)} 50%{opacity:0.8;transform:scale(1.08)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }

        .hero-section {
          background: #05091a;
          padding-top: 160px;
          padding-bottom: 0;
          overflow: hidden;
          position: relative;
          min-height: 100vh;
        }

        .hero-orb-1 {
          position: absolute; width: 700px; height: 700px; border-radius: 50%;
          background: radial-gradient(circle, rgba(20,82,176,0.22) 0%, transparent 70%);
          top: -200px; left: -150px; pointer-events: none;
          animation: orbPulse 8s ease-in-out infinite;
        }
        .hero-orb-2 {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
          top: 50px; right: -100px; pointer-events: none;
          animation: orbPulse 10s ease-in-out infinite reverse;
        }
        .hero-orb-3 {
          position: absolute; width: 400px; height: 400px; border-radius: 50%;
          background: radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%);
          bottom: 100px; left: 40%; pointer-events: none;
          animation: orbPulse 12s ease-in-out infinite;
        }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 20px;
          background: rgba(20,82,176,0.12);
          border: 1px solid rgba(20,82,176,0.4);
          border-radius: 999px; margin-bottom: 28px;
          backdrop-filter: blur(8px);
        }

        .hero-title-gradient {
          background: linear-gradient(135deg, #fff 30%, #93b4ef 60%, #6366f1 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 6s linear infinite;
        }

        .hero-cta-primary {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 16px 36px;
          background: linear-gradient(135deg, #1452B0, #2563eb);
          color: #fff; border: none; border-radius: 12px;
          font-size: 16px; font-weight: 700; cursor: pointer;
          box-shadow: 0 0 40px rgba(20,82,176,0.5), 0 8px 24px rgba(0,0,0,0.3);
          transition: all 0.2s; letter-spacing: 0.01em;
          position: relative; overflow: hidden;
        }
        .hero-cta-primary::before {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0; transition: opacity 0.2s;
        }
        .hero-cta-primary:hover::before { opacity: 1; }
        .hero-cta-primary:hover { box-shadow: 0 0 60px rgba(20,82,176,0.7), 0 12px 32px rgba(0,0,0,0.4); transform: translateY(-1px); }

        .hero-stat-pill {
          display: flex; align-items: center; gap: 6px;
          color: rgba(255,255,255,0.45); font-size: 13px;
        }

        .hero-dashboard-wrap {
          max-width: 900px; margin: 60px auto 0;
          animation: floatUp 6s ease-in-out infinite;
          position: relative; z-index: 2;
        }

        .hero-device-frame {
          border-radius: 16px; overflow: hidden;
          background: #0d1117;
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow:
            0 0 0 1px rgba(20,82,176,0.3),
            0 0 80px rgba(20,82,176,0.25),
            0 0 200px rgba(99,102,241,0.15),
            0 32px 80px rgba(0,0,0,0.7);
        }

        .hero-device-bar {
          background: #161b22;
          padding: 12px 18px;
          display: flex; align-items: center; gap: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }

        .hero-device-url {
          flex: 1; margin: 0 14px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px; padding: 4px 14px;
          font-size: 12px; color: rgba(255,255,255,0.35);
          text-align: center; overflow: hidden;
          text-overflow: ellipsis; white-space: nowrap;
        }

        .hero-feature-chips {
          display: flex; justify-content: center; gap: 16px;
          flex-wrap: wrap; padding: 32px 20px 48px;
          position: relative; z-index: 2;
        }

        .hero-chip {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 20px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; color: rgba(255,255,255,0.7);
          font-size: 13px; font-weight: 600;
          backdrop-filter: blur(8px);
          transition: all 0.2s;
        }
        .hero-chip:hover {
          background: rgba(20,82,176,0.15);
          border-color: rgba(20,82,176,0.4);
          color: #fff;
        }
        .hero-chip-icon {
          width: 32px; height: 32px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px;
          background: rgba(20,82,176,0.2);
        }

        /* Bottom glow line */
        .hero-glow-line {
          position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(20,82,176,0.6), rgba(99,102,241,0.4), transparent);
        }

        @media (max-width: 500px) {
          .hero-section { padding-top: 100px !important; }
          .hero-orb-1, .hero-orb-2, .hero-orb-3 { width: 300px !important; height: 300px !important; }
          .hero-dashboard-wrap { margin-top: 40px !important; }
        }
        @media (max-width: 640px) {
          .hero-section { padding-top: 140px; }
          .hero-feature-chips { gap: 10px; }
        }
      `}</style>

      <section className="hero-section">
        {/* Gradient orbs */}
        <div className="hero-orb-1" />
        <div className="hero-orb-2" />
        <div className="hero-orb-3" />

        {/* Wave lines */}
        <WaveBg />

        {/* Subtle grid overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

        {/* Content */}
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px", textAlign: "center", position: "relative", zIndex: 2 }}>

          {/* Badge */}
          <div className="hero-badge">
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#1452B0", display: "inline-block", animation: "heroPulse 2s infinite", flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#93b4ef", letterSpacing: "0.1em" }}>
              PARA CORRETORES E IMOBILIÁRIAS BRASILEIRAS
            </span>
          </div>

          {/* Stars */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
            <span style={{ color: "#FBBF24", fontSize: 16, letterSpacing: 3 }}>★★★★★</span>
            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>4.9 · 450+ corretores ativos</span>
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 5.2rem)", fontWeight: 900, lineHeight: 1.06, marginBottom: 24, letterSpacing: "-0.03em" }}>
            <span className="hero-title-gradient">
              Organize seus leads.<br />
              Automatize o follow-up.<br />
              Feche mais.
            </span>
          </h1>

          {/* Subtitle */}
          <p style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", color: "rgba(255,255,255,0.5)", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.8 }}>
            Em uma <strong style={{ color: "rgba(255,255,255,0.85)", fontWeight: 700 }}>reunião 1:1</strong>, um especialista mostra como o Kelmor encaixa no seu processo comercial — do primeiro contato ao fechamento.
          </p>

          {/* CTA */}
          <div style={{ marginBottom: 32 }}>
            <button onClick={() => setModalOpen(true)} className="hero-cta-primary">
              Agendar demonstração →
            </button>
          </div>

          {/* Social proof pills */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, flexWrap: "wrap", marginBottom: 0 }}>
            {["20 vagas esta semana", "Reunião 1:1 com especialista", "Resposta em 2h úteis"].map((item) => (
              <span key={item} className="hero-stat-pill">
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#1452B0", display: "inline-block", flexShrink: 0 }} />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Dashboard */}
        <div className="hero-dashboard-wrap" style={{ padding: "0 20px" }}>
          <div className="hero-device-frame">
            <div className="hero-device-bar">
              <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57", display: "inline-block", flexShrink: 0 }} />
              <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e", display: "inline-block", flexShrink: 0 }} />
              <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840", display: "inline-block", flexShrink: 0 }} />
              <div className="hero-device-url">kelmorcrm.cloud/dashboard</div>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1L13 7L7 13M1 7H13" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
            <img src="/dashboard.png" alt="Kelmor Dashboard" style={{ width: "100%", display: "block" }} />
          </div>
        </div>

        {/* Feature chips */}
        <div className="hero-feature-chips">
          {[
            { icon: "🎯", label: "Pipeline de Leads" },
            { icon: "🤖", label: "Follow-up Automático" },
            { icon: "📱", label: "WhatsApp Integrado" },
            { icon: "📊", label: "Métricas em Tempo Real" },
            { icon: "🏠", label: "Carteira de Imóveis" },
            { icon: "💰", label: "Controle de Comissões" },
          ].map((c) => (
            <div key={c.label} className="hero-chip">
              <span className="hero-chip-icon">{c.icon}</span>
              {c.label}
            </div>
          ))}
        </div>

        <div className="hero-glow-line" />
      </section>

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default HeroSection;
