import { useEffect, useState, useRef } from "react";
import { supabase } from "../lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";

interface Lead {
    id: string;
    nome: string;
    whatsapp: string;
    email: string;
    cargo: string;
    status: string;
    created_at: string;
}

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("pt-BR", {
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit",
    });

const cargoEmoji: Record<string, string> = {
    "Corretor": "🏠",
    "Corretor Autônomo": "🧑‍💼",
    "Gerente de Vendas": "📊",
    "Dono de Imobiliária": "🏢",
};

const cargos = ["Corretor", "Corretor Autônomo", "Gerente de Vendas", "Dono de Imobiliária"];

const statusOpcoes = [
    { valor: "Novo", cor: "#3b82f6", bg: "#1e3a5f" },
    { valor: "Qualificado", cor: "#22c55e", bg: "#0f2d1a" },
    { valor: "Em contato", cor: "#f59e0b", bg: "#2d1f0a" },
    { valor: "Ruim", cor: "#ef4444", bg: "#2d0f0f" },
    { valor: "Arquivado", cor: "#6b7280", bg: "#1f1f1f" },
];

const getStatus = (valor: string) =>
    statusOpcoes.find((s) => s.valor === valor) ?? statusOpcoes[0];

// ─── Dropdown de status ───────────────────────────────────────────────────────

