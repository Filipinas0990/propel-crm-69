# Kelmor Chat Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o placeholder `WhatsappPage.tsx` por uma landing page de vendas completa para o produto Kelmor Chat, seguindo o design spec em `docs/superpowers/specs/2026-06-01-kelmor-chat-design.md`.

**Architecture:** Single-file page seguindo o padrão do `ChatPage.tsx` (Speedchat) — todas as seções, helpers e componentes mock ficam em `src/pages/WhatsappPage.tsx`. Reutiliza `Navbar` e `KelmorLogo` existentes. Modal copiado e adaptado do `ChatPage.tsx`. Hero dark (#0a0a0a) diferencia visualmente do Speedchat (azul claro).

**Tech Stack:** React 18, TypeScript, Tailwind CSS, Lucide React, Supabase JS client (`@/lib/supabaseClient`)

---

## File Map

| Arquivo | Ação | Responsabilidade |
|---------|------|-----------------|
| `src/pages/WhatsappPage.tsx` | Rewrite completo | Toda a landing page — constantes, modal, mocks, seções, page component |
| `src/test/WhatsappPage.test.tsx` | Criar | Testes de render, abertura do modal, navegação de steps |

Nenhum outro arquivo é alterado. Rota `/whatsapp` já existe em `App.tsx`.

---

### Task 1: Scaffold + Modal + render test

**Files:**
- Modify: `src/pages/WhatsappPage.tsx` (rewrite total)
- Create: `src/test/WhatsappPage.test.tsx`

- [ ] **Step 1: Escrever o teste de render (vai falhar — arquivo ainda é placeholder)**

Criar `src/test/WhatsappPage.test.tsx`:

```tsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import WhatsappPage from "@/pages/WhatsappPage";

vi.mock("@/lib/supabaseClient", () => ({
  supabase: {
    from: () => ({ insert: vi.fn().mockResolvedValue({ error: null }) }),
  },
}));

vi.mock("@/components/Navbar", () => ({
  default: () => <nav data-testid="navbar">Navbar</nav>,
}));

vi.mock("@/components/KelmorLogo", () => ({
  default: () => <span>Logo</span>,
}));

describe("WhatsappPage", () => {
  it("renders headline", () => {
    render(<WhatsappPage />);
    expect(screen.getByText(/enquanto você dorme/i)).toBeInTheDocument();
  });

  it("opens modal when hero CTA is clicked", () => {
    render(<WhatsappPage />);
    const ctaBtns = screen.getAllByRole("button", { name: /agendar demonstração/i });
    fireEvent.click(ctaBtns[0]);
    expect(screen.getByText(/preencha seus dados/i)).toBeInTheDocument();
  });

  it("modal step 1 advances on valid input", async () => {
    render(<WhatsappPage />);
    fireEvent.click(screen.getAllByRole("button", { name: /agendar demonstração/i })[0]);
    fireEvent.change(screen.getByPlaceholderText(/ex: joão/i), { target: { value: "João", name: "nome" } });
    fireEvent.change(screen.getByPlaceholderText(/\(11\)/i), { target: { value: "11999999999", name: "whatsapp" } });
    fireEvent.click(screen.getByRole("button", { name: /continuar/i }));
    await waitFor(() => expect(screen.getByPlaceholderText(/seuemail/i)).toBeInTheDocument());
  });
});
```

- [ ] **Step 2: Rodar o teste — confirmar que falha**

```bash
npm test -- WhatsappPage
```

Esperado: FAIL — "unable to find element" (página ainda é placeholder)

- [ ] **Step 3: Escrever o scaffold da página com Modal**

Substituir TODO o conteúdo de `src/pages/WhatsappPage.tsx`:

```tsx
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
```

- [ ] **Step 4: Rodar os testes — 2 passam, 1 falha (headline ainda não está na página)**

```bash
npm test -- WhatsappPage
```

Esperado: FAIL no teste "renders headline" — isso é esperado. Os outros testes de modal podem passar parcialmente.

- [ ] **Step 5: Commit do scaffold**

```bash
git add src/pages/WhatsappPage.tsx src/test/WhatsappPage.test.tsx
git commit -m "feat: scaffold WhatsappPage with Modal and test suite"
```

---

### Task 2: S1 — Hero (dark)

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar o ChatMock e o Hero — substituir o comentário `{/* sections added in subsequent tasks */}` pelo bloco completo abaixo**

Localizar a linha `{/* sections added in subsequent tasks */}` dentro do `<main>` e substituir por:

```tsx
        {/* ── ANNOUNCEMENT BAR ─────────────────────────── */}
        <div
          className="fixed top-0 inset-x-0 z-[51] text-center py-2 px-4 text-xs font-bold tracking-wide text-white"
          style={{ background: G.primary }}
        >
          IA treinada com o conhecimento da sua imobiliária — responde como você, 24h por dia
        </div>

        {/* ── HERO ──────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-36 pb-28 md:pt-44 md:pb-36" style={{ background: "#0a0a0a" }}>
          {/* glow decoration */}
          <div
            className="absolute -top-32 -right-20 w-[520px] h-[520px] rounded-full opacity-40 blur-3xl pointer-events-none"
            style={{ background: `radial-gradient(circle, ${G.primary}40, transparent 70%)` }}
          />

          <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              {/* Badge row */}
              <div className="flex items-center gap-3 mb-7">
                <span className="grid place-items-center w-10 h-10 rounded-2xl shrink-0" style={{ background: G.primary, boxShadow: `0 8px 24px ${G.primary}50` }}>
                  <Zap className="w-5 h-5 text-white" fill="white" />
                </span>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold" style={{ color: "#93b4ef", borderColor: `${G.primary}40`, background: `${G.primary}18` }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: G.primary }} />
                  kelmor Chat · Imobiliário
                </div>
              </div>

              {/* Headline */}
              <h1 className="font-display font-black tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.05] text-white">
                Enquanto você dorme,
                <br />
                seu lead já escolheu
                <br />
                <span style={{ color: G.primary }}>outro corretor.</span>
              </h1>

              {/* Subtitle */}
              <p className="mt-7 text-lg md:text-xl max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                Assistente de IA no seu próprio WhatsApp. Responde na hora, qualifica o lead e agenda a visita — enquanto você faz o que importa.
              </p>

              {/* Star rating */}
              <div className="flex items-center gap-3 mt-5 mb-7">
                <span className="text-yellow-400 text-sm tracking-tight">★★★★★</span>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>+800 corretores já usam · média 4.9</span>
              </div>

              {/* CTA box */}
              <div className="inline-flex flex-col gap-3 p-3 rounded-2xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <button
                  onClick={() => setModal(true)}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-full transition-all hover:scale-[1.02]"
                  style={{ background: G.primary, boxShadow: `0 10px 30px ${G.primary}55` }}
                >
                  Agendar demonstração gratuita
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <div className="flex items-center gap-3 px-3 py-1">
                  <span className="grid place-items-center w-8 h-8 rounded-full shrink-0" style={{ background: "rgba(24,119,242,0.15)" }}>
                    <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Sem alterar seu número atual</p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Configurado em menos de 10 minutos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — WhatsApp chat mock */}
            <div className="relative hidden lg:flex justify-center">
              {/* Faded stats grid */}
              <div className="absolute inset-0 grid grid-cols-3 gap-4 opacity-10 select-none pointer-events-none">
                {["3×", "97%", "24h", "+800", "<2min", "4.9"].map((v, i) => (
                  <div key={i} className="rounded-2xl border flex items-center justify-center font-display text-2xl font-black text-white" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                    {v}
                  </div>
                ))}
              </div>

              {/* Chat card */}
              <div className="relative rounded-3xl p-5 max-w-[280px] ml-auto" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
                {/* Chat header */}
                <div className="flex items-center gap-3 pb-4 mb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span className="grid place-items-center w-9 h-9 rounded-full shrink-0" style={{ background: G.primary }}>
                    <MessageSquare className="w-4 h-4 text-white" fill="white" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Kelmor Chat</p>
                    <p className="text-[10px]" style={{ color: G.primary }}>● online</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-2">
                  {[
                    { text: "Oi, tem apto no Itaim até 800k?", mine: false },
                    { text: "Tenho 3 opções ideais! Posso agendar uma visita hoje?", mine: true },
                    { text: "Sim, às 15h está bom", mine: false },
                    { text: "Agendado. Te envio o endereço agora.", mine: true },
                  ].map((msg, i) => (
                    <div
                      key={i}
                      className={`max-w-[85%] px-3 py-2 rounded-2xl text-[12px] leading-relaxed ${msg.mine ? "ml-auto rounded-tr-sm text-white" : "rounded-tl-sm"}`}
                      style={msg.mine ? { background: G.primary } : { background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.85)" }}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>

                {/* Timestamp */}
                <p className="text-right mt-3 text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>
                  02:34 — respondido automaticamente
                </p>
              </div>
            </div>
          </div>

          {/* Portais strip */}
          <div className="relative mt-20 mx-auto max-w-6xl px-6">
            <p className="text-center text-xs font-semibold tracking-wider mb-6" style={{ color: "rgba(255,255,255,0.25)" }}>
              CORRETORES QUE JÁ USAM RECEBEM LEADS DE
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {["Zap Imóveis", "OLX", "VivaReal", "ImóvelWeb", "Loft"].map((l) => (
                <span key={l} className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.3)" }}>{l}</span>
              ))}
            </div>
          </div>
        </section>
```

- [ ] **Step 2: Rodar os testes**

```bash
npm test -- WhatsappPage
```

Esperado: todos os 3 testes PASS (headline agora existe na página)

- [ ] **Step 3: Verificar visualmente no browser**

```bash
npm run dev
```

Abrir `http://localhost:8080/whatsapp` (ou a porta que aparecer). Conferir:
- Announcement bar azul no topo
- Hero dark com headline correta
- Chat mock visível em desktop
- Portais strip no rodapé da seção

- [ ] **Step 4: Commit**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: add Kelmor Chat hero section (dark)"
```

---

### Task 3: S2 — Os 3 Momentos Que Custam Comissão (light)

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar a seção S2 logo após o fechamento da `</section>` do Hero**

```tsx
        {/* ── S2: 3 MOMENTOS ────────────────────────────── */}
        <section className="py-24 md:py-32" style={{ background: "#f8f8f8" }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight" style={{ color: G.ink }}>
                3 momentos que{" "}
                <span style={{ color: "#dc2626" }}>custam comissão</span>
              </h2>
              <p className="mt-4 text-base md:text-lg" style={{ color: G.inkSoft }}>
                Acontece todo dia no WhatsApp de todo corretor brasileiro.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  num: "01",
                  title: "Fora do horário",
                  desc: "Lead chega às 23h, você responde amanhã de manhã. Concorrente respondeu às 23h05 e já marcou a visita.",
                  stat: "78% dos leads convertem com quem responde primeiro",
                },
                {
                  num: "02",
                  title: "Sem tempo para qualificar",
                  desc: "Você atende 10 leads por dia mas só 2 têm perfil real. Os outros 8 tomam seu tempo e não compram.",
                  stat: "Corretor gasta 3h/dia com leads não qualificados",
                },
                {
                  num: "03",
                  title: "Lead que esfria",
                  desc: "Cliente pediu informações, você prometeu enviar depois. Depois virou silêncio e a venda foi para outro.",
                  stat: "Lead perde 80% do interesse em 1h sem resposta",
                },
              ].map((card) => (
                <article
                  key={card.num}
                  className="p-8 rounded-3xl bg-white border transition-all hover:-translate-y-1"
                  style={{ borderColor: "rgba(0,0,0,0.07)", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}
                >
                  <span className="text-5xl font-black block mb-5" style={{ color: `${G.primary}20` }}>{card.num}</span>
                  <h3 className="font-display font-bold text-xl mb-3" style={{ color: G.ink }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: G.inkSoft }}>{card.desc}</p>
                  <div
                    className="text-xs font-semibold leading-snug px-4 py-3 rounded-xl"
                    style={{ background: "#fff0f0", color: "#dc2626", border: "1px solid #fecaca" }}
                  >
                    {card.stat}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
```

- [ ] **Step 2: Verificar visualmente**

Conferir no browser (`/whatsapp`):
- 3 cards em grid, fundo branco
- Números grandes "01 02 03" em azul desbotado
- Stats em vermelho claro

- [ ] **Step 3: Commit**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: add S2 pain points section (3 momentos)"
```

---

### Task 4: S3 — Sem o Chat vs Com o Chat (dark)

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar S3 após o fechamento de S2**

```tsx
        {/* ── S3: COMPARATIVO ───────────────────────────── */}
        <section className="py-20 md:py-28" style={{ background: "#0a0a0a" }}>
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-center tracking-tight mb-12 text-white">
              Esse sistema não é pra{" "}
              <span style={{ color: G.primary }}>qualquer corretor</span>
            </h2>

            {(() => {
              const rows = [
                { bad: "Perde leads fora do horário comercial", good: "Atende leads 24h/7 dias, no seu número atual" },
                { bad: "Gasta horas qualificando quem não vai comprar", good: "Recebe só leads qualificados prontos para visita" },
                { bad: "Lead esfria antes do primeiro contato humano", good: "Bot mantém contato aquecido até você assumir" },
                { bad: "Depende de memória para fazer follow-up", good: "Histórico completo de todas as conversas" },
              ];
              return (
                <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  {/* Header */}
                  <div className="grid grid-cols-2">
                    <div className="px-5 py-5 text-center border-b border-r" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                      <span className="text-base font-bold" style={{ color: "rgba(255,255,255,0.4)" }}>Sem Kelmor Chat</span>
                    </div>
                    <div className="px-5 py-5 text-center border-b flex items-center justify-center gap-2.5" style={{ borderColor: "rgba(255,255,255,0.08)", background: `${G.primary}12` }}>
                      <span className="text-base font-bold text-white">Com Kelmor Chat</span>
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full border" style={{ color: G.primary, borderColor: `${G.primary}40`, background: `${G.primary}15` }}>by kelmor</span>
                    </div>
                  </div>
                  {rows.map((row, i) => (
                    <div key={i} className="grid grid-cols-2" style={{ borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                      <div className="px-5 py-5 flex items-start gap-3 border-r" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                        <span className="w-[22px] h-[22px] rounded-full border-2 border-red-500 grid place-items-center shrink-0 mt-0.5">
                          <span className="text-red-500 font-bold leading-none" style={{ fontSize: 13 }}>×</span>
                        </span>
                        <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{row.bad}</span>
                      </div>
                      <div className="px-5 py-5 flex items-start gap-3" style={{ background: `${G.primary}08` }}>
                        <span className="w-[22px] h-[22px] rounded-full border-2 grid place-items-center shrink-0 mt-0.5" style={{ borderColor: G.primary }}>
                          <span className="font-bold leading-none" style={{ color: G.primary, fontSize: 11 }}>✓</span>
                        </span>
                        <span className="text-sm leading-relaxed text-white">{row.good}</span>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* CTA strip */}
            <div
              className="mt-5 rounded-2xl flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-7"
              style={{ background: `${G.primary}12`, border: `1.5px solid ${G.primary}25` }}
            >
              <div className="flex-1 text-center sm:text-left">
                <p className="text-base font-bold text-white">
                  Pronto para{" "}
                  <span style={{ color: G.primary }}>qualificar seus leads</span>{" "}
                  automaticamente?
                </p>
                <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Configuração simples — comece a usar hoje mesmo.
                </p>
              </div>
              <button
                onClick={() => setModal(true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white whitespace-nowrap transition-all hover:scale-[1.02] shrink-0"
                style={{ background: G.primary, boxShadow: `0 8px 24px ${G.primary}45` }}
              >
                Agendar demonstração gratuita
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
```

- [ ] **Step 2: Verificar visualmente**

Conferir no browser: tabela comparativa dark, ×/✓ corretos, CTA strip ao final.

- [ ] **Step 3: Commit**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: add S3 comparison table (sem vs com Chat)"
```

---

### Task 5: S4 — Na Prática: Do Lead ao Agendamento (light)

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar S4 após S3**

```tsx
        {/* ── S4: NA PRÁTICA ────────────────────────────── */}
        <section
          className="relative py-16 md:py-24 overflow-hidden"
          style={{ background: `radial-gradient(ellipse 90% 60% at 50% 0%, ${G.bgSoft} 0%, #f8faff 40%, #fff 75%)` }}
        >
          <div className="relative mx-auto max-w-lg px-6">
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight" style={{ color: G.ink }}>
                Na prática é assim:
              </h2>
              <p className="mt-3 text-sm md:text-base" style={{ color: G.inkSoft }}>
                A história de um lead imobiliário do início ao fim
              </p>
            </div>

            <div
              className="rounded-3xl bg-white px-10 py-10"
              style={{ border: `1.5px solid ${G.primary}30`, boxShadow: `0 8px 40px ${G.primary}12, 0 2px 8px rgba(0,0,0,0.04)` }}
            >
              {[
                {
                  title: "Lead chega via portal ou anúncio no WhatsApp",
                  desc: <><span style={{ color: "rgba(45,49,66,0.45)" }}>Zap Imóveis, OLX, VivaReal ou clique em anúncio. Chega direto no seu número. Até aqui nada muda.</span></>,
                },
                {
                  title: "O Chat responde em menos de 2 minutos",
                  desc: <>Nenhum lead fica sem resposta. <span style={{ color: G.primary, fontWeight: 600 }}>Mesmo às 23h, no fim de semana, feriado.</span></>,
                },
                {
                  title: "Qualifica automaticamente: orçamento, tipo, região, urgência",
                  desc: <>Perguntas certas, na ordem certa. <span style={{ color: G.primary, fontWeight: 600 }}>Configuradas por você em 4 minutos.</span></>,
                },
                {
                  title: "Se qualificado, agenda a visita direto pelo WhatsApp",
                  desc: <>Lead confirma horário ali mesmo. <span style={{ color: G.primary, fontWeight: 600 }}>Sem precisar da sua intervenção.</span></>,
                },
                {
                  title: "Você recebe o lead pronto para fechar",
                  desc: <>Com histórico completo da conversa. <span style={{ color: G.primary, fontWeight: 600 }}>Seu tempo só com quem vai comprar.</span></>,
                },
              ].map((step, i, arr) => (
                <div key={i} className="flex gap-5">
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
                  <div style={{ paddingBottom: i < arr.length - 1 ? 36 : 0 }}>
                    <p className="text-base font-bold leading-snug" style={{ color: G.ink, marginBottom: 8 }}>{step.title}</p>
                    <p className="text-sm leading-relaxed" style={{ color: G.inkSoft }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-3 gap-0 text-center">
              {[
                { value: "+800", label: "Corretores ativos" },
                { value: "500k+", label: "Conversas por mês" },
                { value: "97%", label: "Satisfação dos clientes" },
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
```

- [ ] **Step 2: Verificar visualmente**

5 steps com linha conectora, stats em 3 colunas embaixo.

- [ ] **Step 3: Commit**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: add S4 step-by-step journey section"
```

---

### Task 6: S5 — A Virada (grey)

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar S5 após S4**

```tsx
        {/* ── S5: A VIRADA ──────────────────────────────── */}
        <section className="py-20 md:py-28" style={{ background: "#e8e8e8" }}>
          <div className="mx-auto max-w-2xl px-6 text-center">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-red-400 text-xs font-bold tracking-widest uppercase text-red-500 mb-8">
              A VIRADA
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1]" style={{ color: G.ink }}>
              O problema não é você.
              <br />
              É que seu{" "}
              <span className="text-red-500">WhatsApp dorme.</span>
            </h2>
            <p className="mt-7 text-base md:text-lg leading-relaxed" style={{ color: G.inkSoft }}>
              Você não precisa de mais scripts ou mais ferramentas de CRM. Você precisa que alguém responda{" "}
              <span className="text-red-500 font-semibold">enquanto você não pode</span> — e passe o lead pra você só quando estiver pronto para comprar.
            </p>
            <p className="mt-5 text-base md:text-lg leading-relaxed" style={{ color: G.inkSoft }}>
              É isso que o Kelmor Chat resolve.{" "}
              <span className="text-red-500 font-semibold">Não é teoria. É processo.</span>
            </p>
            <a
              href="#cta"
              className="inline-flex flex-col items-center gap-1 mt-10 text-xs font-bold tracking-widest uppercase text-red-500 hover:opacity-75 transition-opacity"
            >
              <span className="text-xl">↓</span>
              VEJA COMO FUNCIONA
            </a>
          </div>
        </section>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: add S5 virada section (grey)"
```

---

### Task 7: S6 — Funcionalidades (blue-soft)

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar S6 após S5**

```tsx
        {/* ── S6: FUNCIONALIDADES ───────────────────────── */}
        <section className="py-24 md:py-32" style={{ background: G.bgSoft }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight" style={{ color: G.ink }}>
                Tudo que o Kelmor Chat{" "}
                <span style={{ color: G.primary }}>faz pelo corretor.</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { Icon: MessageSquare, title: "Resposta 24h no WhatsApp", desc: "Nunca mais perca um lead por demora na resposta. O Chat responde mesmo quando você está dormindo." },
                { Icon: Sparkles, title: "Qualificação automática de leads", desc: "Filtra orçamento, tipo de imóvel, região e urgência antes de chegar em você." },
                { Icon: Calendar, title: "Agendamento de visitas", desc: "Marca visitas direto no WhatsApp sem precisar da sua intervenção. Lead confirma o horário ali mesmo." },
                { Icon: History, title: "Histórico completo de conversas", desc: "Todo o contexto do lead disponível antes do seu primeiro contato humano." },
                { Icon: Workflow, title: "Integração com portais imobiliários", desc: "Zap Imóveis, OLX, VivaReal e mais — leads entram direto no Chat pelo seu número." },
                { Icon: UserCheck, title: "Transferência para atendimento humano", desc: "Você assume na hora certa, com o lead já aquecido e qualificado. Sem perder contexto." },
              ].map(({ Icon, title, desc }) => (
                <article
                  key={title}
                  className="p-7 rounded-2xl bg-white border border-black/5 hover:-translate-y-1 transition-all"
                  style={{ boxShadow: "0 4px 14px rgba(10,31,23,0.04)" }}
                >
                  <span className="grid place-items-center w-12 h-12 rounded-xl mb-5" style={{ background: `${G.primary}18` }}>
                    <Icon className="w-5 h-5" style={{ color: G.primaryDark }} strokeWidth={2.2} />
                  </span>
                  <h3 className="font-display font-bold text-lg leading-snug mb-3" style={{ color: G.ink }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: G.inkSoft }}>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
```

- [ ] **Step 2: Verificar visualmente**

6 cards em grid 3×2, ícones Lucide, fundo azul suave.

- [ ] **Step 3: Commit**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: add S6 features grid section"
```

---

### Task 8: S7 — É Pra Você / Não É Pra Você (dark)

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar S7 após S6**

```tsx
        {/* ── S7: É PRA VOCÊ ────────────────────────────── */}
        <section className="py-24 md:py-32" style={{ background: "#0a0a0a" }}>
          <div className="mx-auto max-w-5xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-white">
                É pra você se...
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {/* É pra você */}
              <div className="rounded-3xl p-8" style={{ background: `${G.primary}12`, border: `1px solid ${G.primary}25` }}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-8 rounded-full grid place-items-center" style={{ background: G.primary }}>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </span>
                  <h3 className="font-display font-bold text-lg" style={{ color: G.primary }}>É pra você se:</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Você perde leads fora do horário comercial",
                    "Seu time gasta horas qualificando quem não vai comprar",
                    "Você usa WhatsApp como canal principal de vendas",
                    "Quer escalar sem contratar mais corretores",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full border-2 grid place-items-center shrink-0 mt-0.5" style={{ borderColor: G.primary }}>
                        <span className="font-bold" style={{ color: G.primary, fontSize: 10 }}>✓</span>
                      </span>
                      <span className="text-sm leading-relaxed text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Não é pra você */}
              <div className="rounded-3xl p-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-8 rounded-full border-2 border-red-500 grid place-items-center">
                    <span className="text-red-500 font-bold leading-none" style={{ fontSize: 16 }}>×</span>
                  </span>
                  <h3 className="font-display font-bold text-lg" style={{ color: "rgba(255,255,255,0.6)" }}>Não é pra você se:</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Você não usa WhatsApp para captar leads",
                    "Quer um sistema de CRM completo (veja o Kelmor Gestão)",
                    "Prefere atender cada lead pessoalmente do início ao fim",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full border-2 border-red-500 grid place-items-center shrink-0 mt-0.5">
                        <span className="text-red-500 font-bold leading-none" style={{ fontSize: 10 }}>×</span>
                      </span>
                      <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: "<2min", label: "Tempo médio de resposta" },
                { value: "3×", label: "Mais visitas agendadas" },
                { value: "0", label: "Setup técnico necessário" },
                { value: "seu nº", label: "Sem trocar de número" },
              ].map((s, i) => (
                <div key={s.label} className="text-center p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="font-display font-black text-3xl md:text-4xl mb-2" style={{ color: G.primary }}>{s.value}</div>
                  <div className="text-xs leading-snug" style={{ color: "rgba(255,255,255,0.35)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: add S7 qualification section (e pra voce)"
```

---

### Task 9: S8 CTA Final + S9 Footer

**Files:**
- Modify: `src/pages/WhatsappPage.tsx`

- [ ] **Step 1: Adicionar S8 e S9 após S7, dentro do `<main>`**

```tsx
        {/* ── S8: CTA FINAL ─────────────────────────────── */}
        <section id="cta" className="py-24 md:py-32" style={{ background: "#0a0a0a" }}>
          <div className="mx-auto max-w-5xl px-6">
            <div
              className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center"
              style={{
                background: `linear-gradient(135deg, ${G.primaryDark} 0%, ${G.primary} 100%)`,
                boxShadow: `0 30px 80px ${G.primary}55`,
              }}
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight">
                Pronto para nunca mais
                <br />
                perder um lead dormindo?
              </h2>
              <p className="mt-5 text-lg text-white/85 max-w-xl mx-auto">
                Conecte seu número atual e comece a qualificar leads em minutos.
              </p>
              <button
                onClick={() => setModal(true)}
                className="mt-9 inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold bg-white transition-all hover:scale-[1.02]"
                style={{ color: G.primaryDark, boxShadow: "0 12px 40px rgba(0,0,0,0.15)" }}
              >
                Agendar demonstração gratuita
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
```

- [ ] **Step 2: Adicionar o Footer após o fechamento do `<main>`**

Localizar `</main>` e adicionar o footer antes do `<Modal>`:

```tsx
      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer className="relative py-16" style={{ background: "#05091a" }}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <KelmorLogo variant="light" size={20} />
              <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)", maxWidth: 320 }}>
                Tecnologia para corretores e imobiliárias que querem crescer com método.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Produtos</p>
              <ul className="space-y-2">
                {[["kelmor Gestão", "/gestao"], ["kelmor IA", "/ia"], ["kelmor Chat", "/whatsapp"], ["kelmor Sites", "/sites"], ["Speedchat", "/speedchat"]].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-sm transition-colors" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Empresa</p>
              <ul className="space-y-2">
                {[["FAQ", "#"], ["Contato", "#cta"], ["Privacidade", "#"], ["Termos", "#"]].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-sm transition-colors" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>{label}</a>
                  </li>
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
```

- [ ] **Step 3: Rodar todos os testes — todos devem passar**

```bash
npm test -- WhatsappPage
```

Esperado: 3/3 PASS

- [ ] **Step 4: Verificar a página completa no browser**

```bash
npm run dev
```

Navegar para `/whatsapp` e conferir:
- Scrollar a página inteira — todas as 9 seções presentes
- Alternância dark/light/dark/light/grey/blue-soft/dark/cta/footer
- Modal abre ao clicar em qualquer CTA
- Sticky CTA aparece em mobile (reduzir janela)
- Nenhum erro no console

- [ ] **Step 5: Commit final**

```bash
git add src/pages/WhatsappPage.tsx
git commit -m "feat: complete Kelmor Chat landing page (S8 CTA + footer)"
```

---

## Self-Review

**Spec coverage:**
- S1 Hero dark ✓ (Task 2)
- S2 3 Momentos ✓ (Task 3)
- S3 Comparativo dark ✓ (Task 4)
- S4 Na Prática ✓ (Task 5)
- S5 A Virada ✓ (Task 6)
- S6 Funcionalidades grid 3×2 ✓ (Task 7)
- S7 É pra você / não é pra você ✓ (Task 8)
- S8 CTA Final ✓ (Task 9)
- S9 Footer ✓ (Task 9)
- Modal 3-step + Supabase ✓ (Task 1)
- Sticky CTA mobile ✓ (Task 1)
- AnnouncementBar azul ✓ (Task 2)
- Portais imobiliários no logo strip ✓ (Task 2)
- 4 stats S7 ✓ (Task 8)

**Placeholders:** Nenhum. Todo o código está presente.

**Type consistency:** `G.primary`, `G.primaryDark`, `G.ink`, `G.inkSoft`, `G.bgSoft` — usados de forma consistente em todas as tasks. `setModal` definido em Task 1, referenciado corretamente em Tasks 2–9.
