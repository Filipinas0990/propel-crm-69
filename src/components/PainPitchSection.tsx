import { useState } from "react";
import { ArrowRight, MessageCircle, Clock, TrendingDown, PhoneOff, AlertTriangle, Flame } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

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
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleClose  = () => { setStep(1); setSuccess(false); setForm({ nome: "", whatsapp: "", email: "", cargo: "" }); onClose(); };
  const handleSubmit = async () => { setLoading(true); const { error } = await supabase.from("leads").insert([form]); setLoading(false); if (!error) setSuccess(true); };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "1rem" }} onClick={(e) => e.target === e.currentTarget && handleClose()}>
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
              {[1,2,3].map(n => (<div key={n} style={{ display:"flex", alignItems:"center", gap:8 }}><div style={{ width:32, height:32, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:600, background:step>=n?"#1452B0":"#eee", color:step>=n?"#fff":"#999", transition:"all 0.2s" }}>{n}</div>{n<3&&<div style={{ width:24, height:2, background:step>n?"#1452B0":"#eee" }} />}</div>))}
            </div>
            <p style={{ textAlign:"center", color:"#999", fontSize:13, marginBottom:4 }}>Passo {step} de 3</p>
            <h2 style={{ textAlign:"center", fontSize:22, fontWeight:700, marginBottom:4, color:"#111" }}>Preencha seus dados</h2>
            <p style={{ textAlign:"center", color:"#888", fontSize:14, marginBottom:24 }}>Para garantir sua vaga na reunião</p>
            {step===1&&(<><label style={labelStyle}>Nome completo</label><input name="nome" placeholder="Ex: João Silva" value={form.nome} onChange={handleChange} style={inputStyle} /><label style={labelStyle}>WhatsApp</label><input name="whatsapp" placeholder="(64) 99999-9999" value={form.whatsapp} onChange={handleChange} style={inputStyle} /><button onClick={()=>form.nome&&form.whatsapp&&setStep(2)} style={{...btnStyle,opacity:form.nome&&form.whatsapp?1:0.5}}>Continuar →</button></>)}
            {step===2&&(<><label style={labelStyle}>Email</label><input name="email" placeholder="seuemail@gmail.com" value={form.email} onChange={handleChange} style={inputStyle} /><label style={labelStyle}>Qual cargo você ocupa?</label><div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>{cargos.map(({valor,emoji,label})=>(<button key={valor} onClick={()=>setForm({...form,cargo:valor})} style={{ padding:"12px 8px", border:form.cargo===valor?"2px solid #1452B0":"2px solid #eee", borderRadius:12, background:form.cargo===valor?"#eff4ff":"#fafafa", cursor:"pointer", textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}><span style={{fontSize:24}}>{emoji}</span><span style={{ fontSize:12, fontWeight:600, color:form.cargo===valor?"#1452B0":"#555" }}>{label}</span></button>))}</div><button onClick={()=>form.email&&form.cargo&&setStep(3)} style={{...btnStyle,opacity:form.email&&form.cargo?1:0.5}}>Continuar →</button><button onClick={()=>setStep(1)} style={backBtn}>← Voltar</button></>)}
            {step===3&&(<><div style={{ background:"#f9f9f9", borderRadius:12, padding:"1rem", marginBottom:16, fontSize:14 }}>{[{label:"Nome",value:form.nome},{label:"WhatsApp",value:form.whatsapp},{label:"Email",value:form.email},{label:"Cargo",value:form.cargo}].map(({label,value})=>(<div key={label} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:"1px solid #eee" }}><span style={{color:"#888"}}>{label}</span><span style={{ color:"#111", fontWeight:500 }}>{value}</span></div>))}</div><button onClick={handleSubmit} disabled={loading} style={btnStyle}>{loading?"Enviando...":"✓ Confirmar agendamento"}</button><button onClick={()=>setStep(2)} style={backBtn}>← Voltar</button></>)}
          </>
        )}
      </div>
    </div>
  );
};

const floatingPains = [
  { icon: Clock,         title: "47min de resposta",         sub: "lead já esfriou",       color: "#ef4444", pos: { top: "6%",  left: "4%"  }, anim: "animate-float-slow",   delay: "0s" },
  { icon: PhoneOff,      title: "8 chamadas perdidas",       sub: "fora do horário",        color: "#f59e0b", pos: { top: "20%", right: "2%" }, anim: "animate-float-slower", delay: "1.2s" },
  { icon: TrendingDown,  title: "↓ 32% conversão",           sub: "esse mês",               color: "#dc2626", pos: { bottom: "24%", left: "2%" }, anim: "animate-float-slower", delay: "0.6s" },
  { icon: MessageCircle, title: '"Oi, ainda tá disponível?"', sub: "cliente esperando há 2h", color: "#1452B0", pos: { bottom: "6%", right: "6%" }, anim: "animate-float-slow", delay: "1.8s" },
];

