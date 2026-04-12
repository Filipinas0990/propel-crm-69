import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { AdminLayout } from "./Adminlayout";
import type { Session } from "@supabase/supabase-js";
import {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    ResponsiveContainer,
} from "recharts";

interface Lead {
    id: string;
    cargo: string;
    status: string;
    created_at: string;
}

// ─── Utils ────────────────────────────────────────────────────────────────────

const pct = (parte: number, total: number) =>
    total === 0 ? 0 : Math.round((parte / total) * 100);

const filterByDays = (leads: Lead[], dias: number) => {
    const limite = new Date();
    limite.setDate(limite.getDate() - dias);
    return leads.filter((l) => new Date(l.created_at) >= limite);
};

const diasOpcoes = [7, 15, 30];

const STATUS_CORES: Record<string, string> = {
    Novo: "#3b82f6",
    Qualificado: "#22c55e",
    "Em contato": "#f59e0b",
    Ruim: "#ef4444",
    Arquivado: "#6b7280",
};

const CARGO_CORES = ["#22c55e", "#3b82f6", "#f59e0b", "#a855f7"];

const cargoEmoji: Record<string, string> = {
    "Corretor": "🏠",
    "Corretor Autônomo": "🧑‍💼",
    "Gerente de Vendas": "📊",
    "Dono de Imobiliária": "🏢",
};

// ─── Tooltip customizado ──────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 10, padding: "10px 14px", fontSize: 12 }}>
            {label && <p style={{ color: "#888", marginBottom: 6 }}>{label}</p>}
            {payload.map((p: any, i: number) => (
                <p key={i} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}</p>
            ))}
        </div>
    );
};

// ─── Card de métrica ──────────────────────────────────────────────────────────

const KpiCard = ({ label, value, sub, cor = "#22c55e", icon }: {
    label: string; value: string | number; sub?: string; cor?: string; icon: string;
}) => (
    <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <p style={{ fontSize: 12, color: "#6b7280", fontWeight: 500 }}>{label}</p>
            <span style={{ fontSize: 20 }}>{icon}</span>
        </div>
        <p style={{ fontSize: 34, fontWeight: 800, color: cor, lineHeight: 1, marginBottom: 4 }}>{value}</p>
        {sub && <p style={{ fontSize: 11, color: "#4b5563" }}>{sub}</p>}
    </div>
);

// ─── Card de gráfico ──────────────────────────────────────────────────────────

const ChartCard = ({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) => (
    <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "24px" }}>
        <p style={{ fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: sub ? 4 : 20 }}>{title}</p>
        {sub && <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 20 }}>{sub}</p>}
        {children}
    </div>
);

// ─── Conteúdo ─────────────────────────────────────────────────────────────────

