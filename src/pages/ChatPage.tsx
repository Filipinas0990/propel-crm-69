import { useState } from "react";
import {
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Zap,
  Sparkles,
  Bot,
  Megaphone,
  BarChart3,
  Workflow,
  Headphones,
  UserPlus,
  History,
  CheckCircle2,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import KelmorLogo from "@/components/KelmorLogo";
import { supabase } from "@/lib/supabaseClient";

// ── Brand greens ────────────────────────────────────────────
const G = {
  bg: "#dbe7ff",
  bgSoft: "#eff4ff",
  primary: "#1452B0",
  primaryDark: "#0f3d8a",
  ink: "#05091a",
  inkSoft: "#2d3142",
};

const logos = [
  "ifood", "VR Gente", "chaves na mão", "Sankhya", "ENGIE",
  "NEILPATEL", "btg pactual", "Clicksign",
];

const modules = [
  {
    tag: "MÓDULO 1: PLATAFORMA DE ATENDIMENTO",
    title: "Centralize seus atendimentos em uma única plataforma",
    desc: "Adicione seu número, traga sua equipe e comece a atender imediatamente. Transforme o atendimento no seu WhatsApp em uma máquina de vendas.",
    dark: false,
    visual: "inbox",
  },
  {
    tag: "MÓDULO 2: CHATBOT DE QUALIFICAÇÃO",
    title: "Qualifique seus leads de forma automática",
    desc: "Crie fluxos de conversas com as melhores práticas de conversão e dobre sua geração de leads qualificados no WhatsApp e no site.",
    dark: false,
    visual: "chatbot",
  },
  {
    tag: "MÓDULO 3: AGENTES DE IA PARA WHATSAPP",
    title: "Crie agentes de IA para qualificar, responder e agendar reuniões",
    desc: "Atenda e responda dúvidas com Agentes de IA treinados com o conhecimento da sua empresa e agende reuniões com leads qualificados.",
    dark: true,
    visual: "agent",
  },
];

const resources = [
  { icon: Sparkles, title: "Qualificação de Leads", sub: "(via Fluxo ou Agente de IA)", desc: "Qualificação 24 horas por dia durante os 7 dias da semana." },
  { icon: Bot, title: "Treine Agentes IA para ficarem com a cara da sua empresa", desc: "Transforme a IA no seu próximo funcionário, com treinamento simplificado." },
  { icon: Megaphone, title: "Disparo de Campanhas no WhatsApp", desc: "Alcance seus contatos, com campanhas personalizadas e que engajam." },
  { icon: BarChart3, title: "Disparo de Evento de Conversão (Meta, GA) qualificada no WhatsApp", desc: "Receba todas as conversões qualificadas diretamente nas principais plataformas." },
  { icon: Workflow, title: "Envio dos leads para CRM e Webhook. Análise de desistência", desc: "Nos conectamos facilmente com as ferramentas que você usa." },
  { icon: Headphones, title: "Plataforma completa para atendimento humano", desc: "Tudo o que você precisa para o seu processo de vendas voar." },
  { icon: UserPlus, title: "Adicione o seu time de atendentes", desc: "Todos os seus operadores em uma única plataforma." },
  { icon: History, title: "Histórico de conversas e métricas de atendimento", desc: "Dados das conversas, de atendimento e dos atendentes." },
];

// ── Modal ────────────────────────────────────────────────────
const cargos = [
  { valor: "Gerente de Atendimento", emoji: "🎧", label: "Gerente de Atendimento" },
  { valor: "Dono de Empresa", emoji: "🏢", label: "Dono de Empresa" },
  { valor: "Analista de Suporte", emoji: "💻", label: "Analista de Suporte" },
  { valor: "Outro", emoji: "👤", label: "Outro" },
];
const inp: React.CSSProperties = { width: "100%", padding: "12px 16px", marginBottom: 16, border: "1.5px solid #e5e5e5", borderRadius: 10, fontSize: 15, boxSizing: "border-box", outline: "none", color: "#111" };
const lbl: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 500, color: "#444", marginBottom: 6 };
const btnS: React.CSSProperties = { width: "100%", padding: "14px", background: G.primary, color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 8 };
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
              {[1, 2, 3].map(n => (<div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, background: step >= n ? G.primary : "#eee", color: step >= n ? "#fff" : "#999" }}>{n}</div>{n < 3 && <div style={{ width: 24, height: 2, background: step > n ? G.primary : "#eee" }} />}</div>))}
            </div>
            <h2 style={{ textAlign: "center", fontSize: 22, fontWeight: 700, marginBottom: 4, color: "#111" }}>Preencha seus dados</h2>
            <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 24 }}>Para garantir sua vaga na reunião</p>
            {step === 1 && (<><label style={lbl}>Nome completo</label><input name="nome" placeholder="Ex: João Silva" value={form.nome} onChange={ch} style={inp} /><label style={lbl}>WhatsApp</label><input name="whatsapp" placeholder="(11) 99999-9999" value={form.whatsapp} onChange={ch} style={inp} /><button onClick={() => form.nome && form.whatsapp && setStep(2)} style={{ ...btnS, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}>Continuar →</button></>)}
            {step === 2 && (<><label style={lbl}>Email</label><input name="email" placeholder="seuemail@empresa.com" value={form.email} onChange={ch} style={inp} /><label style={lbl}>Qual é o seu perfil?</label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>{cargos.map(({ valor, emoji, label }) => (<button key={valor} onClick={() => setForm({ ...form, cargo: valor })} style={{ padding: "12px 8px", border: form.cargo === valor ? `2px solid ${G.primary}` : "2px solid #eee", borderRadius: 12, background: form.cargo === valor ? "#eff4ff" : "#fafafa", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><span style={{ fontSize: 24 }}>{emoji}</span><span style={{ fontSize: 12, fontWeight: 600, color: form.cargo === valor ? G.primaryDark : "#555" }}>{label}</span></button>))}</div><button onClick={() => form.email && form.cargo && setStep(3)} style={{ ...btnS, opacity: form.email && form.cargo ? 1 : 0.5 }}>Continuar →</button><button onClick={() => setStep(1)} style={bkS}>← Voltar</button></>)}
            {step === 3 && (<><div style={{ background: "#f9f9f9", borderRadius: 12, padding: "1rem", marginBottom: 16, fontSize: 14 }}>{[{ label: "Nome", value: form.nome }, { label: "WhatsApp", value: form.whatsapp }, { label: "Email", value: form.email }, { label: "Perfil", value: form.cargo }].map(({ label, value }) => (<div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}><span style={{ color: "#888" }}>{label}</span><span style={{ color: "#111", fontWeight: 500 }}>{value}</span></div>))}</div><button onClick={submit} disabled={loading} style={btnS}>{loading ? "Enviando..." : "✓ Confirmar agendamento"}</button><button onClick={() => setStep(2)} style={bkS}>← Voltar</button></>)}
          </>
        )}
      </div>
    </div>
  );
};

