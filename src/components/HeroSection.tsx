import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

const leads = {
  aguardando: ["João Pedro", "Odair Silva", "Gabriel S."],
  emContato: ["Carlos Mendes", "Patricia Lima"],
  emAtendimento: ["Carolina Duarte", "Vitória", "Gustavo"],
  visitaAgendada: ["André Barbosa", "Marcelo Silva"],
};

const cargos = [
  { valor: "Corretor", emoji: "🏠", label: "Corretor" },
  { valor: "Corretor Autônomo", emoji: "🧑‍💼", label: "Corretor Autônomo" },
  { valor: "Gerente de Vendas", emoji: "📊", label: "Gerente de Vendas" },
  { valor: "Dono de Imobiliária", emoji: "🏢", label: "Dono de Imobiliária" },
];

// ─── Modal de Agendamento ────────────────────────────────────────────────────

const LeadFormModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    nome: "",
    whatsapp: "",
    email: "",
    cargo: "",
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    setStep(1);
    setSuccess(false);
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
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "1rem",
      }}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          padding: "2rem",
          width: "100%",
          maxWidth: 420,
          position: "relative",
        }}
      >
        {/* Botão fechar */}
        <button
          onClick={handleClose}
          style={{
            position: "absolute", top: 16, right: 16,
            background: "#f1f1f1", border: "none", borderRadius: "50%",
            width: 32, height: 32, fontSize: 18, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", color: "#666",
          }}
        >
          ×
        </button>

        {success ? (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: "#111" }}>
              Demonstração agendada!
            </h2>
            <p style={{ color: "#666", marginBottom: 24 }}>
              Entraremos em contato em breve pelo WhatsApp.
            </p>
            <button onClick={handleClose} style={btnStyle}>Fechar</button>
          </div>
        ) : (
          <>
            {/* Indicador de passos */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
              {[1, 2, 3].map((n) => (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 32, height: 32, borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 600,
                      background: step >= n ? "#22c55e" : "#eee",
                      color: step >= n ? "#fff" : "#999",
                      transition: "all 0.2s",
                    }}
                  >
                    {n}
                  </div>
                  {n < 3 && (
                    <div style={{ width: 24, height: 2, background: step > n ? "#22c55e" : "#eee", transition: "all 0.2s" }} />
                  )}
                </div>
              ))}
            </div>

            <p style={{ textAlign: "center", color: "#999", fontSize: 13, marginBottom: 4 }}>
              Passo {step} de 3 —{" "}
              {step === 1 ? "Dados" : step === 2 ? "Contato" : "Confirmação"}
            </p>
            <h2 style={{ textAlign: "center", fontSize: 22, fontWeight: 700, marginBottom: 4, color: "#111" }}>
              Preencha seus dados
            </h2>
            <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 24 }}>
              Para garantir sua vaga na demonstração
            </p>

            {/* Passo 1 */}
            {step === 1 && (
              <>
                <label style={labelStyle}>Nome completo</label>
                <input
                  name="nome"
                  placeholder="Ex: João Silva"
                  value={form.nome}
                  onChange={handleChange}
                  style={inputStyle}
                />
                <label style={labelStyle}>WhatsApp</label>
                <input
                  name="whatsapp"
                  placeholder="(64) 99999-9999"
                  value={form.whatsapp}
                  onChange={handleChange}
                  style={inputStyle}
                />
                <button
                  onClick={() => form.nome && form.whatsapp && setStep(2)}
                  style={{ ...btnStyle, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}
                >
                  Continuar →
                </button>
              </>
            )}

            {/* Passo 2 */}
            {step === 2 && (
              <>
                <label style={labelStyle}>Email</label>
                <input
                  name="email"
                  placeholder="seuemail@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  style={inputStyle}
                />

                <label style={labelStyle}>Qual cargo você ocupa?</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                  {cargos.map(({ valor, emoji, label }) => (
                    <button
                      key={valor}
                      onClick={() => setForm({ ...form, cargo: valor })}
                      style={{
                        padding: "12px 8px",
                        border: form.cargo === valor ? "2px solid #22c55e" : "2px solid #eee",
                        borderRadius: 12,
                        background: form.cargo === valor ? "#f0fdf4" : "#fafafa",
                        cursor: "pointer",
                        textAlign: "center",
                        transition: "all 0.15s",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span style={{ fontSize: 24 }}>{emoji}</span>
                      <span style={{
                        fontSize: 12, fontWeight: 600, lineHeight: 1.3,
                        color: form.cargo === valor ? "#16a34a" : "#555",
                      }}>
                        {label}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => form.email && form.cargo && setStep(3)}
                  style={{ ...btnStyle, opacity: form.email && form.cargo ? 1 : 0.5 }}
                >
                  Continuar →
                </button>
                <button onClick={() => setStep(1)} style={backBtnStyle}>← Voltar</button>
              </>
            )}

            {/* Passo 3 */}
            {step === 3 && (
              <>
                <div style={{ background: "#f9f9f9", borderRadius: 12, padding: "1rem", marginBottom: 16, fontSize: 14 }}>
                  {[
                    { label: "Nome", value: form.nome },
                    { label: "WhatsApp", value: form.whatsapp },
                    { label: "Email", value: form.email },
                    { label: "Cargo", value: form.cargo },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}>
                      <span style={{ color: "#888" }}>{label}</span>
                      <span style={{ color: "#111", fontWeight: 500 }}>{value}</span>
                    </div>
                  ))}
                </div>
                <button onClick={handleSubmit} disabled={loading} style={btnStyle}>
                  {loading ? "Enviando..." : "✓ Confirmar agendamento"}
                </button>
                <button onClick={() => setStep(2)} style={backBtnStyle}>← Voltar</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// ─── Estilos ─────────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "12px 16px", marginBottom: 16,
  border: "1.5px solid #e5e5e5", borderRadius: 10,
  fontSize: 15, boxSizing: "border-box", outline: "none", color: "#111",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: 13, fontWeight: 500, color: "#444", marginBottom: 8,
};

const btnStyle: React.CSSProperties = {
  width: "100%", padding: "14px",
  background: "linear-gradient(135deg, #22c55e, #16a34a)",
  color: "#fff", border: "none", borderRadius: 10,
  fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 8,
};

const backBtnStyle: React.CSSProperties = {
  width: "100%", padding: "10px", background: "transparent",
  color: "#888", border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer",
};

// ─── Dashboard Mock ───────────────────────────────────────────────────────────

const DashboardMock = () => (
  <div
    className="w-full rounded-xl overflow-hidden text-left"
    style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", fontFamily: "system-ui, sans-serif" }}
  >
    <div style={{ background: "#111", padding: "10px 16px", display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid #2a2a2a" }}>
      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
      <div style={{ flex: 1, margin: "0 12px", background: "#222", borderRadius: 6, padding: "3px 12px", fontSize: 12, color: "#666", textAlign: "center" }}>
        app.kelmor.com.br/dashboard
      </div>
    </div>

    <div style={{ display: "flex", minHeight: 320 }}>
      <div style={{ width: 140, background: "#141414", borderRight: "1px solid #222", padding: "16px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 12px 12px", fontSize: 13, fontWeight: 700, color: "#fff" }}>
          Imovel<span style={{ color: "#22c55e" }}>Pro</span>
        </div>
        {[
          { icon: "▦", label: "Dashboard", active: true },
          { icon: "◈", label: "Leads" },
          { icon: "⌂", label: "Imóveis" },
          { icon: "◷", label: "Visitas" },
          { icon: "◻", label: "Propostas" },
          { icon: "◎", label: "Comissões" },
          { icon: "⚙", label: "Configurações" },
        ].map(({ icon, label, active }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", fontSize: 12, color: active ? "#fff" : "#555", background: active ? "#22c55e22" : "transparent", borderLeft: active ? "2px solid #22c55e" : "2px solid transparent" }}>
            <span style={{ fontSize: 11 }}>{icon}</span>
            {label}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, padding: "16px 20px", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Pipeline de Leads</span>
          <span style={{ fontSize: 11, color: "#555" }}>Mar 2026</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 16 }}>
          {[
            { label: "Leads Ativos", value: "34" },
            { label: "Visitas Semana", value: "12" },
            { label: "Propostas", value: "7" },
            { label: "Comissão Mês", value: "R$14k", green: true },
          ].map(({ label, value, green }) => (
            <div key={label} style={{ background: "#222", borderRadius: 8, padding: "8px 10px", border: "1px solid #2a2a2a" }}>
              <div style={{ fontSize: 10, color: "#666", marginBottom: 2 }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: green ? "#22c55e" : "#fff" }}>{value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {[
            { title: "Aguardando", color: "#555", names: leads.aguardando },
            { title: "Em Contato", color: "#eab308", names: leads.emContato },
            { title: "Em Atendimento", color: "#22c55e", names: leads.emAtendimento },
            { title: "Visita Agendada", color: "#3b82f6", names: leads.visitaAgendada },
          ].map(({ title, color, names }) => (
            <div key={title}>
              <div style={{ fontSize: 10, fontWeight: 600, color, marginBottom: 6 }}>{title}</div>
              {names.map((name) => (
                <div key={name} style={{ background: "#222", border: "1px solid #2a2a2a", borderRadius: 6, padding: "5px 8px", fontSize: 11, color: "#ccc", marginBottom: 4 }}>
                  {name}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ─── Hero Section ─────────────────────────────────────────────────────────────

const HeroSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="section-badge mb-6 inline-flex">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            🏠 PLATAFORMA PRÓPRIA
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6">
            Pare de perder vendas por pura{" "}
            <span className="text-primary">desorganização.</span>
          </h1>

          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto mb-8">
            O único CRM construído do zero para corretores brasileiros. Sem Notion, sem planilha, sem complicação.
          </p>

          <button
            onClick={() => setModalOpen(true)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "16px 36px",
              background: "linear-gradient(135deg, #22c55e, #16a34a)",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              marginBottom: 48,
              boxShadow: "0 0 32px rgba(34,197,94,0.35)",
              letterSpacing: "0.02em",
            }}
          >
            📅 AGENDAR DEMONSTRAÇÃO
          </button>

          <div className="max-w-4xl mx-auto rounded-xl overflow-hidden glow-border">
            <DashboardMock />
          </div>
        </div>
      </section>

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default HeroSection;