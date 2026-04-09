import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

const cards = [
    {
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M6 18 C6 18 10 10 18 10 C26 10 30 18 30 18" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
                <path d="M10 22 L14 18 L18 22 L22 16 L26 20" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="4" y="22" width="28" height="10" rx="4" fill="#166534" stroke="#22c55e" strokeWidth="1" />
                <circle cx="10" cy="27" r="1.5" fill="#22c55e" />
                <rect x="14" y="25" width="14" height="2" rx="1" fill="#22c55e" opacity="0.6" />
                <rect x="14" y="29" width="10" height="2" rx="1" fill="#22c55e" opacity="0.3" />
            </svg>
        ),
        title: "Fluxos de Mensagens",
        desc: "Crie sequências automáticas no WhatsApp para cada etapa do funil. Do primeiro contato ao fechamento.",
        bullets: ["Mensagens por etapa", "Sequência automática", "Personalização por lead"],
    },
    {
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="12" r="4" fill="#166534" stroke="#22c55e" strokeWidth="1.5" />
                <circle cx="8" cy="24" r="3" fill="#166534" stroke="#22c55e" strokeWidth="1.2" />
                <circle cx="28" cy="24" r="3" fill="#166534" stroke="#22c55e" strokeWidth="1.2" />
                <circle cx="18" cy="28" r="3" fill="#166534" stroke="#22c55e" strokeWidth="1.2" />
                <line x1="18" y1="16" x2="8" y2="21" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="2 1.5" />
                <line x1="18" y1="16" x2="28" y2="21" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="2 1.5" />
                <line x1="18" y1="16" x2="18" y2="25" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="2 1.5" />
                <path d="M14 6 L22 6" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M18 2 L18 6" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        title: "Disparos em Massa",
        desc: "Envie mensagens para múltiplos leads de uma só vez. Promoções, novidades e follow-ups em escala.",
        bullets: ["Até 10 disparos por dia", "Sem risco de bloqueio", "Segmentação por etapa"],
    },
    {
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="12" fill="#166534" stroke="#22c55e" strokeWidth="1.5" />
                <path d="M18 10 L18 18 L24 22" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="18" cy="18" r="2" fill="#22c55e" />
                <path d="M10 6 Q18 2 26 6" stroke="#22c55e" strokeWidth="1.2" strokeLinecap="round" fill="none" strokeDasharray="2 1.5" />
                <circle cx="10" cy="6" r="1.5" fill="#22c55e" />
                <circle cx="26" cy="6" r="1.5" fill="#22c55e" />
            </svg>
        ),
        title: "Follow-ups Automáticos",
        desc: "O sistema seleciona os leads mais quentes do dia e te lembra de entrar em contato na hora certa.",
        bullets: ["Lembretes inteligentes", "Priorização automática", "Zero lead esquecido"],
    },
    {
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M4 10 L32 10 L26 22 L10 22 Z" fill="#166534" stroke="#22c55e" strokeWidth="1.2" />
                <path d="M10 22 L26 22 L23 30 L13 30 Z" fill="#15803d" stroke="#22c55e" strokeWidth="1" />
                <line x1="7" y1="15" x2="29" y2="15" stroke="#22c55e" strokeWidth="0.8" opacity="0.4" />
                <line x1="8" y1="19" x2="28" y2="19" stroke="#22c55e" strokeWidth="0.8" opacity="0.4" />
                <text x="8" y="8" fontSize="8" fill="#22c55e" fontWeight="bold">$</text>
                <text x="16" y="6" fontSize="10" fill="#22c55e" fontWeight="bold">$</text>
                <text x="24" y="8" fontSize="8" fill="#22c55e" fontWeight="bold">$</text>
            </svg>
        ),
        title: "Pipeline Inteligente",
        desc: "Veja cada lead na etapa certa do funil. Nunca mais perca uma oportunidade por falta de organização.",
        bullets: ["Etapas personalizadas", "Histórico completo", "Próxima ação definida"],
    },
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
        instagram: "",
    });

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleClose = () => {
        setStep(1);
        setSuccess(false);
        setForm({ nome: "", whatsapp: "", email: "", instagram: "" });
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
                <button
                    onClick={handleClose}
                    style={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        background: "#f1f1f1",
                        border: "none",
                        borderRadius: "50%",
                        width: 32,
                        height: 32,
                        fontSize: 18,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#666",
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
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 8,
                                marginBottom: 8,
                            }}
                        >
                            {[1, 2, 3].map((n) => (
                                <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <div
                                        style={{
                                            width: 32,
                                            height: 32,
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: 14,
                                            fontWeight: 600,
                                            background: step >= n ? "#22c55e" : "#eee",
                                            color: step >= n ? "#fff" : "#999",
                                            transition: "all 0.2s",
                                        }}
                                    >
                                        {n}
                                    </div>
                                    {n < 3 && (
                                        <div
                                            style={{
                                                width: 24,
                                                height: 2,
                                                background: step > n ? "#22c55e" : "#eee",
                                                transition: "all 0.2s",
                                            }}
                                        />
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

                        {step === 1 && (
                            <>
                                <label style={labelStyle}>Nome completo</label>
                                <input name="nome" placeholder="Ex: João Silva" value={form.nome} onChange={handleChange} style={inputStyle} />
                                <label style={labelStyle}>WhatsApp</label>
                                <input name="whatsapp" placeholder="(64) 99999-9999" value={form.whatsapp} onChange={handleChange} style={inputStyle} />
                                <button onClick={() => form.nome && form.whatsapp && setStep(2)} style={{ ...btnStyle, opacity: form.nome && form.whatsapp ? 1 : 0.5 }}>
                                    Continuar →
                                </button>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <label style={labelStyle}>Email</label>
                                <input name="email" placeholder="seuemail@gmail.com" value={form.email} onChange={handleChange} style={inputStyle} />
                                <label style={labelStyle}>Instagram (opcional)</label>
                                <input name="instagram" placeholder="@seuinstagram" value={form.instagram} onChange={handleChange} style={inputStyle} />
                                <button onClick={() => form.email && setStep(3)} style={{ ...btnStyle, opacity: form.email ? 1 : 0.5 }}>
                                    Continuar →
                                </button>
                                <button onClick={() => setStep(1)} style={backBtnStyle}>← Voltar</button>
                            </>
                        )}

                        {step === 3 && (
                            <>
                                <div style={{ background: "#f9f9f9", borderRadius: 12, padding: "1rem", marginBottom: 16, fontSize: 14 }}>
                                    {[
                                        { label: "Nome", value: form.nome },
                                        { label: "WhatsApp", value: form.whatsapp },
                                        { label: "Email", value: form.email },
                                        { label: "Instagram", value: form.instagram || "—" },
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
    width: "100%",
    padding: "12px 16px",
    marginBottom: 16,
    border: "1.5px solid #e5e5e5",
    borderRadius: 10,
    fontSize: 15,
    boxSizing: "border-box",
    outline: "none",
    color: "#111",
};

const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 13,
    fontWeight: 500,
    color: "#444",
    marginBottom: 6,
};

const btnStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    marginBottom: 8,
};

const backBtnStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px",
    background: "transparent",
    color: "#888",
    border: "none",
    borderRadius: 10,
    fontSize: 14,
    cursor: "pointer",
};

// ─── Phone Mock ───────────────────────────────────────────────────────────────

const PhoneMock = () => (
    <div className="relative flex justify-center items-center">
        <style>{`
      @keyframes phoneFloat {
        0%, 100% { transform: translateY(0px); }
        50%       { transform: translateY(-18px); }
      }
      .phone-float {
        animation: phoneFloat 3s ease-in-out infinite;
      }
    `}</style>

        <div className="phone-float relative">
            <div className="relative w-[160px] sm:w-[180px] mx-auto">
                <svg viewBox="0 0 180 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-2xl">
                    <ellipse cx="90" cy="336" rx="50" ry="6" fill="#22c55e" opacity="0.15" />
                    <rect x="4" y="4" width="172" height="332" rx="24" fill="#0a0a0a" stroke="#22c55e" strokeWidth="1.5" />
                    <rect x="10" y="10" width="160" height="320" rx="20" fill="#111" />
                    <rect x="62" y="14" width="56" height="10" rx="5" fill="#0a0a0a" />
                    <rect x="175" y="80" width="5" height="30" rx="2.5" fill="#1a1a1a" />
                    <rect x="0" y="70" width="5" height="24" rx="2.5" fill="#1a1a1a" />
                    <rect x="0" y="100" width="5" height="24" rx="2.5" fill="#1a1a1a" />
                    <rect x="10" y="28" width="160" height="32" rx="4" fill="#166534" />
                    <circle cx="32" cy="44" r="10" fill="#15803d" stroke="#22c55e" strokeWidth="0.8" />
                    <text x="28" y="48" fontSize="10">🏠</text>
                    <text x="48" y="42" fontSize="8" fill="#fff" fontWeight="bold">Kelmor CRM</text>
                    <text x="48" y="52" fontSize="6" fill="#86efac">● online</text>
                    <rect x="16" y="68" width="100" height="28" rx="8" fill="#1e1e1e" stroke="#333" strokeWidth="0.5" />
                    <text x="24" y="80" fontSize="6.5" fill="#ccc">Olá! Vi o imóvel na Rua</text>
                    <text x="24" y="90" fontSize="6.5" fill="#ccc">das Flores. Ainda disponível?</text>
                    <rect x="54" y="104" width="106" height="22" rx="8" fill="#166534" />
                    <text x="62" y="119" fontSize="6.5" fill="#fff">Sim! Posso te mostrar 😊</text>
                    <rect x="16" y="134" width="90" height="22" rx="8" fill="#1e1e1e" stroke="#333" strokeWidth="0.5" />
                    <text x="24" y="149" fontSize="6.5" fill="#ccc">Que horas podemos ver?</text>
                    <rect x="34" y="164" width="126" height="34" rx="8" fill="#166534" />
                    <text x="42" y="176" fontSize="6.5" fill="#fff">Que tal sábado às 10h?</text>
                    <text x="42" y="186" fontSize="6.5" fill="#fff">Vou reservar para você! ✓</text>
                    <rect x="42" y="190" width="50" height="4" rx="2" fill="#22c55e" opacity="0.4" />
                    <rect x="42" y="196" width="72" height="12" rx="4" fill="#0f2d1a" stroke="#22c55e" strokeWidth="0.6" />
                    <text x="48" y="205" fontSize="5.5" fill="#22c55e">⚡ Resposta automática</text>
                    <rect x="16" y="216" width="80" height="22" rx="8" fill="#1e1e1e" stroke="#333" strokeWidth="0.5" />
                    <text x="24" y="231" fontSize="6.5" fill="#ccc">Perfeito! Combinado 🙌</text>
                    <rect x="14" y="298" width="152" height="24" rx="12" fill="#1a1a1a" stroke="#333" strokeWidth="0.5" />
                    <text x="26" y="313" fontSize="6.5" fill="#555">Mensagem...</text>
                    <circle cx="154" cy="310" r="9" fill="#22c55e" />
                    <path d="M150 310 L156 310 M153 307 L156 310 L153 313" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
        </div>
    </div>
);

// ─── Phone Feature Section ────────────────────────────────────────────────────

const PhoneFeatureSection = () => {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <>
            <section className="py-16 sm:py-24 px-4 overflow-hidden">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-10 sm:mb-14">
                        <span className="section-badge mb-6">AUTOMAÇÃO</span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 leading-tight">
                            Converta mais vendas com nosso{" "}
                            <span className="text-primary">sistema inteligente</span>
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
                            Automatize seu processo comercial e feche mais negócios com menos esforço.
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">

                        <div className="w-full lg:w-auto lg:shrink-0 flex justify-center order-1 lg:order-2">
                            <PhoneMock />
                        </div>

                        <div className="flex-1 w-full order-2 lg:order-1">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {cards.map((card) => (
                                    <div
                                        key={card.title}
                                        className="rounded-2xl p-5 sm:p-6 bg-card border border-border/50 hover:border-primary/40 hover:scale-[1.02] transition-all duration-200 text-left"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                                            {card.icon}
                                        </div>
                                        <h3 className="font-bold text-sm sm:text-base text-primary mb-2">{card.title}</h3>
                                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">{card.desc}</p>
                                        <ul className="space-y-1.5">
                                            {card.bullets.map((b) => (
                                                <li key={b} className="flex gap-2 items-center text-xs text-muted-foreground">
                                                    <span className="text-primary font-bold shrink-0">✓</span> {b}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            {/* ── Botão de agendamento ── */}
                            <div className="flex justify-center mt-8">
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
                                        boxShadow: "0 0 32px rgba(34,197,94,0.35)",
                                        letterSpacing: "0.02em",
                                    }}
                                >
                                    📅 Agendar demonstração gratuita
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </>
    );
};

export default PhoneFeatureSection;