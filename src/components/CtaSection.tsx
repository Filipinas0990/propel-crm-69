import { useState } from "react";
import { ArrowRight } from "lucide-react";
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
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:8 }}>
              {[1,2,3].map(n => (<div key={n} style={{ display:"flex", alignItems:"center", gap:8 }}><div style={{ width:32, height:32, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:600, background:step>=n?"#1452B0":"#eee", color:step>=n?"#fff":"#999" }}>{n}</div>{n<3&&<div style={{ width:24, height:2, background:step>n?"#1452B0":"#eee" }} />}</div>))}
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

const CtaSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="cta" className="relative py-24 md:py-32 overflow-hidden" style={{ background: "#1452B0" }}>
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.18), transparent 40%)" }}
        />
        <div className="absolute inset-0 grid-bg-light opacity-20" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display font-bold text-4xl md:text-6xl text-white tracking-tight leading-[1.05]">
            Pronto para fechar
            <br /> mais negócios?
          </h2>
          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl mx-auto">
            Veja a kelmor funcionando no seu cenário. 30 minutos, sem compromisso.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-white text-[#1452B0] transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.2)", border: "none", cursor: "pointer" }}
            >
              📅 Agendar demonstração gratuita
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default CtaSection;