// ── Mock visuals ────────────────────────────────────────────
function InboxMock() {
  const items = [
    { n: "Lucas Araújo", m: "Como posso te ajudar...", b: 0 },
    { n: "Gilberto Souza", m: "Meu email é gilberto.souza...", b: 1 },
    { n: "Rafa Soares", m: "Tenho uma dúvida sobre a...", b: 3 },
    { n: "Letícia Moreira", m: "Qual é a sua dúvida?", b: 0 },
    { n: "Aline Pavan", m: "Quantas pessoas trab...", b: 0 },
  ];
  return (
    <div className="rounded-2xl bg-white border border-black/5 p-3 grid grid-cols-2 gap-2 text-[10px]" style={{ boxShadow: "0 10px 30px rgba(10,31,23,0.08)" }}>
      <div className="space-y-1.5">
        {items.map((i, k) => (
          <div key={k} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#eff4ff]">
            <span className="w-6 h-6 rounded-full grid place-items-center text-[9px] font-bold shrink-0" style={{ background: `${G.primary}20`, color: G.primaryDark }}>{i.n[0]}</span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold truncate" style={{ color: G.ink }}>{i.n}</p>
              <p className="truncate" style={{ color: G.inkSoft }}>{i.m}</p>
            </div>
            {i.b > 0 && <span className="w-4 h-4 grid place-items-center rounded-full text-[8px] font-bold text-white shrink-0" style={{ background: G.primary }}>{i.b}</span>}
          </div>
        ))}
      </div>
      <div className="rounded-lg p-2 flex flex-col" style={{ background: G.bgSoft }}>
        <div className="flex items-center gap-1.5 pb-2 border-b border-black/5">
          <span className="w-5 h-5 rounded-full" style={{ background: `${G.primary}20` }} />
          <div>
            <p className="font-semibold" style={{ color: G.ink }}>Lucas Araújo</p>
            <p style={{ color: G.primary }}>WhatsApp</p>
          </div>
        </div>
        <div className="flex-1 space-y-1.5 py-2">
          <div className="max-w-[80%] px-2 py-1 rounded bg-white text-[10px]" style={{ color: G.ink }}>Oi, boa tarde</div>
          <div className="max-w-[80%] ml-auto px-2 py-1 rounded text-[10px] text-white" style={{ background: G.primary }}>Olá, boa tarde, tudo bem?</div>
          <div className="max-w-[80%] ml-auto px-2 py-1 rounded text-[10px] text-white" style={{ background: G.primary }}>Como posso te ajudar hoje?</div>
        </div>
        <div className="mt-1 px-2 py-1 rounded bg-white text-[9px]" style={{ color: G.inkSoft }}>
          Escreva sua resposta... <span className="float-right font-bold" style={{ color: G.primary }}>Enviar</span>
        </div>
      </div>
    </div>
  );
}