const PainPitchSection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  return (
  <>
  <section
    className="relative py-24 md:py-32 overflow-hidden"
    style={{ background: "radial-gradient(ellipse 70% 60% at 20% 50%, #eaf1ff 0%, #ffffff 60%)" }}
  >
    <div className="absolute inset-0 grid-bg-light opacity-40 pointer-events-none" />

    <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

      {/* Copy + CTA */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[#1452B0] text-xs font-semibold uppercase tracking-wider mb-6" style={{ background: "rgba(20,82,176,0.08)" }}>
          <Flame className="w-3.5 h-3.5" />
          Pare de perder receita
        </div>

        <h2 className="font-display font-bold text-4xl md:text-6xl text-[#05091a] tracking-tight leading-[1.05]">
          Não perca mais nenhum
          <br />
          <span className="relative inline-block">
            <span style={{ background: "linear-gradient(135deg, #1452B0, #3b82f6 60%, #6366f1)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              lead qualificado
            </span>
            <span className="ml-1 inline-block w-[3px] h-[0.85em] align-middle bg-[#1452B0] animate-caret" />
            <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 600 40" fill="none" preserveAspectRatio="none" aria-hidden>
              <path d="M8 24 C 120 8, 280 6, 420 16 S 590 26, 595 18" stroke="#1452B0" strokeWidth="4" strokeLinecap="round" fill="none" className="animate-draw" />
            </svg>
          </span>
        </h2>

        <p className="mt-8 text-lg text-[#2d3142]/75 max-w-md leading-relaxed">
          Teste por 14 dias grátis e veja a diferença na prática.
          Sem cartão, sem cobrança automática.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={() => setModalOpen(true)}
            className="group inline-flex items-center gap-2 px-7 py-4 text-base font-semibold text-white rounded-full transition-all hover:scale-[1.02] hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #1452B0, #2563eb)", boxShadow: "0 12px 40px rgba(20,82,176,0.4)", border: "none", cursor: "pointer" }}
          >
            Começar teste grátis
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <div className="flex items-center gap-2 text-sm text-[#2d3142]/70">
            <span className="flex -space-x-1.5">
              {["#1452B0", "#6366f1", "#059669"].map((c) => (
                <span key={c} className="w-6 h-6 rounded-full border-2 border-white" style={{ background: c }} />
              ))}
            </span>
            <span><b className="text-[#05091a]">+2.000 clientes</b> ativos</span>
          </div>
        </div>
      </div>

      {/* Animated illustration — only shown in the 2-col layout */}
      <div className="hidden lg:block relative h-[460px] md:h-[520px]">
        <div className="absolute inset-0 rounded-[2rem] overflow-hidden">
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, rgba(20,82,176,0.08), transparent 60%)" }} />
        </div>

        {/* Orbit rings */}
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <div className="w-[340px] h-[340px] rounded-full border border-dashed border-[#1452B0]/15 animate-spin-slow" />
          <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-[#1452B0]/25 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "20s" }} />
        </div>

        {/* Center core */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative">
            <span className="absolute inset-0 rounded-3xl animate-ping-soft" style={{ background: "rgba(20,82,176,0.35)" }} />
            <div className="relative grid place-items-center w-28 h-28 rounded-3xl" style={{ background: "linear-gradient(135deg, #1452B0, #3b82f6 60%, #6366f1)", boxShadow: "0 30px 80px rgba(20,82,176,0.45)" }}>
              <AlertTriangle className="w-12 h-12 text-white" strokeWidth={2} />
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2d3142]/60">Sem kelmor</p>
              <p className="font-display font-bold text-2xl text-[#05091a]">Receita em risco</p>
              <p className="text-xs text-[#2d3142]/60">por leads não atendidos</p>
            </div>
          </div>
        </div>

        {/* Floating pain cards */}
        {floatingPains.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className={`absolute ${p.anim}`} style={{ ...p.pos, animationDelay: p.delay }}>
              <div className="flex items-center gap-3 bg-white rounded-2xl pl-2.5 pr-4 py-2.5 border border-[#05091a]/5" style={{ boxShadow: "0 12px 36px rgba(5,9,26,0.10)" }}>
                <span className="grid place-items-center w-9 h-9 rounded-xl shrink-0" style={{ background: `${p.color}15` }}>
                  <Icon className="w-4 h-4" style={{ color: p.color }} strokeWidth={2.2} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#05091a] leading-tight">{p.title}</div>
                  <div className="text-[11px] text-[#2d3142]/60">{p.sub}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
  <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
  </>
  );
};

export default PainPitchSection;
