import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";

interface Lead {
    id: string;
    nome: string;
    cargo: string;
    status: string;
    created_at: string;
}

// ─── Utilitários ──────────────────────────────────────────────────────────────

const pct = (parte: number, total: number) =>
    total === 0 ? 0 : Math.round((parte / total) * 100);

const filterByDays = (leads: Lead[], dias: number) => {
    const limite = new Date();
    limite.setDate(limite.getDate() - dias);
    return leads.filter((l) => new Date(l.created_at) >= limite);
};

const diasOpcoes = [3, 5, 7, 15, 30];

const cargoEmoji: Record<string, string> = {
    "Corretor": "🏠",
    "Corretor Autônomo": "🧑‍💼",
    "Gerente de Vendas": "📊",
    "Dono de Imobiliária": "🏢",
};

// ─── Mini gráfico de barras ───────────────────────────────────────────────────

const BarChart = ({ leads, dias }: { leads: Lead[]; dias: number }) => {
    const buckets: { label: string; count: number }[] = [];
    const hoje = new Date();

    if (dias <= 7) {
        // por dia
        for (let i = dias - 1; i >= 0; i--) {
            const d = new Date(hoje);
            d.setDate(d.getDate() - i);
            const label = d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
            const count = leads.filter((l) => {
                const ld = new Date(l.created_at);
                return ld.toDateString() === d.toDateString();
            }).length;
            buckets.push({ label, count });
        }
    } else {
        // por semana
        const semanas = Math.ceil(dias / 7);
        for (let i = semanas - 1; i >= 0; i--) {
            const fim = new Date(hoje);
            fim.setDate(fim.getDate() - i * 7);
            const ini = new Date(fim);
            ini.setDate(ini.getDate() - 6);
            const label = `${ini.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}`;
            const count = leads.filter((l) => {
                const ld = new Date(l.created_at);
                return ld >= ini && ld <= fim;
            }).length;
            buckets.push({ label, count });
        }
    }

    const maxVal = Math.max(...buckets.map((b) => b.count), 1);

    return (
        <div style={{ width: "100%", paddingTop: 8 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100 }}>
                {buckets.map((b, i) => (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>
                        <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
                            <div
                                style={{
                                    width: "100%",
                                    height: `${Math.max((b.count / maxVal) * 100, b.count > 0 ? 8 : 2)}%`,
                                    background: b.count > 0
                                        ? "linear-gradient(180deg, #22c55e, #16a34a)"
                                        : "#1f1f1f",
                                    borderRadius: "4px 4px 0 0",
                                    transition: "height 0.4s ease",
                                    position: "relative",
                                }}
                            >
                                {b.count > 0 && (
                                    <span style={{
                                        position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)",
                                        fontSize: 10, color: "#22c55e", fontWeight: 700,
                                    }}>{b.count}</span>
                                )}
                            </div>
                        </div>
                        <span style={{ fontSize: 9, color: "#555", whiteSpace: "nowrap" }}>{b.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ─── Barra de progresso ───────────────────────────────────────────────────────

const ProgressBar = ({ valor, cor, bg }: { valor: number; cor: string; bg: string }) => (
    <div style={{ width: "100%", height: 6, background: "#1f1f1f", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${valor}%`, background: cor, borderRadius: 99, transition: "width 0.6s ease" }} />
    </div>
);

// ─── Card de métrica ──────────────────────────────────────────────────────────

const MetricCard = ({
    label, value, sub, cor = "#22c55e", icon,
}: {
    label: string; value: string | number; sub?: string; cor?: string; icon: string;
}) => (
    <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 14, padding: "18px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <p style={{ fontSize: 12, color: "#555", fontWeight: 500 }}>{label}</p>
            <span style={{ fontSize: 20 }}>{icon}</span>
        </div>
        <p style={{ fontSize: 32, fontWeight: 800, color: cor, marginBottom: 4, lineHeight: 1 }}>{value}</p>
        {sub && <p style={{ fontSize: 11, color: "#444" }}>{sub}</p>}
    </div>
);

// ─── Login ────────────────────────────────────────────────────────────────────

const LoginScreen = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async () => {
        setLoading(true);
        setError("");
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setError("Email ou senha incorretos.");
        setLoading(false);
    };

    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: "1rem" }}>
            <div style={{ background: "#111", border: "1px solid #222", borderRadius: 20, padding: "2.5rem 2rem", width: "100%", maxWidth: 380 }}>
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <p style={{ fontSize: 24, fontWeight: 800, color: "#fff", marginBottom: 4 }}>KEL<span style={{ color: "#22c55e" }}>MOR</span></p>
                    <p style={{ fontSize: 13, color: "#555" }}>Painel de métricas</p>
                </div>
                <label style={labelStyle}>Email</label>
                <input type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
                <label style={labelStyle}>Senha</label>
                <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
                {error && <p style={{ color: "#f87171", fontSize: 13, marginBottom: 12, textAlign: "center" }}>{error}</p>}
                <button onClick={handleLogin} disabled={loading} style={{ width: "100%", padding: "13px", background: loading ? "#15803d88" : "linear-gradient(135deg, #22c55e, #16a34a)", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", marginTop: 4 }}>
                    {loading ? "Entrando..." : "Entrar"}
                </button>
            </div>
        </div>
    );
};

// ─── Dashboard de métricas ────────────────────────────────────────────────────

const MetricsDashboard = ({ session }: { session: Session }) => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);
    const [dias, setDias] = useState(30);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handler = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handler);
        return () => window.removeEventListener("resize", handler);
    }, []);

    useEffect(() => {
        supabase.from("leads").select("id, nome, cargo, status, created_at")
            .order("created_at", { ascending: true })
            .then(({ data }) => { setLeads(data ?? []); setLoading(false); });
    }, []);

    const periodo = filterByDays(leads, dias);
    const total = periodo.length;
    const totalGeral = leads.length;

    const ruins = periodo.filter((l) => l.status === "Ruim").length;
    const bons = periodo.filter((l) => l.status === "Qualificado").length;
    const novos = periodo.filter((l) => !l.status || l.status === "Novo").length;
    const contato = periodo.filter((l) => l.status === "Em contato").length;
    const arq = periodo.filter((l) => l.status === "Arquivado").length;

    const pctRuins = pct(ruins, total);
    const pctBons = pct(bons, total);
    const pctConv = pct(bons + contato, total);

    // Taxa de crescimento: compara 1ª metade vs 2ª metade do período
    const meioIdx = Math.floor(total / 2);
    const primMetade = periodo.slice(0, meioIdx).length;
    const segMetade = periodo.slice(meioIdx).length;
    const crescimento = primMetade === 0 ? 100 : Math.round(((segMetade - primMetade) / primMetade) * 100);

    // Cargo mais frequente
    const cargoCounts: Record<string, number> = {};
    periodo.forEach((l) => { if (l.cargo) cargoCounts[l.cargo] = (cargoCounts[l.cargo] ?? 0) + 1; });
    const topCargo = Object.entries(cargoCounts).sort((a, b) => b[1] - a[1])[0];

    // Dia mais ativo
    const diaCounts: Record<string, number> = {};
    periodo.forEach((l) => {
        const d = new Date(l.created_at).toLocaleDateString("pt-BR", { weekday: "long" });
        diaCounts[d] = (diaCounts[d] ?? 0) + 1;
    });
    const topDia = Object.entries(diaCounts).sort((a, b) => b[1] - a[1])[0];

    const grid2 = { display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: 12 } as React.CSSProperties;
    const grid3 = { display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 12 } as React.CSSProperties;

    return (
        <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>

            {/* Header */}
            <div style={{ background: "#111", borderBottom: "1px solid #1f1f1f", padding: "0 16px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
                <p style={{ fontWeight: 800, fontSize: 18 }}>KEL<span style={{ color: "#22c55e" }}>MOR</span> <span style={{ fontSize: 11, fontWeight: 400, color: "#555" }}>Métricas</span></p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {!isMobile && <span style={{ fontSize: 12, color: "#555" }}>{session.user.email}</span>}
                    <button onClick={() => supabase.auth.signOut()} style={{ background: "transparent", border: "1px solid #333", borderRadius: 8, color: "#888", fontSize: 12, padding: "6px 12px", cursor: "pointer" }}>Sair</button>
                </div>
            </div>

            <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "16px 12px" : "28px 24px" }}>

                {/* Filtro de período */}
                <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: "#555", marginRight: 4 }}>Período:</span>
                    {diasOpcoes.map((d) => (
                        <button key={d} onClick={() => setDias(d)} style={{
                            padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
                            border: dias === d ? "1.5px solid #22c55e" : "1.5px solid #2a2a2a",
                            background: dias === d ? "#0f2d1a" : "#111",
                            color: dias === d ? "#22c55e" : "#555",
                            transition: "all 0.15s",
                        }}>
                            {d} dias
                        </button>
                    ))}
                    <span style={{ marginLeft: "auto", fontSize: 12, color: "#444" }}>
                        {total} lead{total !== 1 ? "s" : ""} no período · {totalGeral} no total
                    </span>
                </div>

                {loading ? (
                    <p style={{ textAlign: "center", color: "#444", padding: "4rem" }}>Carregando métricas...</p>
                ) : (
                    <>
                        {/* ── Linha 1: KPIs principais ── */}
                        <div style={{ ...grid2, marginBottom: 12 }}>
                            <MetricCard label="Leads no período" value={total} icon="📋" sub={`${totalGeral} no total`} />
                            <MetricCard label="Leads bons" value={`${pctBons}%`} cor="#22c55e" icon="🟢" sub={`${bons} qualificados`} />
                            <MetricCard label="Leads ruins" value={`${pctRuins}%`} cor={pctRuins > 50 ? "#ef4444" : "#f59e0b"} icon="🔴" sub={`${ruins} marcados como ruins`} />
                            <MetricCard label="Taxa de conversão" value={`${pctConv}%`} cor={pctConv >= 30 ? "#22c55e" : "#f59e0b"} icon="🎯" sub="qualificados + em contato" />
                        </div>

                        {/* ── Linha 2: métricas secundárias ── */}
                        <div style={{ ...grid3, marginBottom: 12 }}>
                            <MetricCard label="Crescimento no período" value={crescimento >= 0 ? `+${crescimento}%` : `${crescimento}%`} cor={crescimento >= 0 ? "#22c55e" : "#ef4444"} icon={crescimento >= 0 ? "📈" : "📉"} sub="comparando 1ª vs 2ª metade" />
                            <MetricCard label="Perfil mais frequente" value={topCargo ? `${cargoEmoji[topCargo[0]] ?? ""} ${topCargo[0]}` : "—"} cor="#f59e0b" icon="👑" sub={topCargo ? `${topCargo[1]} lead${topCargo[1] > 1 ? "s" : ""}` : ""} />
                            <MetricCard label="Dia mais ativo" value={topDia ? topDia[0] : "—"} cor="#3b82f6" icon="📅" sub={topDia ? `${topDia[1]} lead${topDia[1] > 1 ? "s" : ""}` : ""} />
                        </div>

                        {/* ── Gráfico de criação de leads ── */}
                        <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 14, padding: "20px", marginBottom: 12 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                                <p style={{ fontWeight: 600, fontSize: 14 }}>📊 Criação de leads</p>
                                <span style={{ fontSize: 12, color: "#555" }}>últimos {dias} dias</span>
                            </div>
                            <BarChart leads={periodo} dias={dias} />
                        </div>

                        {/* ── Distribuição de status ── */}
                        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>

                            <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 14, padding: "20px" }}>
                                <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>🏷 Distribuição por status</p>
                                {[
                                    { label: "Novo", count: novos, cor: "#3b82f6" },
                                    { label: "Qualificado", count: bons, cor: "#22c55e" },
                                    { label: "Em contato", count: contato, cor: "#f59e0b" },
                                    { label: "Ruim", count: ruins, cor: "#ef4444" },
                                    { label: "Arquivado", count: arq, cor: "#6b7280" },
                                ].map(({ label, count, cor }) => (
                                    <div key={label} style={{ marginBottom: 12 }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                                            <span style={{ fontSize: 12, color: "#888" }}>{label}</span>
                                            <span style={{ fontSize: 12, fontWeight: 600, color: cor }}>{count} ({pct(count, total)}%)</span>
                                        </div>
                                        <ProgressBar valor={pct(count, total)} cor={cor} bg="#1f1f1f" />
                                    </div>
                                ))}
                            </div>

                            <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 14, padding: "20px" }}>
                                <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>👤 Distribuição por cargo</p>
                                {Object.entries({
                                    "Corretor": "🏠",
                                    "Corretor Autônomo": "🧑‍💼",
                                    "Gerente de Vendas": "📊",
                                    "Dono de Imobiliária": "🏢",
                                }).map(([cargo, emoji]) => {
                                    const count = periodo.filter((l) => l.cargo === cargo).length;
                                    return (
                                        <div key={cargo} style={{ marginBottom: 12 }}>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                                                <span style={{ fontSize: 12, color: "#888" }}>{emoji} {cargo}</span>
                                                <span style={{ fontSize: 12, fontWeight: 600, color: "#22c55e" }}>{count} ({pct(count, total)}%)</span>
                                            </div>
                                            <ProgressBar valor={pct(count, total)} cor="#22c55e" bg="#1f1f1f" />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* ── Alertas inteligentes ── */}
                        <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 14, padding: "20px" }}>
                            <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>⚡ Alertas</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                {pctRuins > 50 && (
                                    <div style={{ background: "#2d0f0f", border: "1px solid #ef444444", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                                        <span style={{ fontSize: 20 }}>🚨</span>
                                        <p style={{ fontSize: 13, color: "#fca5a5" }}>Mais de {pctRuins}% dos leads no período são ruins. Revise a qualidade do tráfego ou o formulário.</p>
                                    </div>
                                )}
                                {crescimento < 0 && (
                                    <div style={{ background: "#2d1f0a", border: "1px solid #f59e0b44", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                                        <span style={{ fontSize: 20 }}>📉</span>
                                        <p style={{ fontSize: 13, color: "#fcd34d" }}>Captação de leads caiu {Math.abs(crescimento)}% na segunda metade do período. Atenção ao tráfego!</p>
                                    </div>
                                )}
                                {pctBons >= 50 && (
                                    <div style={{ background: "#0f2d1a", border: "1px solid #22c55e44", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                                        <span style={{ fontSize: 20 }}>🎉</span>
                                        <p style={{ fontSize: 13, color: "#86efac" }}>Excelente! {pctBons}% dos leads são qualificados. Continue com essa estratégia!</p>
                                    </div>
                                )}
                                {total === 0 && (
                                    <div style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                                        <span style={{ fontSize: 20 }}>😶</span>
                                        <p style={{ fontSize: 13, color: "#555" }}>Nenhum lead no período selecionado. Tente ampliar o filtro de dias.</p>
                                    </div>
                                )}
                                {total > 0 && pctRuins <= 50 && crescimento >= 0 && pctBons < 50 && (
                                    <div style={{ background: "#1e3a5f22", border: "1px solid #3b82f644", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                                        <span style={{ fontSize: 20 }}>💡</span>
                                        <p style={{ fontSize: 13, color: "#93c5fd" }}>Tudo estável! Foque em qualificar mais os leads para aumentar a taxa de conversão acima de 50%.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

// ─── Página principal ─────────────────────────────────────────────────────────

const Metrics = () => {
    const [session, setSession] = useState<Session | null>(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false); });
        const { data: listener } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
        return () => listener.subscription.unsubscribe();
    }, []);

    if (checking) return (
        <div style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ color: "#333" }}>Carregando...</p>
        </div>
    );

    return session ? <MetricsDashboard session={session} /> : <LoginScreen />;
};

export default Metrics;

// ─── Estilos ──────────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
    width: "100%", padding: "11px 14px", marginBottom: 16,
    background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 10,
    fontSize: 14, color: "#fff", boxSizing: "border-box", outline: "none",
};

const labelStyle: React.CSSProperties = {
    display: "block", fontSize: 12, fontWeight: 500, color: "#555", marginBottom: 6,
};