function ChatbotMock() {
  return (
    <div className="rounded-2xl bg-white border border-black/5 p-3" style={{ boxShadow: "0 10px 30px rgba(10,31,23,0.08)" }}>
      <div className="rounded-xl p-3 mb-2" style={{ background: G.primary }}>
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-white/30" />
          <div>
            <p className="text-xs font-semibold text-white">Ana da kelmor</p>
            <p className="text-[9px] text-white/80">Online agora</p>
          </div>
        </div>
      </div>
      <div className="rounded-xl p-3 space-y-2" style={{ background: G.bgSoft }}>
        <div className="flex items-center gap-2 pb-2 border-b border-black/5">
          <span className="w-6 h-6 rounded-full" style={{ background: G.primary }} />
          <p className="text-[10px] font-semibold" style={{ color: G.ink }}>Martha</p>
        </div>
        <div className="space-y-1.5">
          <div className="max-w-[70%] h-3 rounded bg-white" />
          <div className="max-w-[60%] h-3 rounded bg-white" />
          <div className="max-w-[75%] ml-auto h-3 rounded" style={{ background: G.primary, opacity: 0.5 }} />
          <div className="max-w-[55%] ml-auto h-3 rounded" style={{ background: G.primary, opacity: 0.5 }} />
          <div className="max-w-[65%] h-3 rounded bg-white" />
        </div>
      </div>
    </div>
  );
}

