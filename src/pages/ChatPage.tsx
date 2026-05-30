import { useState } from "react";
import { ArrowRight, MessageCircle, Mail, LayoutGrid, Users, Zap, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import KelmorLogo from "@/components/KelmorLogo";
import { supabase } from "@/lib/supabaseClient";

/* ── Modal ─────────────────────────────────────────────── */
const cargos = [
  { valor: "Gerente de Atendimento", emoji: "🎧", label: "Gerente de Atendimento" },
  { valor: "Dono de Empresa", emoji: "🏢", label: "Dono de Empresa" },
  { valor: "Analista de Suporte", emoji: "💻", label: "Analista de Suporte" },
  { valor: "Outro", emoji: "👤", label: "Outro" },
];
const inp: React.CSSProperties = { width: "100%", padding: "12px 16px", marginBottom: 16, border: "1.5px solid #e5e5e5", borderRadius: 10, fontSize: 15, boxSizing: "border-box", outline: "none", color: "#111" };
const lbl: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 500, color: "#444", marginBottom: 6 };
const btnS: React.CSSProperties = { width: "100%", padding: "14px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 8 };
const bkS: React.CSSProperties = { width: "100%", padding: "10px", background: "transparent", color: "#888", border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer" };

const Modal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ nome: "", whatsapp: "", email: "", cargo: "" });
  if (!isOpen) return null;
  const ch = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });
  const close = () => { setStep(1); setSuccess(false); setForm({ nome: "", whatsapp: "", email: "", cargo: "" }); onClose(); };
  const submit = async () => { setLoading(true); await supabase.from("leads").insert([form]); setLoading(false); setSuccess(true); };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "1rem" }} onClick={e => e.target === e.currentTarget && close()}>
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
              {[1, 2, 3].map(n => (<div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, background: step >= n ? "#1452B0" : "#eee", color: step >= n ? "#fff" : "#999" }}>{n}</div>{n < 3 && <div style={{ width: 24, height: 2, background: step > n ? "#1452B0" : "#eee" }} />}</div>))}
            </div>
            <h2 style={{ textAlign: "center", fontSize: 22, fontWeight: 700, marginBottom: 4, color: "#111" }}>Preencha seus dados</h2>
            <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 24 }}>Para garantir sua vaga na reunião</p>
            {step === 1 && (<><label style={lbl}>Nome completo</label><input name="nome" placeholder="Ex: João Silva" value={form.nome} onChange={ch} style={inp} /><label style={lbl}>WhatsApp</label><input name="whatsapp" placeholder="(11) 99999-9999" value={form.whatsapp} onChange={ch} style={inp} /><button onClick={() => form.nome && form.whatsapp && setStep(2)} style={{ ...btnS, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}>Continuar →</button></>)}
            {step === 2 && (<><label style={lbl}>Email</label><input name="email" placeholder="seuemail@empresa.com" value={form.email} onChange={ch} style={inp} /><label style={lbl}>Qual é o seu perfil?</label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>{cargos.map(({ valor, emoji, label }) => (<button key={valor} onClick={() => setForm({ ...form, cargo: valor })} style={{ padding: "12px 8px", border: form.cargo === valor ? "2px solid #1452B0" : "2px solid #eee", borderRadius: 12, background: form.cargo === valor ? "#eff4ff" : "#fafafa", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><span style={{ fontSize: 24 }}>{emoji}</span><span style={{ fontSize: 12, fontWeight: 600, color: form.cargo === valor ? "#1452B0" : "#555" }}>{label}</span></button>))}</div><button onClick={() => form.email && form.cargo && setStep(3)} style={{ ...btnS, opacity: form.email && form.cargo ? 1 : 0.5 }}>Continuar →</button><button onClick={() => setStep(1)} style={bkS}>← Voltar</button></>)}
            {step === 3 && (<><div style={{ background: "#f9f9f9", borderRadius: 12, padding: "1rem", marginBottom: 16, fontSize: 14 }}>{[{ label: "Nome", value: form.nome }, { label: "WhatsApp", value: form.whatsapp }, { label: "Email", value: form.email }, { label: "Perfil", value: form.cargo }].map(({ label, value }) => (<div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}><span style={{ color: "#888" }}>{label}</span><span style={{ color: "#111", fontWeight: 500 }}>{value}</span></div>))}</div><button onClick={submit} disabled={loading} style={btnS}>{loading ? "Enviando..." : "✓ Confirmar agendamento"}</button><button onClick={() => setStep(2)} style={bkS}>← Voltar</button></>)}
          </>
        )}
      </div>
    </div>
  );
};

