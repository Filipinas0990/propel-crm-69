import { useState } from "react";
import Navbar from "@/components/Navbar";
import KelmorLogo from "@/components/KelmorLogo";
import { supabase } from "@/lib/supabaseClient";

// ─── Lead Form Modal ──────────────────────────────────────────────────────────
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
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleClose = () => { setStep(1); setSuccess(false); setForm({ nome: "", whatsapp: "", email: "", cargo: "" }); onClose(); };
  const handleSubmit = async () => { setLoading(true); const { error } = await supabase.from("leads").insert([form]); setLoading(false); if (!error) setSuccess(true); };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "1rem" }} onClick={(e) => e.target === e.currentTarget && handleClose()}>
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
              {[1, 2, 3].map((n) => (<div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, background: step >= n ? "#1452B0" : "#eee", color: step >= n ? "#fff" : "#999" }}>{n}</div>{n < 3 && <div style={{ width: 24, height: 2, background: step > n ? "#1452B0" : "#eee" }} />}</div>))}
            </div>
            <h2 style={{ textAlign: "center", fontSize: 20, fontWeight: 700, marginBottom: 4, color: "#111" }}>Preencha seus dados</h2>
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
const btnStyle: React.CSSProperties = { width: "100%", padding: "14px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 8 };
const backBtnStyle: React.CSSProperties = { width: "100%", padding: "10px", background: "transparent", color: "#888", border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer" };

// ─── Page ─────────────────────────────────────────────────────────────────────
const IaPage = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: "#fff", fontFamily: "Inter, system-ui, sans-serif" }}>
      <style>{`
        .ia-ann-bar { background: #1452B0; padding: 9px 20px; text-align: center; position: fixed; top: 0; left: 0; right: 0; z-index: 51; }
        .ia-ann-bar span { font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.85); letter-spacing: 0.08em; text-transform: uppercase; }
        @media (max-width: 500px) { .ia-ann-bar { display: none; } }

        .ia-cap-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .ia-status-row { display: grid; grid-template-columns: 160px 1fr 1fr; gap: 0; align-items: start; padding: 20px 0; border-bottom: 1px solid rgba(0,0,0,0.07); }
        .ia-prob-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }

        @media (max-width: 768px) {
          .ia-cap-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .ia-prob-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .ia-status-row { grid-template-columns: 1fr !important; gap: 8px !important; }
          .ia-hero-right { display: none !important; }
          .ia-hero-inner { flex-direction: column !important; }
        }
        @media (max-width: 480px) {
          .ia-cap-grid { grid-template-columns: 1fr !important; }
          .ia-prob-grid { grid-template-columns: 1fr !important; }
        }

        .ia-card { background: #f8f9fb; border: 1px solid rgba(0,0,0,0.07); border-radius: 16px; padding: 24px 20px; position: relative; overflow: hidden; }
        .ia-card-num { font-size: 11px; color: rgba(0,0,0,0.3); font-weight: 600; letter-spacing: 0.06em; margin-bottom: 12px; }
        .ia-card-title { font-size: 15px; font-weight: 700; color: #111; margin-bottom: 8px; }
        .ia-card-desc { font-size: 13px; color: #777; line-height: 1.65; margin: 0; }
        .ia-card-dot { position: absolute; top: 16px; right: 16px; width: 28px; height: 28px; border-radius: 50%; }

        .kelmor-footer-links a { color: rgba(255,255,255,0.35); text-decoration: none; font-size: 13px; transition: color 0.2s; }
        .kelmor-footer-links a:hover { color: rgba(255,255,255,0.7); }
      `}</style>

      <div className="ia-ann-bar"><span>Kelmor IA — Agente de atendimento para imobiliárias</span></div>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ paddingTop: 160, paddingBottom: 80, padding: "160px 20px 80px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Breadcrumb + badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: "#aaa", fontWeight: 500 }}>Kelmor / IA</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 12px", background: "rgba(20,82,176,0.08)", border: "1px solid rgba(20,82,176,0.2)", borderRadius: 999 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#1452B0", display: "inline-block" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.08em" }}>AGENTE DE IA · WHATSAPP 24H</span>
            </div>
          </div>

          <div className="ia-hero-inner" style={{ display: "flex", alignItems: "flex-start", gap: 60 }}>
            {/* Left */}
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)", fontWeight: 900, color: "#111", lineHeight: 1.05, marginBottom: 24 }}>
                O agente que responde<br />
                enquanto você <em style={{ fontStyle: "italic", color: "#1452B0" }}>fecha outra venda.</em>
              </h1>
              <p style={{ fontSize: 17, color: "#666", lineHeight: 1.75, maxWidth: 480, marginBottom: 32 }}>
                O <strong style={{ color: "#111" }}>Kelmor IA</strong> assume o primeiro contato pelo WhatsApp automaticamente. Ele conversa, qualifica e entrega ao corretor um lead com contexto — pronto para negociar.
              </p>

              <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                <button onClick={() => setModalOpen(true)} style={{ padding: "14px 28px", background: "#1452B0", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                  Agendar demonstração →
                </button>
                <a href="#solucao" style={{ padding: "14px 28px", background: "transparent", color: "#111", border: "1.5px solid rgba(0,0,0,0.15)", borderRadius: 10, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
                  Ver como funciona
                </a>
              </div>
              <p style={{ fontSize: 13, color: "#aaa" }}>O Kelmor IA faz o primeiro contato. O corretor entra com contexto para negociar e fechar.</p>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28 }}>
                {["WhatsApp 24/7", "Qualificação automática", "Integrado ao sistema", "Histórico para o corretor", "Venda e locação"].map(t => (
                  <span key={t} style={{ fontSize: 12, color: "#555", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 999, padding: "5px 12px", fontWeight: 500 }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Right — live stats widget */}
            <div className="ia-hero-right" style={{ width: 240, flexShrink: 0, paddingTop: 16 }}>
              <div style={{ background: "#f8f9fb", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 14, padding: "20px" }}>
                {[
                  { label: "PRODUTO", value: "Kelmor IA" },
                  { label: "CANAL", value: "WhatsApp" },
                  { label: "DISPONIBILIDADE", value: "24h / 7 dias" },
                  { label: "STATUS", value: "● Ativo", blue: true },
                ].map(({ label, value, blue }) => (
                  <div key={label} style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 10, color: "#aaa", fontWeight: 700, letterSpacing: "0.08em", marginBottom: 3 }}>{label}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: blue ? "#1452B0" : "#111" }}>{value}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 20 }}>
                <p style={{ fontSize: 18, fontWeight: 800, color: "#111", lineHeight: 1.2, marginBottom: 6 }}>Lead quente<br />não espera.</p>
                <p style={{ fontSize: 16, fontWeight: 700, fontStyle: "italic", color: "#1452B0", margin: 0 }}>O Kelmor IA também não.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEMA ── */}
      <section style={{ background: "#fff", padding: "80px 20px", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 60, marginBottom: 48, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 2, background: "#1452B0" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const }}>O PROBLEMA</span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 900, color: "#111", lineHeight: 1.1, margin: 0 }}>
                O lead chega.<br />
                <em style={{ fontStyle: "italic", color: "#888" }}>O corretor não está.</em>
              </h2>
            </div>
            <div style={{ maxWidth: 380, paddingTop: 8 }}>
              <p style={{ fontSize: 15, color: "#888", lineHeight: 1.75, margin: 0 }}>
                Lead imobiliário tem janela curta. Quem responde primeiro tem vantagem. Quando o corretor está em visita, no almoço ou dormindo, o contato esfria — e vai para o concorrente que respondeu antes.
              </p>
            </div>
          </div>

          <div className="ia-prob-grid">
            {[
              { icon: "🌙", title: "Lead fora do horário", desc: "Contato chega à noite ou no fim de semana e fica sem resposta até segunda-feira." },
              { icon: "📞", title: "Corretor em visita", desc: "Está atendendo um cliente presencialmente e não consegue responder o WhatsApp ao mesmo tempo." },
              { icon: "⏱", title: "Resposta lenta demais", desc: "Mais de 5 minutos sem retorno já reduz drasticamente a chance de conversão." },
              { icon: "🔁", title: "Pergunta repetitiva", desc: "80% dos leads fazem as mesmas perguntas. O corretor responde manualmente uma por uma." },
              { icon: "🌡", title: "Sem qualificação", desc: "Não dá para saber se o lead é sério antes de investir tempo. Todos parecem iguais." },
              { icon: "💸", title: "Lead caro desperdiçado", desc: "Você pagou pelo contato no portal ou anúncio. Deixar ele esfriar é jogar dinheiro fora." },
            ].map((p) => (
              <div key={p.title} className="ia-card">
                <div style={{ fontSize: 22, marginBottom: 12 }}>{p.icon}</div>
                <div className="ia-card-title">{p.title}</div>
                <p className="ia-card-desc">{p.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, background: "#111", borderRadius: 16, padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <p style={{ fontSize: 17, fontWeight: 700, color: "#fff", margin: "0 0 4px" }}>O problema não é o lead. É o tempo de resposta.</p>
              <p style={{ fontSize: 16, fontStyle: "italic", color: "#1452B0", margin: 0, fontWeight: 600 }}>Quem chega primeiro na conversa, fecha mais.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUÇÃO ── */}
      <section id="solucao" style={{ background: "#f8f9fb", padding: "88px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 60, marginBottom: 48, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 2, background: "#1452B0" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const }}>A SOLUÇÃO</span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 900, color: "#111", lineHeight: 1.1, margin: 0 }}>
                O Kelmor IA atende<br />
                <em style={{ fontStyle: "italic", color: "#888" }}>no seu lugar.</em>
              </h2>
            </div>
            <div style={{ maxWidth: 380, paddingTop: 8 }}>
              <p style={{ fontSize: 15, color: "#888", lineHeight: 1.75, margin: 0 }}>
                Ele assume a conversa pelo WhatsApp assim que o lead envia a primeira mensagem. Entende o que o cliente procura, faz as perguntas certas e entrega ao corretor um contato qualificado — com tudo que ele precisa para avançar.
              </p>
            </div>
          </div>

          <div className="ia-cap-grid">
            {[
              { num: "[01]", title: "Resposta imediata", desc: "O agente entra na conversa em segundos, independente do horário ou dia da semana.", dot: "#93c5fd" },
              { num: "[02]", title: "Qualificação configurável", desc: "Você define quais perguntas fazer: tipo de imóvel, faixa de preço, prazo, finalidade.", dot: "#c4b5fd" },
              { num: "[03]", title: "Venda e locação", desc: "Funciona para ambas as jornadas. O agente adapta o fluxo conforme o interesse do lead.", dot: "#fde68a" },
              { num: "[04]", title: "Entrega ao corretor", desc: "Lead qualificado vai direto para o sistema de gestão com histórico da conversa.", dot: "#f9a8d4" },
              { num: "[05]", title: "Reengajamento", desc: "Leads que pararam de responder recebem uma mensagem automática de retomada.", dot: "#6ee7b7" },
              { num: "[06]", title: "Totalmente configurável", desc: "Tom de voz, horários, critérios de qualificação e mensagens são definidos por você.", dot: "#d1d5db" },
            ].map((c) => (
              <div key={c.num} className="ia-card">
                <div className="ia-card-dot" style={{ background: c.dot }} />
                <div className="ia-card-num">{c.num} · capacidade</div>
                <div className="ia-card-title">{c.title}</div>
                <p className="ia-card-desc">{c.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <p style={{ fontSize: 17, fontWeight: 700, color: "#111", marginBottom: 6 }}>O Kelmor IA não tira o corretor da negociação.</p>
            <p style={{ fontSize: 16, fontStyle: "italic", color: "#1452B0", fontWeight: 600 }}>Tira o corretor da triagem repetitiva.</p>
          </div>
        </div>
      </section>

      {/* ── STATUS ── */}
      <section style={{ background: "#fff", padding: "88px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 60, marginBottom: 48, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 2, background: "#1452B0" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#1452B0", letterSpacing: "0.12em", textTransform: "uppercase" as const }}>VISIBILIDADE TOTAL</span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 900, color: "#111", lineHeight: 1.1, margin: 0 }}>
                Você sabe o que<br />
                <em style={{ fontStyle: "italic", color: "#888" }}>a IA fez com cada lead.</em>
              </h2>
            </div>
            <div style={{ maxWidth: 380, paddingTop: 8 }}>
              <p style={{ fontSize: 15, color: "#888", lineHeight: 1.75, margin: 0 }}>
                Cada lead atendido pelo Kelmor IA recebe um status claro. O corretor entra no sistema e vê exatamente o que foi conversado e qual é o próximo passo.
              </p>
            </div>
          </div>

          <div style={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: 16, overflow: "hidden" }}>
            {/* Header */}
            <div style={{ display: "grid", gridTemplateColumns: "160px 1fr 1fr", background: "#f8f9fb", padding: "12px 20px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#aaa", letterSpacing: "0.08em" }}>STATUS</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#aaa", letterSpacing: "0.08em" }}>SIGNIFICA</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#aaa", letterSpacing: "0.08em" }}>PRÓXIMO PASSO</span>
            </div>

            {[
              { status: "Em atendimento", color: "#2563eb", bg: "#eff6ff", significa: "O lead está conversando com o agente neste momento.", proximo: "O Kelmor IA continua conduzindo a qualificação." },
              { status: "Qualificado", color: "#16a34a", bg: "#f0fdf4", significa: "O lead respondeu as perguntas e atende aos critérios definidos.", proximo: "É enviado ao sistema de gestão com todo o histórico." },
              { status: "Não qualificado", color: "#6b7280", bg: "#f9fafb", significa: "O lead não atende aos critérios configurados pela operação.", proximo: "Fica registrado, mas não é encaminhado como oportunidade." },
            ].map((row) => (
              <div key={row.status} className="ia-status-row" style={{ padding: "20px 20px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: row.color, background: row.bg, padding: "4px 12px", borderRadius: 999, whiteSpace: "nowrap" as const }}>● {row.status}</span>
                </div>
                <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, margin: 0, paddingRight: 20 }}>{row.significa}</p>
                <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, margin: 0 }}>{row.proximo}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, background: "#111", borderRadius: 16, padding: "24px 32px" }}>
            <p style={{ fontSize: 17, fontWeight: 700, color: "#fff", margin: "0 0 4px" }}>Menos achismo sobre quem vale o seu tempo.</p>
            <p style={{ fontSize: 16, fontStyle: "italic", color: "#1452B0", margin: 0, fontWeight: 600 }}>Mais clareza sobre quem está pronto para comprar.</p>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section style={{ background: "#1452B0", padding: "88px 20px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.6)", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>KELMOR IA</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#fff", lineHeight: 1.1, marginBottom: 20 }}>
            Seu próximo lead vai chegar fora do horário.<br />O agente já vai estar lá.
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", marginBottom: 36, lineHeight: 1.7 }}>
            Agende uma reunião e veja como o Kelmor IA se integra ao seu processo comercial.
          </p>
          <button onClick={() => setModalOpen(true)} style={{ padding: "16px 40px", background: "#fff", color: "#1452B0", border: "none", borderRadius: 10, fontSize: 16, fontWeight: 800, cursor: "pointer" }}>
            📅 Agendar demonstração gratuita
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "40px 24px 28px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <KelmorLogo variant="light" size={22} />
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", margin: 0 }}>O sistema feito do zero para corretores e imobiliárias brasileiras.</p>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", margin: 0 }}>© 2026 Kelmor. Todos os direitos reservados.</p>
            <div className="kelmor-footer-links" style={{ display: "flex", gap: 24 }}>
              <a href="/">Início</a>
              <a href="/gestao">Kelmor Gestão</a>
              <a href="/chat">Kelmor Chat</a>
              <a href="/sites">Kelmor Sites</a>
            </div>
          </div>
        </div>
      </footer>

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default IaPage;