const MetricsContent = () => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);
    const [dias, setDias] = useState(30);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const h = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", h);
        return () => window.removeEventListener("resize", h);
    }, []);

    useEffect(() => {
        supabase.from("leads")
            .select("id, cargo, status, created_at")
            .order("created_at", { ascending: true })
            .then(({ data }) => { setLeads(data ?? []); setLoading(false); });
    }, []);

    const periodo = filterByDays(leads, dias);
    const total = periodo.length;
    const ruins = periodo.filter((l) => l.status === "Ruim").length;
    const bons = periodo.filter((l) => l.status === "Qualificado").length;
    const contato = periodo.filter((l) => l.status === "Em contato").length;
    const novos = periodo.filter((l) => !l.status || l.status === "Novo").length;
    const arq = periodo.filter((l) => l.status === "Arquivado").length;

    const pctRuins = pct(ruins, total);
    const pctBons = pct(bons, total);
    const pctConv = pct(bons + contato, total);

    // Crescimento
    const meioIdx = Math.floor(total / 2);
    const crescimento = meioIdx === 0 ? 0
        : Math.round(((periodo.slice(meioIdx).length - meioIdx) / meioIdx) * 100);

    // ── Dados: linha de evolução ──
    const evolucaoMap: Record<string, { total: number; bons: number; ruins: number }> = {};
    const hoje = new Date();
    for (let i = dias - 1; i >= 0; i--) {
        const d = new Date(hoje);
        d.setDate(d.getDate() - i);
        const key = dias <= 7
            ? d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })
            : d.getDate().toString();
        evolucaoMap[key] = { total: 0, bons: 0, ruins: 0 };
    }
    periodo.forEach((l) => {
        const d = new Date(l.created_at);
        const key = dias <= 7
            ? d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })
            : d.getDate().toString();
        if (evolucaoMap[key] !== undefined) {
            evolucaoMap[key].total++;
            if (l.status === "Qualificado") evolucaoMap[key].bons++;
            if (l.status === "Ruim") evolucaoMap[key].ruins++;
        }
    });
    const evolucaoData = Object.entries(evolucaoMap).map(([dia, v]) => ({ dia, ...v }));

    // ── Dados: donut de status ──
    const statusData = [
        { name: "Novo", value: novos, cor: "#3b82f6" },
        { name: "Qualificado", value: bons, cor: "#22c55e" },
        { name: "Em contato", value: contato, cor: "#f59e0b" },
        { name: "Ruim", value: ruins, cor: "#ef4444" },
        { name: "Arquivado", value: arq, cor: "#6b7280" },
    ].filter((s) => s.value > 0);

    // ── Dados: barras de cargo ──
    const cargos = ["Corretor", "Corretor Autônomo", "Gerente de Vendas", "Dono de Imobiliária"];
    const cargoData = cargos.map((cargo, i) => ({
        cargo: isMobile ? cargoEmoji[cargo] : cargo.split(" ").slice(0, 2).join(" "),
        total: periodo.filter((l) => l.cargo === cargo).length,
        cor: CARGO_CORES[i],
    }));

    // ── Dados: linha dupla bons vs ruins ──
    // Agrupado por semana se > 7 dias
    const comparativoData = evolucaoData.map((d) => ({
        dia: d.dia, Qualificados: d.bons, Ruins: d.ruins,
    }));

    if (loading) return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
            <p style={{ color: "#4b5563", fontSize: 14 }}>Carregando métricas...</p>
        </div>
    );

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "16px 12px" : "28px 28px" }}>

            {/* Filtro período */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, color: "#6b7280", marginRight: 4 }}>Período:</span>
                {diasOpcoes.map((d) => (
                    <button key={d} onClick={() => setDias(d)} style={{
                        padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
                        border: dias === d ? "1.5px solid #22c55e" : "1.5px solid rgba(255,255,255,0.08)",
                        background: dias === d ? "rgba(34,197,94,0.12)" : "transparent",
                        color: dias === d ? "#22c55e" : "#6b7280", transition: "all 0.15s",
                    }}>
                        {d} dias
                    </button>
                ))}
                <span style={{ marginLeft: "auto", fontSize: 12, color: "#4b5563" }}>
                    {total} lead{total !== 1 ? "s" : ""} no período · {leads.length} total
                </span>
            </div>

            {/* ── KPIs ── */}
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
                <KpiCard label="Total no período" value={total} icon="📋" sub={`${leads.length} leads no total`} />
                <KpiCard label="Leads qualificados" value={`${pctBons}%`} cor="#22c55e" icon="🟢" sub={`${bons} leads`} />
                <KpiCard label="Leads ruins" value={`${pctRuins}%`} cor={pctRuins > 50 ? "#ef4444" : "#f59e0b"} icon="🔴" sub={`${ruins} leads`} />
                <KpiCard label="Taxa de conversão" value={`${pctConv}%`} cor={pctConv >= 30 ? "#22c55e" : "#f59e0b"} icon="🎯" sub="qualif. + em contato" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
                <KpiCard
                    label="Crescimento"
                    value={crescimento >= 0 ? `+${crescimento}%` : `${crescimento}%`}
                    cor={crescimento >= 0 ? "#22c55e" : "#ef4444"}
                    icon={crescimento >= 0 ? "📈" : "📉"}
                    sub="1ª vs 2ª metade do período"
                />
                <KpiCard
                    label="Perfil mais frequente"
                    value={(() => { const top = Object.entries(Object.fromEntries(cargos.map((c) => [c, periodo.filter((l) => l.cargo === c).length]))).sort((a, b) => b[1] - a[1])[0]; return top && top[1] > 0 ? `${cargoEmoji[top[0]]} ${top[0].split(" ")[0]}` : "—"; })()}
                    cor="#f59e0b" icon="👑" sub="cargo mais cadastrado"
                />
                <KpiCard
                    label="Arquivados"
                    value={arq}
                    cor="#6b7280" icon="⚫"
                    sub="aguardando exclusão"
                />
            </div>

            {/* ── Gráfico 1: Evolução de leads (linha) ── */}
            <div style={{ marginBottom: 20 }}>
                <ChartCard title="Evolução de leads" sub={`Criação de leads nos últimos ${dias} dias`}>
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={evolucaoData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                            <XAxis dataKey="dia" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} interval={dias > 15 ? 4 : 0} />
                            <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Line type="monotone" dataKey="total" stroke="#22c55e" strokeWidth={2.5} dot={false} name="Total" activeDot={{ r: 5, fill: "#22c55e" }} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* ── Gráficos 2 e 3 lado a lado ── */}
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 20, marginBottom: 20 }}>

                {/* Donut de status */}
                <ChartCard title="Distribuição por status" sub="Proporção de cada status no período">
                    {statusData.length === 0 ? (
                        <div style={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <p style={{ color: "#4b5563", fontSize: 13 }}>Nenhum dado no período</p>
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%" cy="50%"
                                    innerRadius={60} outerRadius={90}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={index} fill={entry.cor} stroke="transparent" />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend
                                    formatter={(value) => <span style={{ color: "#9ca3af", fontSize: 11 }}>{value}</span>}
                                    iconSize={10}
                                    iconType="circle"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </ChartCard>

                {/* Barras por cargo */}
                <ChartCard title="Leads por cargo" sub="Quantidade de leads por perfil">
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={cargoData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                            <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                            <YAxis type="category" dataKey="cargo" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} width={isMobile ? 30 : 120} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="total" radius={[0, 6, 6, 0]} name="Leads">
                                {cargoData.map((entry, index) => (
                                    <Cell key={index} fill={entry.cor} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* ── Gráfico 4: Linha dupla bons vs ruins ── */}
            <div style={{ marginBottom: 20 }}>
                <ChartCard title="Qualificados vs Ruins" sub="Comparativo ao longo do período">
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={comparativoData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                            <XAxis dataKey="dia" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} interval={dias > 15 ? 4 : 0} />
                            <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend formatter={(value) => <span style={{ color: "#9ca3af", fontSize: 11 }}>{value}</span>} iconSize={10} />
                            <Line type="monotone" dataKey="Qualificados" stroke="#22c55e" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                            <Line type="monotone" dataKey="Ruins" stroke="#ef4444" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* ── Alertas ── */}
            <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "24px" }}>
                <p style={{ fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 14 }}>⚡ Alertas inteligentes</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {pctRuins > 50 && (
                        <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                            <span style={{ fontSize: 18 }}>🚨</span>
                            <p style={{ fontSize: 13, color: "#fca5a5" }}>{pctRuins}% dos leads são ruins. Revise a qualidade do tráfego ou o formulário de captação.</p>
                        </div>
                    )}
                    {crescimento < 0 && (
                        <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                            <span style={{ fontSize: 18 }}>📉</span>
                            <p style={{ fontSize: 13, color: "#fcd34d" }}>Captação caiu {Math.abs(crescimento)}% na segunda metade do período. Verifique seu tráfego.</p>
                        </div>
                    )}
                    {pctBons >= 50 && (
                        <div style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                            <span style={{ fontSize: 18 }}>🎉</span>
                            <p style={{ fontSize: 13, color: "#86efac" }}>Excelente! {pctBons}% dos leads estão qualificados. Continue com essa estratégia!</p>
                        </div>
                    )}
                    {total === 0 && (
                        <div style={{ background: "rgba(107,114,128,0.08)", border: "1px solid rgba(107,114,128,0.15)", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                            <span style={{ fontSize: 18 }}>😶</span>
                            <p style={{ fontSize: 13, color: "#9ca3af" }}>Nenhum lead no período selecionado. Tente ampliar o filtro.</p>
                        </div>
                    )}
                    {total > 0 && pctRuins <= 50 && crescimento >= 0 && pctBons < 50 && (
                        <div style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
                            <span style={{ fontSize: 18 }}>💡</span>
                            <p style={{ fontSize: 13, color: "#93c5fd" }}>Tudo estável! Foque em qualificar mais leads para superar 50% de conversão.</p>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};

// ─── Página Metrics ───────────────────────────────────────────────────────────

const Metrics = () => {
    const [session, setSession] = useState<Session | null>(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false); });
        const { data: listener } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
        return () => listener.subscription.unsubscribe();
    }, []);

    if (checking) return (
        <div style={{ minHeight: "100vh", background: "#0d0d0d", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ color: "#4b5563" }}>Carregando...</p>
        </div>
    );

    if (!session) return (
        <div style={{ minHeight: "100vh", background: "#0d0d0d", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ color: "#6b7280" }}>Acesse via <a href="/admin" style={{ color: "#22c55e" }}>/admin</a> primeiro.</p>
        </div>
    );

    return (
        <AdminLayout session={session}>
            <MetricsContent />
        </AdminLayout>
    );
};

export default Metrics;