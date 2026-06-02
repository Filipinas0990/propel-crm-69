import { useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  MessageSquare,
  Calendar,
  History,
  Workflow,
  UserCheck,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import KelmorLogo from "@/components/KelmorLogo";
import { supabase } from "@/lib/supabaseClient";

// ── Brand colors ─────────────────────────────────────────────
const G = {
  bgSoft: "#eff4ff",
  primary: "#1452B0",
  primaryDark: "#0f3d8a",
  ink: "#05091a",
  inkSoft: "#2d3142",
};

// ── Modal ────────────────────────────────────────────────────
const cargos = [
  { valor: "Corretor Autônomo", emoji: "🏠", label: "Corretor Autônomo" },
  { valor: "Imobiliária", emoji: "🏢", label: "Imobiliária" },
  { valor: "Gestor Comercial", emoji: "📊", label: "Gestor Comercial" },
  { valor: "Outro", emoji: "👤", label: "Outro" },
];

const inp: React.CSSProperties = {
  width: "100%", padding: "12px 16px", marginBottom: 16,
  border: "1.5px solid #e5e5e5", borderRadius: 10, fontSize: 15,
  boxSizing: "border-box", outline: "none", color: "#111",
};
const lbl: React.CSSProperties = {
  display: "block", fontSize: 13, fontWeight: 500, color: "#444", marginBottom: 6,
};
const btnS: React.CSSProperties = {
  width: "100%", padding: "14px", background: G.primary, color: "#fff",
  border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600,
  cursor: "pointer", marginBottom: 8,
};
const bkS: React.CSSProperties = {
  width: "100%", padding: "10px", background: "transparent", color: "#888",
  border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer",
};

const Modal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ nome: "", whatsapp: "", email: "", cargo: "" });
  if (!isOpen) return null;
  const ch = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const close = () => {
    setStep(1); setSuccess(false);
    setForm({ nome: "", whatsapp: "", email: "", cargo: "" });
    onClose();
  };
  const submit = async () => {
    setLoading(true);
    await supabase.from("leads").insert([form]);
    setLoading(false);
    setSuccess(true);
  };
  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "1rem" }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div style={{ background: "#fff", borderRadius: 20, padding: "2rem", width: "100%", maxWidth: 420, position: "relative", boxShadow: "0 32px 80px rgba(0,0,0,0.25)" }}>
        <button onClick={close} style={{ position: "absolute", top: 16, right: 16, background: "#f1f1f1", border: "none", borderRadius: "50%", width: 32, height: 32, fontSize: 18, cursor: "pointer", color: "#666" }}>×</button>
        {success ? (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: "#111" }}>Agendamento confirmado!</h2>
            <p style={{ color: "#666", marginBottom: 24 }}>Entraremos em contato em breve pelo WhatsApp.</p>
            <button onClick={close} style={btnS}>Fechar</button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
              {[1, 2, 3].map((n) => (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, background: step >= n ? G.primary : "#eee", color: step >= n ? "#fff" : "#999" }}>{n}</div>
                  {n < 3 && <div style={{ width: 24, height: 2, background: step > n ? G.primary : "#eee" }} />}
                </div>
              ))}
            </div>
            <h2 style={{ textAlign: "center", fontSize: 22, fontWeight: 700, marginBottom: 4, color: "#111" }}>Preencha seus dados</h2>
            <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 24 }}>Para garantir sua vaga na reunião</p>
            {step === 1 && (
              <>
                <label style={lbl}>Nome completo</label>
                <input name="nome" placeholder="Ex: João Silva" value={form.nome} onChange={ch} style={inp} />
                <label style={lbl}>WhatsApp</label>
                <input name="whatsapp" placeholder="(11) 99999-9999" value={form.whatsapp} onChange={ch} style={inp} />
                <button onClick={() => form.nome && form.whatsapp && setStep(2)} style={{ ...btnS, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}>Continuar →</button>
              </>
            )}
            {step === 2 && (
              <>
                <label style={lbl}>Email</label>
                <input name="email" placeholder="seuemail@empresa.com" value={form.email} onChange={ch} style={inp} />
                <label style={lbl}>Qual é o seu perfil?</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                  {cargos.map(({ valor, emoji, label }) => (
                    <button key={valor} onClick={() => setForm({ ...form, cargo: valor })} style={{ padding: "12px 8px", border: form.cargo === valor ? `2px solid ${G.primary}` : "2px solid #eee", borderRadius: 12, background: form.cargo === valor ? "#eff4ff" : "#fafafa", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 24 }}>{emoji}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: form.cargo === valor ? G.primaryDark : "#555" }}>{label}</span>
                    </button>
                  ))}
                </div>
                <button onClick={() => form.email && form.cargo && setStep(3)} style={{ ...btnS, opacity: form.email && form.cargo ? 1 : 0.5 }}>Continuar →</button>
                <button onClick={() => setStep(1)} style={bkS}>← Voltar</button>
              </>
            )}
            {step === 3 && (
              <>
                <div style={{ background: "#f9f9f9", borderRadius: 12, padding: "1rem", marginBottom: 16, fontSize: 14 }}>
                  {[{ label: "Nome", value: form.nome }, { label: "WhatsApp", value: form.whatsapp }, { label: "Email", value: form.email }, { label: "Perfil", value: form.cargo }].map(({ label, value }) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}>
                      <span style={{ color: "#888" }}>{label}</span>
                      <span style={{ color: "#111", fontWeight: 500 }}>{value}</span>
                    </div>
                  ))}
                </div>
                <button onClick={submit} disabled={loading} style={btnS}>{loading ? "Enviando..." : "✓ Confirmar agendamento"}</button>
                <button onClick={() => setStep(2)} style={bkS}>← Voltar</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// ── Page ─────────────────────────────────────────────────────
const WhatsappPage = () => {
  const [modal, setModal] = useState(false);

  return (
    <>
      <main className="min-h-screen" style={{ background: "#0a0a0a" }}>
        <Navbar />
        {/* sections added in subsequent tasks */}
      </main>

      <Modal isOpen={modal} onClose={() => setModal(false)} />

      {/* Sticky CTA — mobile only */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-3" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.98) 70%, transparent)" }}>
        <div className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3" style={{ background: G.primary, boxShadow: `0 -4px 30px ${G.primary}55` }}>
          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/70 mb-0.5">NUNCA MAIS PERCA UM LEAD</p>
            <p className="text-sm font-semibold text-white leading-tight">Seu WhatsApp não pode dormir.</p>
          </div>
          <button
            onClick={() => setModal(true)}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-xs font-bold transition-all active:scale-95"
            style={{ color: G.primaryDark }}
          >
            Agendar
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </>
  );
};

export default WhatsappPage;