function AgentMock() {
  return (
    <div className="relative">
      <div className="rounded-2xl bg-white p-4 max-w-[220px]" style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-7 h-7 rounded-full" style={{ background: G.primary }} />
          <div>
            <p className="text-[10px] font-semibold" style={{ color: G.ink }}>Martha AI</p>
            <p className="text-[8px]" style={{ color: G.primary }}>● online</p>
          </div>
        </div>
        <div className="space-y-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full text-[7px] grid place-items-center font-bold text-white shrink-0" style={{ background: G.primaryDark }}>AI</span>
              <div className="flex-1 h-3 rounded" style={{ background: `${G.primary}30` }} />
            </div>
          ))}
        </div>
      </div>
      <div className="hidden sm:flex flex-col absolute -right-2 top-2 space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1.5 bg-white rounded-full px-2 py-1.5" style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
            <span className="w-5 h-5 rounded-full shrink-0" style={{ background: `${G.primary}30` }} />
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-2 h-2 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Module card ─────────────────────────────────────────────
function ModuleCard({ tag, title, desc, dark, visual, onDemo }: {
  tag: string; title: string; desc: string; dark: boolean; visual: string; onDemo: () => void;
}) {
  const bg = dark ? G.primary : "white";
  const fg = dark ? "white" : G.ink;
  const sub = dark ? "rgba(255,255,255,0.85)" : G.inkSoft;
  const border = dark ? "transparent" : "rgba(10,31,23,0.08)";

  return (
    <div
      className="rounded-3xl p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center"
      style={{ background: bg, border: `1px solid ${border}`, boxShadow: "0 10px 40px rgba(10,31,23,0.06)" }}
    >
      <div>
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="grid place-items-center w-5 h-5 rounded-full" style={{ background: dark ? "white" : G.primary }}>
            <CheckCircle2 className="w-3 h-3" style={{ color: dark ? G.primary : "white" }} />
          </span>
          <span className="text-[10px] font-bold tracking-wider" style={{ color: sub }}>{tag}</span>
        </div>
        <h3 className="font-display font-bold text-2xl md:text-3xl leading-tight" style={{ color: fg }}>
          {title}
        </h3>
        <p className="mt-4 text-sm md:text-base leading-relaxed" style={{ color: sub }}>
          {desc}
        </p>
        {dark && (
          <button
            onClick={onDemo}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-white transition-all hover:scale-[1.02]"
            style={{ color: G.primaryDark }}
          >
            Ver demonstração
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="flex justify-center">
        {visual === "inbox" && <InboxMock />}
        {visual === "chatbot" && <ChatbotMock />}
        {visual === "agent" && <AgentMock />}
      </div>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────
const ChatPage = () => {
  const [modal, setModal] = useState(false);

  return (
    <>
      <main className="min-h-screen bg-white">
        <Navbar />

        {/* ── HERO ──────────────────────────────────────── */}
        <section
          className="relative overflow-hidden pt-36 pb-28 md:pt-44 md:pb-36"
          style={{ background: G.bg }}
        >
          <div
            className="absolute -top-32 -right-20 w-[520px] h-[520px] rounded-full opacity-60 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(22,179,100,0.25), transparent 70%)" }}
          />
          <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="flex items-center gap-3 mb-7">
                <span className="grid place-items-center w-10 h-10 rounded-2xl shrink-0" style={{ background: G.primary, boxShadow: `0 8px 24px ${G.primary}50` }}>
                  <Zap className="w-5 h-5 text-white" fill="white" />
                </span>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border text-xs font-semibold" style={{ color: G.primaryDark, borderColor: `${G.primary}30` }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: G.primary }} />
                  kelmor Atendimento
                </div>
              </div>
              <h1 className="font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05]" style={{ color: G.ink }}>
                Enquanto você descansa,
                <br />
                seu concorrente está
                <br />
                <span style={{ color: G.primary }}>vendendo o DOBRO.</span>
              </h1>
              <p className="mt-7 text-lg md:text-xl max-w-xl leading-relaxed" style={{ color: G.inkSoft }}>
                Solução simples que se conecta ao seu número atual. Sem alterar sua rotina, sem custos de disparos.
              </p>

              <div className="mt-9 inline-flex flex-col gap-3 p-3 rounded-2xl bg-white border border-black/5" style={{ boxShadow: "0 10px 30px rgba(10,31,23,0.06)" }}>
                <button
                  onClick={() => setModal(true)}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-full transition-all hover:scale-[1.02]"
                  style={{ background: G.primary, boxShadow: `0 10px 30px ${G.primary}55` }}
                >
                  Ver demonstração
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <div className="flex items-center gap-3 px-3 py-1">
                  <span className="grid place-items-center w-8 h-8 rounded-full bg-[#1877F2]/10 shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: G.ink }}>Certificado Meta Business</p>
                    <p className="text-xs" style={{ color: G.inkSoft }}>De acordo com novas regras do WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — chat visual */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 grid grid-cols-3 gap-4 opacity-25 select-none pointer-events-none">
                {["0,28%", "0,01%", "2,4×", "+184", "98%", "42s"].map((v, i) => (
                  <div key={i} className="rounded-2xl bg-white border border-black/5 p-6 flex items-center justify-center font-display text-3xl font-bold" style={{ color: G.ink }}>
                    {v}
                  </div>
                ))}
              </div>
              <div className="relative rounded-3xl bg-white border border-black/5 p-6 ml-auto max-w-sm" style={{ boxShadow: "0 30px 80px rgba(10,31,23,0.12)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="grid place-items-center w-9 h-9 rounded-full shrink-0" style={{ background: G.primary }}>
                    <MessageSquare className="w-4 h-4 text-white" fill="white" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: G.ink }}>kelmor Bot</p>
                    <p className="text-[10px]" style={{ color: G.primary }}>● online</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="max-w-[85%] px-3 py-2 rounded-2xl rounded-tl-sm text-[12px]" style={{ background: G.bgSoft, color: G.ink }}>
                    Oi! Quer agendar uma demonstração?
                  </div>
                  <div className="max-w-[85%] ml-auto px-3 py-2 rounded-2xl rounded-tr-sm text-[12px] text-white" style={{ background: G.primary }}>
                    Sim, pode ser amanhã 10h
                  </div>
                  <div className="max-w-[85%] px-3 py-2 rounded-2xl rounded-tl-sm text-[12px]" style={{ background: G.bgSoft, color: G.ink }}>
                    Agendado ✓ você receberá o link por aqui.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Logos strip */}
          <div className="relative mt-20 mx-auto max-w-6xl px-6">
            <p className="text-center text-xs font-semibold tracking-wider mb-6" style={{ color: G.inkSoft }}>
              MAIS DE 3 MIL EMPRESAS JÁ AUMENTARAM SEUS RESULTADOS COM A{" "}
              <span style={{ color: G.primaryDark }}>KELMOR</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
              {logos.map((l) => (
                <span key={l} className="text-sm font-semibold" style={{ color: G.inkSoft }}>{l}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── COMPARAÇÃO ────────────────────────────────── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-3xl px-6">

            <h2 className="font-display font-bold text-3xl md:text-4xl text-center tracking-tight mb-12" style={{ color: G.ink }}>
              Esse sistema não é pra
              {" "}
              <span style={{ color: G.primary }}>qualquer um</span>
            </h2>

            {/* Table — desktop: 2 cols / mobile: stacked cards */}
            {(() => {
              const rows = [
                { bad: "Pagamento por disparos ou janelas de conversas", good: "Pacote fixo por volume de contatos" },
                { bad: "+R$2.000 por mês e mínimo de 5 atendentes", good: "Planos acessíveis a partir de 100 contatos por mês" },
                { bad: "Alto custo de implementação da plataforma", good: "Implementação com gerente de contas exclusivo" },
                { bad: "Plataforma criada para SAC e suporte", good: "Plataforma criada para times de marketing e vendas" },
              ];
              return (
                <>
                  {/* Desktop table */}
                  <div className="hidden md:block rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(0,0,0,0.09)" }}>
                    <div className="grid grid-cols-2">
                      <div className="px-5 py-5 text-center border-b border-r" style={{ borderColor: "rgba(0,0,0,0.09)" }}>
                        <span className="text-xl font-bold" style={{ color: G.inkSoft }}>Outras soluções</span>
                      </div>
                      <div className="px-5 py-5 text-center border-b flex items-center justify-center gap-2.5" style={{ borderColor: "rgba(0,0,0,0.09)", background: `${G.primary}07` }}>
                        <span className="text-xl font-bold" style={{ color: G.ink }}>Sistema de atendimento</span>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full border" style={{ color: G.primary, borderColor: `${G.primary}35`, background: `${G.primary}0d` }}>by kelmor</span>
                      </div>
                    </div>
                    {rows.map((row, i) => (
                      <div key={i} className="grid grid-cols-2" style={{ borderBottom: i < 3 ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
                        <div className="px-5 py-5 flex items-start gap-3 border-r" style={{ borderColor: "rgba(0,0,0,0.09)" }}>
                          <span className="w-[22px] h-[22px] rounded-full border-2 border-red-400 grid place-items-center shrink-0 mt-0.5"><span className="text-red-400 font-bold leading-none" style={{ fontSize: 13 }}>×</span></span>
                          <span className="text-sm leading-relaxed" style={{ color: G.inkSoft }}>{row.bad}</span>
                        </div>
                        <div className="px-5 py-5 flex items-start gap-3" style={{ background: `${G.primary}06` }}>
                          <span className="w-[22px] h-[22px] rounded-full border-2 grid place-items-center shrink-0 mt-0.5" style={{ borderColor: G.primary }}><span className="font-bold leading-none" style={{ color: G.primary, fontSize: 11 }}>✓</span></span>
                          <span className="text-sm leading-relaxed" style={{ color: G.ink }}>{row.good}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mobile 2-col table */}
                  <div className="md:hidden rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(0,0,0,0.09)" }}>
                    {/* Header */}
                    <div className="grid grid-cols-2">
                      <div className="px-3 py-4 text-center border-b border-r" style={{ borderColor: "rgba(0,0,0,0.09)" }}>
                        <span className="text-sm font-bold" style={{ color: G.inkSoft }}>Outras soluções</span>
                      </div>
                      <div className="px-3 py-4 text-center border-b flex flex-col items-center justify-center gap-1" style={{ borderColor: "rgba(0,0,0,0.09)", background: `${G.primary}07` }}>
                        <span className="text-sm font-bold" style={{ color: G.ink }}>Sistema de atendimento</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border" style={{ color: G.primary, borderColor: `${G.primary}35`, background: `${G.primary}0d` }}>by kelmor</span>
                      </div>
                    </div>
                    {/* Rows */}
                    {rows.map((row, i) => (
                      <div key={i} className="grid grid-cols-2" style={{ borderBottom: i < rows.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
                        <div className="px-3 py-4 flex flex-col items-center gap-2 border-r" style={{ borderColor: "rgba(0,0,0,0.09)" }}>
                          <span className="w-6 h-6 rounded-full border-2 border-red-400 grid place-items-center shrink-0">
                            <span className="text-red-400 font-bold leading-none" style={{ fontSize: 13 }}>×</span>
                          </span>
                          <span className="text-xs text-center leading-snug" style={{ color: G.inkSoft }}>{row.bad}</span>
                        </div>
                        <div className="px-3 py-4 flex flex-col items-center gap-2" style={{ background: `${G.primary}06` }}>
                          <span className="w-6 h-6 rounded-full border-2 grid place-items-center shrink-0" style={{ borderColor: G.primary }}>
                            <span className="font-bold leading-none" style={{ color: G.primary, fontSize: 11 }}>✓</span>
                          </span>
                          <span className="text-xs text-center leading-snug font-medium" style={{ color: G.ink }}>{row.good}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}

            {/* CTA strip */}
            <div
              className="mt-5 rounded-2xl overflow-hidden flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-7 relative"
              style={{ background: G.bgSoft, border: `1.5px solid ${G.primary}22` }}
            >
              {/* WhatsApp bubble decoration */}
              <div className="hidden sm:grid grid-cols-3 gap-2 shrink-0 opacity-30 pointer-events-none select-none" style={{ width: 80 }}>
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-6 h-6 rounded-lg grid place-items-center" style={{ background: `${G.primary}20` }}>
                    <Zap className="w-3.5 h-3.5" style={{ color: G.primary }} fill={G.primary} />
                  </div>
                ))}
              </div>

              <div className="flex-1 text-center sm:text-left">
                <p className="text-base font-bold" style={{ color: G.ink }}>
                  Pronto para{" "}
                  <span style={{ color: G.primary }}>qualificar seus leads</span>{" "}
                  automaticamente?
                </p>
                <p className="text-sm mt-1" style={{ color: G.inkSoft }}>
                  Configuração simples e rápida, descubra a diferença hoje mesmo.
                </p>
              </div>

              <button
                onClick={() => setModal(true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white whitespace-nowrap transition-all hover:scale-[1.02] shrink-0"
                style={{ background: G.primary, boxShadow: `0 8px 24px ${G.primary}45` }}
              >
                Ver demonstração
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </section>

        {/* ── MÓDULOS ───────────────────────────────────── */}
        <section className="pt-4 pb-6 md:pt-6 md:pb-10 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight" style={{ color: G.ink }}>
                WhatsApp para vender.
                <br />
                <span style={{ color: G.primary }}>Não para atender.</span>
              </h2>
              <p className="mt-4 text-base md:text-lg" style={{ color: G.inkSoft }}>
                Escolha quais módulos quer contratar para sua operação
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {modules.slice(0, 2).map((m) => (
                <ModuleCard key={m.tag} {...m} onDemo={() => setModal(true)} />
              ))}
              <div className="md:col-span-2">
                <ModuleCard {...modules[2]} onDemo={() => setModal(true)} />
              </div>
            </div>
          </div>
        </section>

        {/* ── NA PRÁTICA ────────────────────────────────── */}
        <section className="relative py-12 md:py-16 overflow-hidden" style={{ background: `radial-gradient(ellipse 90% 60% at 50% 0%, ${G.bgSoft} 0%, #f8faff 40%, #fff 75%)` }}>

          {/* Faded phone decorations */}
          <div className="hidden md:block absolute left-6 top-[18%] w-16 h-32 rounded-2xl opacity-50 border" style={{ background: G.bgSoft, borderColor: `${G.primary}30` }} />
          <div className="hidden md:block absolute left-12 top-[36%] w-14 h-28 rounded-xl opacity-35 border" style={{ background: G.bgSoft, borderColor: `${G.primary}20` }} />
          <div className="hidden md:block absolute right-6 top-[18%] w-16 h-32 rounded-2xl opacity-50 border" style={{ background: G.bgSoft, borderColor: `${G.primary}30` }} />
          <div className="hidden md:block absolute right-12 top-[36%] w-14 h-28 rounded-xl opacity-35 border" style={{ background: G.bgSoft, borderColor: `${G.primary}20` }} />

          <div className="relative mx-auto max-w-lg px-6">

            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight" style={{ color: G.ink }}>
                Na prática é assim:
              </h2>
              <p className="mt-3 text-sm md:text-base" style={{ color: G.inkSoft }}>
                A história de um lead qualificado do início ao fim
              </p>
            </div>

            {/* Steps card */}
            <div
              className="rounded-3xl bg-white px-10 py-10"
              style={{ border: `1.5px solid ${G.primary}30`, boxShadow: `0 8px 40px ${G.primary}12, 0 2px 8px rgba(0,0,0,0.04)` }}
            >
              {[
                {
                  title: "Potencial cliente chama sua empresa no WhatsApp",
                  desc: <>Alguém viu seu anúncio, clicou e chegou direto no seu WhatsApp Business. <span style={{ color: "rgba(45,49,66,0.45)" }}>Até aqui nada muda do processo atual.</span></>
                },
                {
                  title: "Você configura as perguntas de qualificação",
                  desc: <>Você define os critérios: orçamento, tipo de negócio, localização. <span style={{ color: G.primary, fontWeight: 600 }}>Tudo configurado em 4 minutos</span>.</>
                },
                {
                  title: "O sistema faz as perguntas como se fosse você",
                  desc: <>A IA conversa naturalmente, faz as perguntas certas e responde dúvidas <span style={{ color: G.primary, fontWeight: 600 }}>usando o conhecimento que você treina</span>.</>
                },
                {
                  title: "Você assume quando o lead estiver qualificado",
                  desc: <>Você só recebe o lead que vale a pena. Seu tempo é focado apenas em <span style={{ color: G.primary, fontWeight: 600 }}>oportunidades reais de venda</span>.</>
                },
                {
                  title: "Continue usando seu número atual",
                  desc: <>Solução 100% de acordo com as novas regras do Meta. <span style={{ color: G.primary, fontWeight: 600 }}>Sem riscos de perder seu número</span>.</>
                },
              ].map((step, i, arr) => (
                <div key={i} className="flex gap-5" style={{ paddingBottom: i < arr.length - 1 ? 0 : 0 }}>
                  {/* Left: circle + line */}
                  <div className="flex flex-col items-center shrink-0">
                    <div
                      className="w-7 h-7 rounded-full grid place-items-center text-xs font-bold text-white shrink-0 z-10"
                      style={{ background: G.primary, boxShadow: `0 0 0 4px ${G.primary}20` }}
                    >
                      {i + 1}
                    </div>
                    {i < arr.length - 1 && (
                      <div className="flex-1 w-0.5 my-2" style={{ background: `${G.primary}30`, minHeight: 40 }} />
                    )}
                  </div>
                  {/* Right: text */}
                  <div style={{ paddingBottom: i < arr.length - 1 ? 36 : 0 }}>
                    <p className="text-base font-bold leading-snug" style={{ color: G.ink, marginBottom: 8 }}>{step.title}</p>
                    <p className="text-sm leading-relaxed" style={{ color: G.inkSoft, fontSize: 14 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-3 gap-0 text-center">
              {[
                { value: "+2k", label: "Clientes ativos na plataforma" },
                { value: "500k+", label: "Conversas automatizadas por mês" },
                { value: "97%", label: "Taxa de satisfação dos clientes" },
              ].map((s, i) => (
                <div key={s.label} className="px-4" style={{ borderRight: i < 2 ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
                  <div className="font-display font-black leading-none mb-2" style={{ fontSize: "clamp(2.2rem,6vw,3rem)", color: G.primary }}>
                    {s.value}
                  </div>
                  <div className="text-xs leading-snug" style={{ color: G.inkSoft }}>{s.label}</div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── A VIRADA ──────────────────────────────────── */}
        <section className="py-20 md:py-28" style={{ background: "#e8e8e8" }}>
          <div className="mx-auto max-w-2xl px-6 text-center">

            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-red-400 text-xs font-bold tracking-widest uppercase text-red-500 mb-8">
              A VIRADA
            </div>

            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1]" style={{ color: G.ink }}>
              O problema do seu atendimento é{" "}
              <span className="text-red-500">estrutural</span>
              , não comportamental.
            </h2>

            <p className="mt-7 text-base md:text-lg leading-relaxed" style={{ color: G.inkSoft }}>
              Você não precisa de mais vendedores, mais scripts ou mais ferramentas.
              Você precisa de um{" "}
              <span className="text-red-500 font-semibold">filtro que separa lead quente de lead frio</span>{" "}
              antes do seu time gastar energia.
            </p>

            <p className="mt-5 text-base md:text-lg leading-relaxed" style={{ color: G.inkSoft }}>
              É isso que o Sistema de atendimento resolve — atendimento automatizado que{" "}
              <span className="text-red-500 font-semibold">só passa pra você quem está pronto pra comprar.</span>{" "}
              Não é teoria. É processo.
            </p>

            <a
              href="#cta"
              className="inline-flex flex-col items-center gap-1 mt-10 text-xs font-bold tracking-widest uppercase text-red-500 hover:opacity-75 transition-opacity animate-float-slow"
            >
              <span className="text-xl">↓</span>
              VEJA COMO FUNCIONA
            </a>

          </div>
        </section>

        {/* ── RECURSOS ──────────────────────────────────── */}
        <section className="py-24 md:py-32" style={{ background: G.bgSoft }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight" style={{ color: G.ink }}>
                Pare de perder vendas.{" "}
                <span style={{ color: G.primary }}>Temos tudo que você precisa.</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {resources.map((r) => {
                const Icon = r.icon;
                return (
                  <article
                    key={r.title}
                    className="p-7 rounded-2xl bg-white border border-black/5 hover:-translate-y-1 transition-all"
                    style={{ boxShadow: "0 4px 14px rgba(10,31,23,0.04)" }}
                  >
                    <span className="grid place-items-center w-12 h-12 rounded-xl mb-5" style={{ background: `${G.primary}18` }}>
                      <Icon className="w-5 h-5" style={{ color: G.primaryDark }} strokeWidth={2.2} />
                    </span>
                    <h3 className="font-display font-bold text-lg leading-snug" style={{ color: G.ink }}>
                      {r.title}
                    </h3>
                    {r.sub && <p className="text-sm font-medium mt-0.5" style={{ color: G.inkSoft }}>{r.sub}</p>}
                    <p className="text-sm mt-3 leading-relaxed" style={{ color: G.inkSoft }}>{r.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────── */}
        <section id="cta" className="py-24 md:py-32 bg-white">
          <div className="mx-auto max-w-5xl px-6">
            <div
              className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center"
              style={{
                background: `linear-gradient(135deg, ${G.primaryDark} 0%, ${G.primary} 100%)`,
                boxShadow: `0 30px 80px ${G.primary}55`,
              }}
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight">
                Pronto pra vender mais
                <br />
                no seu WhatsApp?
              </h2>
              <p className="mt-5 text-lg text-white/85 max-w-xl mx-auto">
                Conecte seu número atual e comece a qualificar leads em minutos.
              </p>
              <button
                onClick={() => setModal(true)}
                className="mt-9 inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold bg-white transition-all hover:scale-[1.02]"
                style={{ color: G.primaryDark, boxShadow: "0 12px 40px rgba(0,0,0,0.15)" }}
              >
                Ver demonstração
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ── FOOTER ────────────────────────────────────── */}
        <footer className="relative py-16" style={{ background: "#05091a" }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid md:grid-cols-4 gap-10">
              <div className="md:col-span-2">
                <KelmorLogo variant="light" size={20} />
                <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)", maxWidth: 320 }}>
                  Tecnologia para empresas que querem crescer com método, no seu ritmo.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Produtos</p>
                <ul className="space-y-2">
                  {[["kelmor Gestão", "/gestao"], ["kelmor IA", "/ia"], ["kelmor Chat", "/whatsapp"], ["kelmor Sites", "/sites"], ["Sistema de atendimento", "/speedchat"]].map(([label, href]) => (
                    <li key={label}><a href={href} className="text-sm transition-colors" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{label}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Empresa</p>
                <ul className="space-y-2">
                  {[["FAQ", "#faq"], ["Contato", "#cta"], ["Privacidade", "#"], ["Termos", "#"]].map(([label, href]) => (
                    <li key={label}><a href={href} className="text-sm transition-colors" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{label}</a></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>© {new Date().getFullYear()} kelmor. Todos os direitos reservados.</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Feito no Brasil 🇧🇷</p>
            </div>
          </div>
        </footer>
      </main>

      <Modal isOpen={modal} onClose={() => setModal(false)} />

      {/* ── Sticky CTA — mobile only ─────────────────────── */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-3" style={{ background: "linear-gradient(to top, rgba(255,255,255,0.98) 70%, transparent)" }}>
        <div
          className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
          style={{ background: G.primary, boxShadow: `0 -4px 30px ${G.primary}55` }}
        >
          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-white/70 mb-0.5">PARE DE PERDER VENDA</p>
            <p className="text-sm font-semibold text-white leading-tight">Seu concorrente já está usando isso.</p>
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

export default ChatPage;