const StatusDropdown = ({
    lead,
    onUpdate,
}: {
    lead: Lead;
    onUpdate: (id: string, status: string) => void;
}) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const atual = getStatus(lead.status ?? "Novo");

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
            <button
                onClick={() => setOpen(!open)}
                style={{
                    padding: "5px 12px", borderRadius: 6,
                    border: `1px solid ${atual.cor}`,
                    background: atual.bg, color: atual.cor,
                    fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                }}
            >
                {atual.valor} ▾
            </button>
            {open && (
                <div style={{
                    position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 200,
                    background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 10,
                    overflow: "hidden", minWidth: 150, boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
                }}>
                    {statusOpcoes.map((s) => (
                        <button
                            key={s.valor}
                            onClick={() => { onUpdate(lead.id, s.valor); setOpen(false); }}
                            style={{
                                display: "block", width: "100%", textAlign: "left",
                                padding: "10px 14px", fontSize: 12, fontWeight: 600,
                                background: (lead.status ?? "Novo") === s.valor ? s.bg : "transparent",
                                color: s.cor, border: "none", cursor: "pointer",
                                borderLeft: (lead.status ?? "Novo") === s.valor
                                    ? `3px solid ${s.cor}` : "3px solid transparent",
                            }}
                        >
                            {s.valor}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

// ─── Card de lead (mobile) ────────────────────────────────────────────────────

const LeadCard = ({
    lead,
    onUpdate,
    onDelete,
    confirmDelete,
    setConfirmDelete,
}: {
    lead: Lead;
    onUpdate: (id: string, status: string) => void;
    onDelete: (id: string) => void;
    confirmDelete: string | null;
    setConfirmDelete: (id: string | null) => void;
}) => {
    const isArquivado = (lead.status ?? "Novo") === "Arquivado";

    return (
        <div style={{
            background: "#111", border: "1px solid #1f1f1f", borderRadius: 12,
            padding: "16px", marginBottom: 10, opacity: isArquivado ? 0.6 : 1,
        }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <p style={{ fontWeight: 600, fontSize: 15, color: "#fff" }}>{lead.nome}</p>
                <StatusDropdown lead={lead} onUpdate={onUpdate} />
            </div>

            <a href={`https://wa.me/55${lead.whatsapp?.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"
                style={{ display: "block", color: "#22c55e", fontSize: 13, marginBottom: 4, textDecoration: "none" }}>
                📱 {lead.whatsapp}
            </a>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 4 }}>✉️ {lead.email}</p>
            {lead.cargo && (
                <p style={{ color: "#888", fontSize: 13, marginBottom: 4 }}>
                    {cargoEmoji[lead.cargo] ?? "👤"} {lead.cargo}
                </p>
            )}
            <p style={{ color: "#555", fontSize: 11, marginBottom: 12 }}>🕐 {formatDate(lead.created_at)}</p>

            <div style={{ display: "flex", gap: 8 }}>
                {!isArquivado ? (
                    <button
                        onClick={() => onUpdate(lead.id, "Arquivado")}
                        style={{ flex: 1, padding: "8px", background: "transparent", border: "1px solid #374151", borderRadius: 8, color: "#6b7280", fontSize: 12, cursor: "pointer" }}
                    >
                        ⚫ Arquivar
                    </button>
                ) : (
                    <>
                        <button
                            onClick={() => onUpdate(lead.id, "Novo")}
                            style={{ flex: 1, padding: "8px", background: "#1e3a5f", border: "1px solid #3b82f6", borderRadius: 8, color: "#3b82f6", fontSize: 12, cursor: "pointer" }}
                        >
                            ↩ Desarquivar
                        </button>
                        {confirmDelete === lead.id ? (
                            <>
                                <button onClick={() => onDelete(lead.id)} style={{ flex: 1, padding: "8px", background: "#ef4444", border: "none", borderRadius: 8, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                                    Confirmar
                                </button>
                                <button onClick={() => setConfirmDelete(null)} style={{ flex: 1, padding: "8px", background: "transparent", border: "1px solid #333", borderRadius: 8, color: "#666", fontSize: 12, cursor: "pointer" }}>
                                    Cancelar
                                </button>
                            </>
                        ) : (
                            <button onClick={() => setConfirmDelete(lead.id)} style={{ flex: 1, padding: "8px", background: "#2d0f0f", border: "1px solid #ef4444", borderRadius: 8, color: "#ef4444", fontSize: 12, cursor: "pointer" }}>
                                🗑 Excluir
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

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
                    <p style={{ fontSize: 24, fontWeight: 800, color: "#fff", marginBottom: 4 }}>
                        KEL<span style={{ color: "#22c55e" }}>MOR</span>
                    </p>
                    <p style={{ fontSize: 13, color: "#555" }}>Painel administrativo</p>
                </div>
                <label style={labelStyle}>Email</label>
                <input type="email" placeholder="seu@email.com" value={email}
                    onChange={(e) => setEmail(e.target.value)} style={inputDarkStyle}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
                <label style={labelStyle}>Senha</label>
                <input type="password" placeholder="••••••••" value={password}
                    onChange={(e) => setPassword(e.target.value)} style={inputDarkStyle}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
                {error && <p style={{ color: "#f87171", fontSize: 13, marginBottom: 12, textAlign: "center" }}>{error}</p>}
                <button onClick={handleLogin} disabled={loading} style={{
                    width: "100%", padding: "13px",
                    background: loading ? "#15803d88" : "linear-gradient(135deg, #22c55e, #16a34a)",
                    color: "#fff", border: "none", borderRadius: 10, fontSize: 15,
                    fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", marginTop: 4,
                }}>
                    {loading ? "Entrando..." : "Entrar"}
                </button>
            </div>
        </div>
    );
};

// ─── Dashboard ────────────────────────────────────────────────────────────────

const Dashboard = ({ session }: { session: Session }) => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [search, setSearch] = useState("");
    const [cargoFiltro, setCargoFiltro] = useState("");
    const [statusFiltro, setStatusFiltro] = useState("");
    const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handler = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handler);
        return () => window.removeEventListener("resize", handler);
    }, []);

    const fetchLeads = async () => {
        setLoading(true);
        let query = supabase.from("leads").select("*").order("created_at", { ascending: false });
        if (dateFrom) query = query.gte("created_at", `${dateFrom}T00:00:00`);
        if (dateTo) query = query.lte("created_at", `${dateTo}T23:59:59`);
        const { data } = await query;
        setLeads(data ?? []);
        setLoading(false);
    };

    useEffect(() => { fetchLeads(); }, [dateFrom, dateTo]);

    const updateStatus = async (id: string, status: string) => {
        await supabase.from("leads").update({ status }).eq("id", id);
        setLeads((prev) => prev.map((l) => l.id === id ? { ...l, status } : l));
    };

    const deleteLead = async (id: string) => {
        await supabase.from("leads").delete().eq("id", id);
        setLeads((prev) => prev.filter((l) => l.id !== id));
        setConfirmDelete(null);
    };

    const filtered = leads.filter((l) => {
        const matchSearch =
            l.nome?.toLowerCase().includes(search.toLowerCase()) ||
            l.email?.toLowerCase().includes(search.toLowerCase()) ||
            l.whatsapp?.includes(search);
        const matchCargo = cargoFiltro ? l.cargo === cargoFiltro : true;
        const matchStatus = statusFiltro ? (l.status ?? "Novo") === statusFiltro : true;
        return matchSearch && matchCargo && matchStatus;
    });

    const clearAll = () => {
        setDateFrom(""); setDateTo(""); setSearch(""); setCargoFiltro(""); setStatusFiltro("");
    };

    return (
        <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>

            {/* Header */}
            <div style={{
                background: "#111", borderBottom: "1px solid #1f1f1f",
                padding: "0 16px", height: 56,
                display: "flex", alignItems: "center", justifyContent: "space-between",
                position: "sticky", top: 0, zIndex: 50,
            }}>
                <p style={{ fontWeight: 800, fontSize: 18 }}>
                    KEL<span style={{ color: "#22c55e" }}>MOR</span>
                    <span style={{ fontSize: 11, fontWeight: 400, color: "#555", marginLeft: 8 }}>Admin</span>
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {!isMobile && <span style={{ fontSize: 12, color: "#555" }}>{session.user.email}</span>}
                    <button onClick={() => supabase.auth.signOut()} style={{
                        background: "transparent", border: "1px solid #333", borderRadius: 8,
                        color: "#888", fontSize: 12, padding: "6px 12px", cursor: "pointer",
                    }}>
                        Sair
                    </button>
                </div>
            </div>

            <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "16px 12px" : "28px 24px" }}>

                {/* Filtros */}
                <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 14, padding: isMobile ? "14px" : "20px", marginBottom: 16 }}>

                    {/* Busca */}
                    <div style={{ marginBottom: 14 }}>
                        <input
                            placeholder="🔍  Buscar por nome, email ou WhatsApp..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ ...inputDarkStyle, margin: 0, width: "100%", boxSizing: "border-box" }}
                        />
                    </div>

                    {/* Datas */}
                    {!isMobile && (
                        <div style={{ display: "flex", gap: 12, alignItems: "flex-end", marginBottom: 14 }}>
                            <div>
                                <p style={{ fontSize: 11, color: "#555", marginBottom: 6 }}>De</p>
                                <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} style={{ ...inputDarkStyle, margin: 0, width: 150 }} />
                            </div>
                            <div>
                                <p style={{ fontSize: 11, color: "#555", marginBottom: 6 }}>Até</p>
                                <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} style={{ ...inputDarkStyle, margin: 0, width: 150 }} />
                            </div>
                            <button onClick={clearAll} style={{ background: "transparent", border: "1px solid #333", borderRadius: 8, color: "#666", fontSize: 12, padding: "10px 16px", cursor: "pointer" }}>
                                Limpar filtros
                            </button>
                        </div>
                    )}

                    {isMobile && (
                        <button onClick={clearAll} style={{ width: "100%", background: "transparent", border: "1px solid #333", borderRadius: 8, color: "#666", fontSize: 12, padding: "10px", cursor: "pointer", marginBottom: 14 }}>
                            Limpar filtros
                        </button>
                    )}

                    {/* Filtro por status */}
                    <div style={{ marginBottom: 12 }}>
                        <p style={{ fontSize: 11, color: "#555", marginBottom: 8 }}>Status</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            <button onClick={() => setStatusFiltro("")} style={filterBtn(statusFiltro === "", "#22c55e", "#0f2d1a")}>
                                Todos ({leads.length})
                            </button>
                            {statusOpcoes.map((s) => {
                                const count = leads.filter((l) => (l.status ?? "Novo") === s.valor).length;
                                return (
                                    <button key={s.valor} onClick={() => setStatusFiltro(statusFiltro === s.valor ? "" : s.valor)}
                                        style={filterBtn(statusFiltro === s.valor, s.cor, s.bg)}>
                                        {s.valor} <span style={{ background: "#2a2a2a", borderRadius: 10, padding: "1px 6px", fontSize: 10, color: "#555" }}>{count}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Filtro por cargo */}
                    <div>
                        <p style={{ fontSize: 11, color: "#555", marginBottom: 8 }}>Cargo</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            <button onClick={() => setCargoFiltro("")} style={filterBtn(cargoFiltro === "", "#22c55e", "#0f2d1a")}>
                                Todos
                            </button>
                            {cargos.map((cargo) => {
                                const count = leads.filter((l) => l.cargo === cargo).length;
                                return (
                                    <button key={cargo} onClick={() => setCargoFiltro(cargoFiltro === cargo ? "" : cargo)}
                                        style={filterBtn(cargoFiltro === cargo, "#22c55e", "#0f2d1a")}>
                                        {cargoEmoji[cargo]} {isMobile ? "" : cargo} <span style={{ background: "#2a2a2a", borderRadius: 10, padding: "1px 6px", fontSize: 10, color: "#555" }}>{count}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Header da lista */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, padding: "0 4px" }}>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>Leads cadastrados</p>
                    <span style={{ background: "#22c55e22", color: "#22c55e", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>
                        {filtered.length} resultado{filtered.length !== 1 ? "s" : ""}
                    </span>
                </div>

                {loading ? (
                    <p style={{ textAlign: "center", color: "#444", padding: "3rem" }}>Carregando...</p>
                ) : filtered.length === 0 ? (
                    <p style={{ textAlign: "center", color: "#444", padding: "3rem" }}>Nenhum lead encontrado.</p>
                ) : isMobile ? (

                    // ── MOBILE: cards ──────────────────────────────────────────────────
                    <div>
                        {filtered.map((lead) => (
                            <LeadCard
                                key={lead.id}
                                lead={lead}
                                onUpdate={updateStatus}
                                onDelete={deleteLead}
                                confirmDelete={confirmDelete}
                                setConfirmDelete={setConfirmDelete}
                            />
                        ))}
                    </div>

                ) : (

                    // ── DESKTOP: tabela ────────────────────────────────────────────────
                    <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 14, overflow: "hidden" }}>
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                                <thead>
                                    <tr style={{ background: "#0f0f0f" }}>
                                        {["Nome", "WhatsApp", "Email", "Cargo", "Status", "Cadastrado em", "Ações"].map((h) => (
                                            <th key={h} style={{ textAlign: "left", padding: "12px 20px", color: "#444", fontWeight: 500, borderBottom: "1px solid #1f1f1f", whiteSpace: "nowrap" }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((lead, i) => {
                                        const isArquivado = (lead.status ?? "Novo") === "Arquivado";
                                        return (
                                            <tr key={lead.id} style={{ background: i % 2 === 0 ? "transparent" : "#0d0d0d", borderBottom: "1px solid #1a1a1a", opacity: isArquivado ? 0.55 : 1 }}>
                                                <td style={tdStyle}>{lead.nome}</td>
                                                <td style={tdStyle}>
                                                    <a href={`https://wa.me/55${lead.whatsapp?.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" style={{ color: "#22c55e", textDecoration: "none" }}>{lead.whatsapp}</a>
                                                </td>
                                                <td style={tdStyle}>{lead.email}</td>
                                                <td style={tdStyle}>
                                                    {lead.cargo ? (
                                                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 20, padding: "4px 10px", fontSize: 12 }}>
                                                            {cargoEmoji[lead.cargo] ?? "👤"} <span style={{ color: "#ccc" }}>{lead.cargo}</span>
                                                        </span>
                                                    ) : <span style={{ color: "#444" }}>—</span>}
                                                </td>
                                                <td style={tdStyle}>
                                                    <StatusDropdown lead={lead} onUpdate={updateStatus} />
                                                </td>
                                                <td style={{ ...tdStyle, color: "#555", whiteSpace: "nowrap" }}>{formatDate(lead.created_at)}</td>
                                                <td style={{ ...tdStyle, whiteSpace: "nowrap" }}>
                                                    <div style={{ display: "flex", gap: 6 }}>
                                                        {!isArquivado ? (
                                                            <button onClick={() => updateStatus(lead.id, "Arquivado")} style={{ padding: "5px 10px", background: "transparent", border: "1px solid #374151", borderRadius: 6, color: "#6b7280", fontSize: 11, cursor: "pointer" }}>
                                                                ⚫ Arquivar
                                                            </button>
                                                        ) : (
                                                            <>
                                                                <button onClick={() => updateStatus(lead.id, "Novo")} style={{ padding: "5px 10px", background: "#1e3a5f", border: "1px solid #3b82f6", borderRadius: 6, color: "#3b82f6", fontSize: 11, cursor: "pointer" }}>
                                                                    ↩ Desarquivar
                                                                </button>
                                                                {confirmDelete === lead.id ? (
                                                                    <>
                                                                        <button onClick={() => deleteLead(lead.id)} style={{ padding: "5px 10px", background: "#ef4444", border: "none", borderRadius: 6, color: "#fff", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                                                                            Confirmar
                                                                        </button>
                                                                        <button onClick={() => setConfirmDelete(null)} style={{ padding: "5px 10px", background: "transparent", border: "1px solid #333", borderRadius: 6, color: "#666", fontSize: 11, cursor: "pointer" }}>
                                                                            Cancelar
                                                                        </button>
                                                                    </>
                                                                ) : (
                                                                    <button onClick={() => setConfirmDelete(lead.id)} style={{ padding: "5px 10px", background: "#2d0f0f", border: "1px solid #ef4444", borderRadius: 6, color: "#ef4444", fontSize: 11, cursor: "pointer" }}>
                                                                        🗑 Excluir
                                                                    </button>
                                                                )}
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// ─── Admin ────────────────────────────────────────────────────────────────────

const Admin = () => {
    const [session, setSession] = useState<Session | null>(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false); });
        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => { setSession(session); });
        return () => listener.subscription.unsubscribe();
    }, []);

    if (checking) {
        return (
            <div style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ color: "#333", fontSize: 14 }}>Verificando acesso...</p>
            </div>
        );
    }

    return session ? <Dashboard session={session} /> : <LoginScreen />;
};

export default Admin;

// ─── Estilos ──────────────────────────────────────────────────────────────────

const inputDarkStyle: React.CSSProperties = {
    width: "100%", padding: "11px 14px", marginBottom: 0,
    background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 10,
    fontSize: 14, color: "#fff", boxSizing: "border-box", outline: "none",
};

const labelStyle: React.CSSProperties = {
    display: "block", fontSize: 12, fontWeight: 500, color: "#555", marginBottom: 6,
};

const tdStyle: React.CSSProperties = {
    padding: "13px 20px", color: "#ccc", verticalAlign: "middle",
};

const filterBtn = (ativo: boolean, cor: string, bg: string): React.CSSProperties => ({
    padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500,
    cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5,
    border: ativo ? `1.5px solid ${cor}` : "1.5px solid #2a2a2a",
    background: ativo ? bg : "#1a1a1a",
    color: ativo ? cor : "#666",
    transition: "all 0.15s",
});