/* ── iPhone Mockup ─────────────────────────────────────── */
const PhoneMockup = () => (
  <div style={{ position: "relative", display: "inline-block" }}>
    {/* Phone shell */}
    <div style={{ width: 280, background: "#111", borderRadius: 44, padding: "12px", boxShadow: "0 40px 100px rgba(0,0,0,0.22), 0 0 0 1px rgba(255,255,255,0.08)" }}>
      {/* Screen */}
      <div style={{ background: "#fff", borderRadius: 36, overflow: "hidden" }}>
        {/* Status bar */}
        <div style={{ background: "#fff", padding: "14px 20px 4px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#111" }}>9:41</span>
          <div style={{ width: 80, height: 14, background: "#111", borderRadius: 20 }} />
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <span style={{ fontSize: 10, color: "#111" }}>●●●</span>
          </div>
        </div>

        {/* WhatsApp header */}
        <div style={{ background: "#1452B0", padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 18 }}>‹</div>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 13, color: "#fff", fontWeight: 700 }}>K</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>Speedchat</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.75)" }}>online</div>
          </div>
          <div style={{ display: "flex", gap: 14, color: "rgba(255,255,255,0.8)" }}>
            <span style={{ fontSize: 16 }}>📹</span>
            <span style={{ fontSize: 16 }}>📞</span>
          </div>
        </div>

        {/* Chat area */}
        <div style={{ background: "#e5ddd5", minHeight: 380, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 8, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8bfb0' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}>

          {/* Day label */}
          <div style={{ textAlign: "center", margin: "4px 0" }}>
            <span style={{ fontSize: 11, background: "rgba(225,245,254,0.8)", color: "#555", padding: "3px 12px", borderRadius: 10, fontWeight: 500 }}>Hoje</span>
          </div>

          {/* Incoming message */}
          <div style={{ alignSelf: "flex-start", maxWidth: "75%" }}>
            <div style={{ background: "#fff", borderRadius: "0 12px 12px 12px", padding: "8px 12px", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
              <p style={{ fontSize: 13, color: "#111", margin: 0, lineHeight: 1.5 }}>Boa tarde, gostaria de saber mais sobre os planos 😊</p>
              <div style={{ fontSize: 10, color: "#aaa", marginTop: 4, textAlign: "right" }}>11:42 ✓</div>
            </div>
          </div>

          {/* Incoming 2 */}
          <div style={{ alignSelf: "flex-start", maxWidth: "75%" }}>
            <div style={{ background: "#fff", borderRadius: "0 12px 12px 12px", padding: "8px 12px", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
              <p style={{ fontSize: 13, color: "#111", margin: 0 }}>Pode me enviar uma proposta?</p>
              <div style={{ fontSize: 10, color: "#aaa", marginTop: 4, textAlign: "right" }}>11:43 ✓✓</div>
            </div>
          </div>

          {/* AI response */}
          <div style={{ alignSelf: "flex-end", maxWidth: "80%" }}>
            <div style={{ background: "#dcf8c6", borderRadius: "12px 0 12px 12px", padding: "8px 12px", boxShadow: "0 1px 2px rgba(0,0,0,0.1)", display: "flex", alignItems: "flex-start", gap: 8 }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#1452B0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                <span style={{ fontSize: 9, color: "#fff", fontWeight: 800 }}>IA</span>
              </div>
              <div>
                <p style={{ fontSize: 13, color: "#111", margin: 0, lineHeight: 1.5, fontWeight: 600 }}>Atendimento automático</p>
                <p style={{ fontSize: 12, color: "#333", margin: "2px 0 0", lineHeight: 1.4 }}>Olá! Vou te ajudar agora mesmo. Qual plano te interessa mais?</p>
                <div style={{ fontSize: 10, color: "#aaa", marginTop: 4, textAlign: "right" }}>11:43 ✓✓</div>
              </div>
            </div>
          </div>

          {/* Incoming 3 */}
          <div style={{ alignSelf: "flex-start", maxWidth: "70%" }}>
            <div style={{ background: "#fff", borderRadius: "0 12px 12px 12px", padding: "8px 12px", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
              <p style={{ fontSize: 13, color: "#111", margin: 0 }}>O Pro! Quanto custa? 🤔</p>
              <div style={{ fontSize: 10, color: "#aaa", marginTop: 4, textAlign: "right" }}>11:44 ✓</div>
            </div>
          </div>
        </div>

        {/* Input bar */}
        <div style={{ background: "#f0f0f0", padding: "8px 10px", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ flex: 1, background: "#fff", borderRadius: 24, padding: "8px 14px", fontSize: 12, color: "#bbb" }}>Mensagem</div>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#1452B0", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 16 }}>🎤</span>
          </div>
        </div>
      </div>
    </div>

    {/* Floating badge */}
    <div style={{ position: "absolute", top: 60, right: -56, background: "#fff", borderRadius: 14, padding: "10px 14px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", border: "1px solid rgba(0,0,0,0.06)", minWidth: 140 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#05091a", marginBottom: 3 }}>3 canais ativos</div>
      <div style={{ display: "flex", gap: 6 }}>
        {["💬", "📧", "💻"].map(e => <span key={e} style={{ fontSize: 16 }}>{e}</span>)}
      </div>
    </div>

    <div style={{ position: "absolute", bottom: 80, left: -60, background: "#fff", borderRadius: 14, padding: "10px 14px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", border: "1px solid rgba(0,0,0,0.06)" }}>
      <div style={{ fontSize: 11, color: "#aaa", marginBottom: 2 }}>Satisfação</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: "#059669" }}>97% ⭐</div>
    </div>
  </div>
);

/* ── Page ──────────────────────────────────────────────── */
const ChatPage = () => {
  const [modal, setModal] = useState(false);

  return (
    <>
      <div className="min-h-screen" style={{ background: "radial-gradient(ellipse 100% 55% at 50% -5%, #dbeafe 0%, #eff6ff 40%, #ffffff 72%)" }}>
        <Navbar />

        {/* ── HERO ─────────────────────────────────────── */}
        <section style={{ maxWidth: 1160, margin: "0 auto", padding: "150px 32px 100px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>

          {/* Left */}
          <div>
            {/* Small icon */}
            <div style={{ marginBottom: 28 }}>
              <ArrowRight size={22} color="#1452B0" />
            </div>

            <h1 style={{ margin: "0 0 24px", letterSpacing: "-0.02em" }}>
              {/* Setup — question, lighter */}
              <span style={{ display: "block", fontSize: "clamp(1rem, 1.8vw, 1.25rem)", fontWeight: 500, color: "rgba(45,49,66,0.55)", lineHeight: 1.55, marginBottom: 14 }}>
                Seu atendimento ainda depende<br />de uma pessoa disponível?
              </span>
              {/* Punchline — big and bold */}
              <span style={{ display: "block", fontSize: "clamp(1.9rem, 4vw, 3.2rem)", fontWeight: 900, color: "#05091a", lineHeight: 1.08 }}>
                Enquanto você descansa,<br />
                seu concorrente está<br />
                <span style={{ background: "linear-gradient(135deg, #1452B0 0%, #3b82f6 60%)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  vendendo o DOBRO.
                </span>
              </span>
            </h1>

            <p style={{ fontSize: 16, color: "rgba(45,49,66,0.7)", lineHeight: 1.75, maxWidth: 400, marginBottom: 32 }}>
              Solução simples que centraliza WhatsApp, e-mail e chat em um único painel. Sem alterar sua rotina, sem complicação.
            </p>

            {/* CTA */}
            <button
              onClick={() => setModal(true)}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "15px 32px", background: "linear-gradient(135deg, #1452B0, #2563eb)", color: "#fff", border: "none", borderRadius: 999, fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 12px 32px rgba(20,82,176,0.35)", marginBottom: 16 }}
            >
              Ver demonstração
              <ArrowRight size={16} />
            </button>

            {/* Trust badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 16px", background: "#fff", borderRadius: 12, border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginLeft: 12 }}>
              <span style={{ fontSize: 18 }}>💬</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#05091a" }}>WhatsApp Oficial</div>
                <div style={{ fontSize: 10, color: "#aaa" }}>Parceiro verificado pela Meta</div>
              </div>
            </div>
          </div>

          {/* Right — phone */}
          <div style={{ display: "flex", justifyContent: "center", paddingRight: 48 }}>
            <PhoneMockup />
          </div>
        </section>

        {/* ── LOGO STRIP ───────────────────────────────── */}
        <div style={{ textAlign: "center", padding: "0 24px 80px" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(5,9,26,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>
            Mais de 2.000 empresas já centralizam seu atendimento com a kelmor
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 32px", opacity: 0.35 }}>
            {["Imovix", "Habitar", "Lumen", "Solar", "Atrium", "Verso", "Morada", "Urbana"].map(l => (
              <span key={l} style={{ fontSize: 19, fontWeight: 800, color: "#05091a", letterSpacing: "-0.02em" }}>{l}</span>
            ))}
          </div>
        </div>

        {/* ── COMPARAÇÃO ───────────────────────────────── */}
        <section style={{ padding: "80px 32px 60px", background: "#fff" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>

            {/* Headline */}
            <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 900, color: "#05091a", lineHeight: 1.15, marginBottom: 48 }}>
              Automatize seu WhatsApp e<br />
              <span style={{ color: "#1452B0" }}>atenda apenas leads qualificados</span>
            </h2>

            {/* Table */}
            <div style={{ border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 16, overflow: "hidden" }}>
              {/* Header row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                <div style={{ padding: "18px 28px", borderBottom: "1.5px solid rgba(0,0,0,0.08)", borderRight: "1.5px solid rgba(0,0,0,0.08)" }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#05091a" }}>Outras soluções</span>
                </div>
                <div style={{ padding: "18px 28px", borderBottom: "1.5px solid rgba(0,0,0,0.08)", background: "rgba(20,82,176,0.05)", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#05091a" }}>Speedchat</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#1452B0", background: "rgba(20,82,176,0.1)", border: "1.5px solid rgba(20,82,176,0.2)", padding: "3px 12px", borderRadius: 999 }}>by kelmor</span>
                </div>
              </div>

              {/* Rows */}
              {[
                { bad: "Pagamento por disparos ou janelas de conversas", good: "Pacote fixo por volume de contatos" },
                { bad: "+R$2.000 por mês e mínimo de 5 atendentes", good: "Planos acessíveis a partir de 100 contatos por mês" },
                { bad: "Alto custo de implementação da plataforma", good: "Implementação com gerente de contas exclusivo" },
                { bad: "Plataforma criada para SAC e suporte", good: "Plataforma criada para times de marketing e vendas" },
              ].map((row, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: i < 3 ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
                  <div style={{ padding: "18px 28px", borderRight: "1.5px solid rgba(0,0,0,0.08)", display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ width: 22, height: 22, borderRadius: "50%", border: "2px solid #ef4444", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: "#ef4444", fontSize: 13, fontWeight: 700, lineHeight: 1 }}>×</span>
                    </span>
                    <span style={{ fontSize: 13, color: "rgba(45,49,66,0.75)" }}>{row.bad}</span>
                  </div>
                  <div style={{ padding: "18px 28px", background: "rgba(20,82,176,0.04)", display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ width: 22, height: 22, borderRadius: "50%", border: "2px solid #1452B0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: "#1452B0", fontSize: 13, fontWeight: 700, lineHeight: 1 }}>✓</span>
                    </span>
                    <span style={{ fontSize: 13, color: "#05091a", fontWeight: 500 }}>{row.good}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA strip */}
            <div style={{ marginTop: 24, background: "#f8faff", border: "1.5px solid rgba(20,82,176,0.1)", borderRadius: 16, padding: "24px 28px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 6, alignItems: "flex-end", flexShrink: 0 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(20,82,176,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageCircle size={18} color="#1452B0" strokeWidth={1.8} />
                </div>
                <div style={{ width: 38, height: 38, borderRadius: 12, background: "#1452B0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageCircle size={20} color="#fff" strokeWidth={1.8} />
                </div>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(20,82,176,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageCircle size={14} color="#1452B0" strokeWidth={1.8} />
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 17, fontWeight: 700, color: "#05091a", margin: "0 0 4px" }}>
                  Pronto para <span style={{ color: "#1452B0" }}>qualificar seus leads</span> automaticamente?
                </p>
                <p style={{ fontSize: 13, color: "rgba(45,49,66,0.6)", margin: 0 }}>Configuração simples e rápida, descubra a diferença hoje mesmo.</p>
              </div>
              <button
                onClick={() => setModal(true)}
                style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 28px", background: "linear-gradient(135deg, #1452B0, #2563eb)", color: "#fff", border: "none", borderRadius: 999, fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 24px rgba(20,82,176,0.3)", whiteSpace: "nowrap" }}
              >
                Ver demonstração →
              </button>
            </div>

          </div>
        </section>

        {/* ── MÓDULOS ──────────────────────────────────── */}
        <section style={{ padding: "80px 32px", background: "#fff" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>

            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 900, color: "#05091a", lineHeight: 1.15, marginBottom: 8 }}>
                Plataforma pensada para você<br />
                <span style={{ color: "#1452B0" }}>vender mais no WhatsApp</span>
              </h2>
              <p style={{ fontSize: 15, color: "rgba(45,49,66,0.6)", marginTop: 12 }}>Escolha quais módulos quer contratar para sua operação</p>
            </div>

            {/* Top row — 2 cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>

              {/* Módulo 1 */}
              <div style={{ background: "#fff", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 20, padding: "28px", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1452B0" }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#1452B0", letterSpacing: "0.1em" }}>MÓDULO 1: PLATAFORMA DE ATENDIMENTO</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: "#05091a", lineHeight: 1.2, marginBottom: 20 }}>
                  Centralize seus atendimentos<br />em uma única plataforma
                </h3>

                {/* Mini chat UI */}
                <div style={{ background: "#f8f9fb", borderRadius: 14, border: "1px solid rgba(0,0,0,0.06)", overflow: "hidden", marginBottom: 20 }}>
                  {/* sidebar + chat split */}
                  <div style={{ display: "flex", height: 220 }}>
                    {/* contacts */}
                    <div style={{ width: 180, borderRight: "1px solid rgba(0,0,0,0.06)", padding: "8px 0" }}>
                      {[
                        { name: "Lucas Araújo", sub: "Como posso te ajuda...", badge: null },
                        { name: "Gilberto Souza", sub: "Meu email é gilberto.souza...", badge: 1 },
                        { name: "Rafa Soares", sub: "Tenho uma dúvida sobre a...", badge: 3 },
                        { name: "Leticia Moreira", sub: "Qual é a sua dúvida?", badge: null },
                        { name: "Aline Pavan", sub: "Quantas pessoas trab...", badge: null },
                      ].map((c, i) => (
                        <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", background: i === 0 ? "rgba(20,82,176,0.06)" : "transparent" }}>
                          <div style={{ width: 28, height: 28, borderRadius: "50%", background: `hsl(${i * 50 + 200},60%,70%)`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>{c.name[0]}</span>
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 11, fontWeight: 600, color: "#05091a" }}>{c.name}</div>
                            <div style={{ fontSize: 10, color: "#aaa", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.sub}</div>
                          </div>
                          {c.badge && <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#1452B0", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 9, color: "#fff", fontWeight: 700 }}>{c.badge}</span></div>}
                        </div>
                      ))}
                    </div>
                    {/* chat panel */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ padding: "8px 12px", borderBottom: "1px solid rgba(0,0,0,0.06)", fontSize: 12, fontWeight: 600, color: "#05091a" }}>Lucas Araújo <span style={{ fontSize: 10, color: "#aaa", fontWeight: 400 }}>• WhatsApp</span></div>
                      <div style={{ flex: 1, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
                        <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "0 8px 8px 8px", padding: "6px 10px", fontSize: 11, color: "#333", boxShadow: "0 1px 2px rgba(0,0,0,0.08)" }}>Oi, bom tarde</div>
                        <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "0 8px 8px 8px", padding: "6px 10px", fontSize: 11, color: "#333", boxShadow: "0 1px 2px rgba(0,0,0,0.08)" }}>Oi, bom tarde, tudo bem?</div>
                        <div style={{ alignSelf: "flex-end", background: "#1452B0", borderRadius: "8px 0 8px 8px", padding: "6px 10px", fontSize: 11, color: "#fff" }}>Como posso te ajudar?</div>
                      </div>
                      <div style={{ padding: "6px 10px", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", gap: 6, alignItems: "center" }}>
                        <div style={{ flex: 1, background: "#fff", borderRadius: 20, padding: "5px 10px", fontSize: 10, color: "#bbb", border: "1px solid rgba(0,0,0,0.08)" }}>Escreva sua resposta. Digite "/" para uma resposta pronta</div>
                        <button style={{ padding: "5px 12px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 8, fontSize: 10, fontWeight: 600, cursor: "pointer" }}>Enviar</button>
                      </div>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "rgba(45,49,66,0.65)", lineHeight: 1.6 }}>Adicione seu número, traga sua equipe e comece a atender imediatamente. Transforme o atendimento no seu WhatsApp em uma máquina de vendas.</p>
              </div>

              {/* Módulo 2 */}
              <div style={{ background: "#fff", border: "1.5px solid rgba(0,0,0,0.08)", borderRadius: 20, padding: "28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#7c3aed" }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#7c3aed", letterSpacing: "0.1em" }}>MÓDULO 2: CHATBOT DE QUALIFICAÇÃO</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: "#05091a", lineHeight: 1.2, marginBottom: 20 }}>
                  Qualifique seus leads<br />de forma automática
                </h3>

                {/* Split-screen product mockup */}
                <div style={{ marginBottom: 20, borderRadius: 16, overflow: "hidden", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 20px 60px rgba(20,82,176,0.12), 0 4px 16px rgba(0,0,0,0.06)" }}>
                  <div style={{ display: "flex", height: 320 }}>

                    {/* Left — agent panel */}
                    <div style={{ width: 200, background: "#1452B0", display: "flex", flexDirection: "column" }}>
                      {/* agent header */}
                      <div style={{ padding: "14px 14px 10px", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <span style={{ fontSize: 13, color: "#fff", fontWeight: 700 }}>A</span>
                          </div>
                          <div>
                            <div style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>Ana do Speedchat</div>
                            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)" }}>● Online agora</div>
                          </div>
                        </div>
                      </div>
                      {/* conversation list */}
                      <div style={{ flex: 1, padding: "8px 0", overflowY: "hidden" }}>
                        {[
                          { name: "Martha S.", msg: "Oi, pode me ajudar?", time: "agora", active: true },
                          { name: "Carlos M.", msg: "Preciso de suporte", time: "2m", active: false },
                          { name: "Júlia R.", msg: "Obrigada!", time: "5m", active: false },
                          { name: "Felipe A.", msg: "Quando fica pronto?", time: "12m", active: false },
                        ].map((c) => (
                          <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: c.active ? "rgba(255,255,255,0.15)" : "transparent", cursor: "pointer" }}>
                            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              <span style={{ fontSize: 11, color: "#fff", fontWeight: 700 }}>{c.name[0]}</span>
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ display: "flex", justifyContent: "space-between" }}>
                                <span style={{ fontSize: 11, color: "#fff", fontWeight: 600 }}>{c.name}</span>
                                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>{c.time}</span>
                              </div>
                              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.msg}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      {/* input */}
                      <div style={{ padding: "10px 12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                        <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 20, padding: "7px 12px", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Digite "/" para resposta rápida</div>
                      </div>
                    </div>

                    {/* Right — WhatsApp view */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#fff" }}>
                      {/* WA header */}
                      <div style={{ background: "#075e54", padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, marginRight: 2 }}>‹</div>
                        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span style={{ fontSize: 12, color: "#fff", fontWeight: 700 }}>M</span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>Martha</div>
                          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>online</div>
                        </div>
                        <div style={{ display: "flex", gap: 14, color: "rgba(255,255,255,0.8)", fontSize: 14 }}>
                          <span>🎥</span><span>📞</span>
                        </div>
                      </div>

                      {/* Date label */}
                      <div style={{ background: "#e5ddd5", flex: 1, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 7 }}>
                        <div style={{ textAlign: "center", marginBottom: 4 }}>
                          <span style={{ fontSize: 10, background: "rgba(225,245,254,0.8)", color: "#555", padding: "2px 10px", borderRadius: 8 }}>Sex, Jul 26</span>
                        </div>

                        {/* Messages */}
                        <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "0 10px 10px 10px", padding: "7px 10px", maxWidth: "80%", boxShadow: "0 1px 2px rgba(0,0,0,0.08)" }}>
                          <div style={{ width: 120, height: 8, background: "#ddd", borderRadius: 4, marginBottom: 4 }} />
                          <div style={{ width: 80, height: 8, background: "#eee", borderRadius: 4 }} />
                        </div>
                        <div style={{ alignSelf: "flex-end", background: "#1452B0", borderRadius: "10px 0 10px 10px", padding: "7px 10px", maxWidth: "75%", boxShadow: "0 1px 2px rgba(0,0,0,0.08)" }}>
                          <div style={{ width: 100, height: 8, background: "rgba(255,255,255,0.4)", borderRadius: 4, marginBottom: 4 }} />
                          <div style={{ width: 60, height: 8, background: "rgba(255,255,255,0.3)", borderRadius: 4 }} />
                        </div>
                        <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "0 10px 10px 10px", padding: "7px 10px", maxWidth: "85%", boxShadow: "0 1px 2px rgba(0,0,0,0.08)" }}>
                          <div style={{ width: 140, height: 8, background: "#ddd", borderRadius: 4, marginBottom: 4 }} />
                          <div style={{ width: 90, height: 8, background: "#eee", borderRadius: 4 }} />
                        </div>
                        <div style={{ alignSelf: "flex-end", background: "#1452B0", borderRadius: "10px 0 10px 10px", padding: "7px 10px", maxWidth: "80%", boxShadow: "0 1px 2px rgba(0,0,0,0.08)" }}>
                          <div style={{ width: 110, height: 8, background: "rgba(255,255,255,0.4)", borderRadius: 4 }} />
                        </div>
                        <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "0 10px 10px 10px", padding: "7px 10px", maxWidth: "70%", boxShadow: "0 1px 2px rgba(0,0,0,0.08)" }}>
                          <div style={{ width: 80, height: 8, background: "#ddd", borderRadius: 4 }} />
                        </div>
                      </div>

                      {/* Input */}
                      <div style={{ padding: "8px 10px", background: "#f0f0f0", display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ fontSize: 16, color: "#555" }}>+</span>
                        <div style={{ flex: 1, background: "#fff", borderRadius: 24, padding: "7px 12px", fontSize: 11, color: "#bbb" }}>Mensagem</div>
                        <span style={{ fontSize: 14, color: "#555" }}>📎</span>
                        <span style={{ fontSize: 14, color: "#555" }}>📷</span>
                        <span style={{ fontSize: 14, color: "#555" }}>🎤</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "rgba(45,49,66,0.65)", lineHeight: 1.6 }}>Crie fluxos de conversas com as melhores práticas de conversão e dobre sua geração de leads qualificados no WhatsApp e no site.</p>
              </div>
            </div>

            {/* Módulo 3 — full width blue */}
            <div style={{ background: "linear-gradient(135deg, #1452B0 0%, #1d4ed8 60%, #2563eb 100%)", borderRadius: 20, padding: "28px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "center", position: "relative", overflow: "hidden" }}>
              {/* glow */}
              <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.12), transparent 70%)", pointerEvents: "none" }} />

              {/* Left */}
              <div style={{ position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: "rgba(255,255,255,0.8)" }} />
                  <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.7)", letterSpacing: "0.1em" }}>MÓDULO 3: AGENTES DE IA PARA WHATSAPP</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: 12 }}>
                  Crie agentes de IA para<br />qualificar, responder e<br />agendar reuniões
                </h3>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, marginBottom: 18 }}>
                  Atenda e responda dúvidas com Agentes de IA treinados com o conhecimento da sua empresa e agende reuniões com leads qualificados.
                </p>
                <button onClick={() => setModal(true)} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "#fff", color: "#1452B0", border: "none", borderRadius: 999, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                  Ver demonstração →
                </button>
              </div>

              {/* Right — phone + ratings */}
              <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center" }}>
                {/* Phone */}
                <div style={{ width: 155, background: "#0f0f0f", borderRadius: 30, padding: "7px", boxShadow: "0 20px 50px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.07)", flexShrink: 0 }}>
                  <div style={{ background: "#0f0f0f", height: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 40, height: 6, background: "#000", borderRadius: 10 }} />
                  </div>
                  <div style={{ background: "#fff", borderRadius: 23, overflow: "hidden" }}>
                    <div style={{ background: "#075e54", padding: "7px 10px", display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg,#1452B0,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ fontSize: 9, color: "#fff", fontWeight: 800 }}>S</span>
                      </div>
                      <div>
                        <div style={{ fontSize: 9, color: "#fff", fontWeight: 600 }}>Martha - Speedchat</div>
                        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.7)" }}>● online</div>
                      </div>
                    </div>
                    <div style={{ background: "#e5ddd5", padding: "7px 6px", minHeight: 150, display: "flex", flexDirection: "column", gap: 5 }}>
                      <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "0 8px 8px 8px", padding: "5px 8px", maxWidth: "85%", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
                        <p style={{ fontSize: 9, color: "#111", margin: 0 }}>Preciso de ajuda 📦</p>
                      </div>
                      <div style={{ alignSelf: "flex-end", background: "#dcf8c6", borderRadius: "8px 0 8px 8px", padding: "5px 8px", maxWidth: "90%", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 3, marginBottom: 2 }}>
                          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#1452B0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <span style={{ fontSize: 5, color: "#fff", fontWeight: 800 }}>IA</span>
                          </div>
                          <span style={{ fontSize: 8, fontWeight: 700, color: "#1452B0" }}>Agente IA</span>
                        </div>
                        <p style={{ fontSize: 9, color: "#111", margin: 0 }}>Claro! Qual o número do pedido?</p>
                      </div>
                      <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: "0 8px 8px 8px", padding: "5px 8px", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
                        <p style={{ fontSize: 9, color: "#111", margin: 0 }}>#45821</p>
                      </div>
                      <div style={{ alignSelf: "flex-end", background: "#dcf8c6", borderRadius: "8px 0 8px 8px", padding: "5px 8px", maxWidth: "90%", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
                        <p style={{ fontSize: 9, color: "#111", margin: 0 }}>✅ Entrega hoje até 18h!</p>
                      </div>
                    </div>
                    <div style={{ background: "#f0f0f0", padding: "5px 7px", display: "flex", gap: 5, alignItems: "center" }}>
                      <div style={{ flex: 1, background: "#fff", borderRadius: 20, padding: "5px 10px", fontSize: 9, color: "#bbb" }}>Mensagem</div>
                      <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#075e54", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>🎤</div>
                    </div>
                  </div>
                </div>

                {/* Rating cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { name: "Ana Lima", role: "CEO, Imovix", stars: 5, color: "#1452B0" },
                    { name: "Carlos R.", role: "Suporte, Solar", stars: 5, color: "#7c3aed" },
                    { name: "Júlia M.", role: "CS, Habitar", stars: 5, color: "#059669" },
                  ].map(r => (
                    <div key={r.name} style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)", borderRadius: 12, padding: "8px 12px", display: "flex", alignItems: "center", gap: 10, border: "1px solid rgba(255,255,255,0.15)", minWidth: 155 }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: r.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: 12, color: "#fff" }}>{r.name[0]}</div>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{r.name}</div>
                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.55)", marginBottom: 2 }}>{r.role}</div>
                        <div style={{ fontSize: 11, letterSpacing: 0.5, color: "#fbbf24" }}>★★★★★</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── NA PRÁTICA ───────────────────────────────── */}
        <section style={{ padding: "80px 32px", background: "radial-gradient(ellipse 90% 60% at 50% 0%, #edfdf4 0%, #f0fdf8 40%, #fff 75%)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>

            {/* Faded phone decorations */}
            <div style={{ position: "absolute", left: 20, top: "20%", width: 64, background: "#e8f5e9", borderRadius: 14, height: 130, opacity: 0.6, border: "1.5px solid #c8e6c9", zIndex: 0 }} />
            <div style={{ position: "absolute", left: 46, top: "36%", width: 58, background: "#f1f8f2", borderRadius: 12, height: 110, opacity: 0.45, border: "1.5px solid #dcedc8", zIndex: 0 }} />
            <div style={{ position: "absolute", right: 20, top: "20%", width: 64, background: "#e8f5e9", borderRadius: 14, height: 130, opacity: 0.6, border: "1.5px solid #c8e6c9", zIndex: 0 }} />
            <div style={{ position: "absolute", right: 46, top: "36%", width: 58, background: "#f1f8f2", borderRadius: 12, height: 110, opacity: 0.45, border: "1.5px solid #dcedc8", zIndex: 0 }} />

            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: 40, position: "relative", zIndex: 1 }}>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 900, color: "#05091a", lineHeight: 1.15, marginBottom: 10 }}>
                Na prática é assim:
              </h2>
              <p style={{ fontSize: 14, color: "rgba(45,49,66,0.5)" }}>A história de um lead qualificado do início ao fim</p>
            </div>

            {/* Steps card — narrower, centered */}
            <div style={{ maxWidth: 500, margin: "0 auto", position: "relative", zIndex: 1 }}>
              <div style={{ background: "#fff", border: "1.5px solid rgba(37,211,102,0.35)", borderRadius: 20, padding: "8px 0", boxShadow: "0 8px 40px rgba(37,211,102,0.1), 0 2px 8px rgba(0,0,0,0.04)" }}>
                {[
                  {
                    n: 1,
                    title: "Potencial cliente chama sua empresa no WhatsApp",
                    desc: <>Alguém viu seu anúncio, clicou e chegou direto no seu WhatsApp Business. <span style={{ color: "rgba(45,49,66,0.45)" }}>Até aqui nada muda do processo atual.</span></>
                  },
                  {
                    n: 2,
                    title: "Você configura as perguntas de qualificação",
                    desc: <>Você define os critérios: orçamento, tipo de negócio, localização. <span style={{ color: "#16a34a", fontWeight: 600 }}>Tudo configurado em 4 minutos</span>.</>
                  },
                  {
                    n: 3,
                    title: "O Speedchat faz as perguntas como se fosse você",
                    desc: <>A IA conversa naturalmente, faz as perguntas certas e responde dúvidas <span style={{ color: "#16a34a", fontWeight: 600 }}>usando o conhecimento que você treina</span>.</>
                  },
                  {
                    n: 4,
                    title: "Você assume quando o lead estiver qualificado",
                    desc: <>Você só recebe o lead que vale a pena. Seu tempo é focado apenas em <span style={{ color: "#16a34a", fontWeight: 600 }}>oportunidades reais de venda</span>.</>
                  },
                  {
                    n: 5,
                    title: "Continue usando seu número atual",
                    desc: <>Solução 100% de acordo com as novas regras do Meta. <span style={{ color: "#16a34a", fontWeight: 600 }}>Sem riscos de perder seu número</span>.</>
                  },
                ].map((step, i, arr) => (
                  <div
                    key={step.n}
                    style={{ display: "flex", gap: 14, padding: "16px 24px", alignItems: "flex-start" }}
                  >
                    {/* Left: circle + connector line */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                      <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1 }}>
                        <span style={{ fontSize: 12, color: "#fff", fontWeight: 800 }}>{step.n}</span>
                      </div>
                      {i < arr.length - 1 && (
                        <div style={{ width: 2, flex: 1, minHeight: 28, background: "rgba(37,211,102,0.35)", borderRadius: 2, marginTop: 4 }} />
                      )}
                    </div>
                    {/* Right: text */}
                    <div style={{ paddingBottom: i < arr.length - 1 ? 16 : 0 }}>
                      <p style={{ fontSize: 14, fontWeight: 700, color: "#05091a", margin: "0 0 4px", lineHeight: 1.3 }}>{step.title}</p>
                      <p style={{ fontSize: 13, color: "rgba(45,49,66,0.6)", margin: 0, lineHeight: 1.6 }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>{/* end narrow wrapper */}

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 0, marginTop: 44, textAlign: "center", maxWidth: 600, margin: "44px auto 0", position: "relative", zIndex: 1 }}>
              {[
                { value: "+2k", label: "Clientes ativos na plataforma" },
                { value: "500k+", label: "Conversas automatizadas por mês" },
                { value: "97%", label: "Taxa de satisfação dos clientes" },
              ].map((s, i) => (
                <div key={s.label} style={{ padding: "0 16px", borderRight: i < 2 ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
                  <div style={{ fontSize: "clamp(2.2rem,5vw,3.2rem)", fontWeight: 900, color: "#16a34a", lineHeight: 1, marginBottom: 8 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "rgba(45,49,66,0.5)", lineHeight: 1.4 }}>{s.label}</div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── CANAIS ───────────────────────────────────── */}
        <section id="canais" style={{ padding: "80px 32px", background: "#fafaf9" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Canais suportados</p>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: "#05091a", lineHeight: 1.1 }}>
                Seus clientes falam por vários canais.<br />Você responde de um só lugar.
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {[
                { icon: MessageCircle, color: "#059669", bg: "#e8fdf4", title: "WhatsApp Oficial", desc: "Número verificado pela Meta. Envie e receba sem risco de bloqueio.", badge: "Mais usado" },
                { icon: Mail, color: "#1452B0", bg: "#e8eeff", title: "E-mail integrado", desc: "Responda e-mails direto do painel, sem alternar entre aplicativos.", badge: null },
                { icon: LayoutGrid, color: "#7c3aed", bg: "#f0ecff", title: "Chat no site", desc: "Widget de chat para seu site. Capture visitantes antes que saiam.", badge: "Novo" },
              ].map(c => {
                const Icon = c.icon; return (
                  <div key={c.title} style={{ background: "#fff", borderRadius: 20, padding: "28px", border: "1.5px solid rgba(0,0,0,0.07)", position: "relative" }}>
                    {c.badge && <span style={{ position: "absolute", top: 16, right: 16, fontSize: 10, fontWeight: 700, color: c.color, background: c.bg, padding: "3px 10px", borderRadius: 999 }}>{c.badge}</span>}
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                      <Icon size={20} color={c.color} strokeWidth={1.8} />
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#05091a", marginBottom: 8 }}>{c.title}</h3>
                    <p style={{ fontSize: 13, color: "rgba(45,49,66,0.7)", lineHeight: 1.65 }}>{c.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────────────── */}
        <section style={{ padding: "80px 32px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Funcionalidades</p>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 900, color: "#05091a", lineHeight: 1.12 }}>
                Tudo que um time de atendimento precisa
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
              {[
                { icon: Users, color: "#1452B0", bg: "#e8eeff", title: "Times e filas", desc: "Distribua conversas automaticamente entre agentes por canal, produto ou região." },
                { icon: Zap, color: "#d97706", bg: "#fff7e6", title: "Respostas rápidas", desc: "Crie um banco de respostas prontas. Responda mais rápido sem perder personalização." },
                { icon: LayoutGrid, color: "#7c3aed", bg: "#f0ecff", title: "Painel em tempo real", desc: "Veja quantas conversas estão abertas, em espera e quais agentes estão disponíveis." },
                { icon: CheckCircle, color: "#059669", bg: "#e8fdf4", title: "Histórico unificado", desc: "Todo o histórico do cliente — de qualquer canal — em um só lugar. Sem perder contexto." },
              ].map(f => {
                const Icon = f.icon; return (
                  <div key={f.title} style={{ background: "#fff", borderRadius: 16, padding: "24px", border: "1.5px solid rgba(0,0,0,0.07)", display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={18} color={f.color} strokeWidth={1.9} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#05091a", marginBottom: 6 }}>{f.title}</h3>
                      <p style={{ fontSize: 13, color: "rgba(45,49,66,0.7)", lineHeight: 1.6 }}>{f.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────── */}
        <section style={{ padding: "80px 32px", background: "#1452B0", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>
            Pronto para centralizar<br />seu atendimento?
          </h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.8)", marginBottom: 36 }}>
            30 minutos de demonstração. Sem compromisso.
          </p>
          <button
            onClick={() => setModal(true)}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 36px", background: "#fff", color: "#1452B0", border: "none", borderRadius: 999, fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 12px 40px rgba(0,0,0,0.15)" }}
          >
            📅 Agendar demonstração gratuita
            <ArrowRight size={16} />
          </button>
        </section>

        {/* ── FOOTER ───────────────────────────────────── */}
        <footer style={{ background: "#05091a", padding: "36px 24px", textAlign: "center" }}>
          <KelmorLogo variant="light" size={20} />
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", marginTop: 12 }}>© 2026 Kelmor. Todos os direitos reservados.</p>
        </footer>
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} />
    </>
  );
};

export default ChatPage;
