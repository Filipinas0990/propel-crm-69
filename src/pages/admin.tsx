import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";



interface Lead {
    id: string;
    nome: string;
    whatsapp: string;
    email: string;
    instagram: string;
    created_at: string;
}



const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });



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
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#0a0a0a",
                padding: "1rem",
            }}
        >
            <div
                style={{
                    background: "#111",
                    border: "1px solid #222",
                    borderRadius: 20,
                    padding: "2.5rem 2rem",
                    width: "100%",
                    maxWidth: 380,
                }}
            >
                {/* Logo */}
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <p style={{ fontSize: 24, fontWeight: 800, color: "#fff", marginBottom: 4 }}>
                        KEL<span style={{ color: "#22c55e" }}>MOR</span>
                    </p>
                    <p style={{ fontSize: 13, color: "#555" }}>Painel administrativo</p>
                </div>

                {/* Campos */}
                <label style={labelStyle}>Email</label>
                <input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputDarkStyle}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />

                <label style={labelStyle}>Senha</label>
                <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={inputDarkStyle}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />

                {error && (
                    <p style={{ color: "#f87171", fontSize: 13, marginBottom: 12, textAlign: "center" }}>
                        {error}
                    </p>
                )}

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "13px",
                        background: loading ? "#15803d88" : "linear-gradient(135deg, #22c55e, #16a34a)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 10,
                        fontSize: 15,
                        fontWeight: 600,
                        cursor: loading ? "not-allowed" : "pointer",
                        marginTop: 4,
                    }}
                >
                    {loading ? "Entrando..." : "Entrar"}
                </button>
            </div>
        </div>
    );
};



const Dashboard = ({ session }: { session: Session }) => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [search, setSearch] = useState("");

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

    const handleLogout = async () => { await supabase.auth.signOut(); };

    const filtered = leads.filter(
        (l) =>
            l.nome?.toLowerCase().includes(search.toLowerCase()) ||
            l.email?.toLowerCase().includes(search.toLowerCase()) ||
            l.whatsapp?.includes(search)
    );

    return (
        <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>


            <div
                style={{
                    background: "#111",
                    borderBottom: "1px solid #1f1f1f",
                    padding: "0 24px",
                    height: 60,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <p style={{ fontWeight: 800, fontSize: 18 }}>
                    KEL<span style={{ color: "#22c55e" }}>MOR</span>
                    <span style={{ fontSize: 12, fontWeight: 400, color: "#555", marginLeft: 10 }}>
                        Admin
                    </span>
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: 12, color: "#555" }}>{session.user.email}</span>
                    <button
                        onClick={handleLogout}
                        style={{
                            background: "transparent",
                            border: "1px solid #333",
                            borderRadius: 8,
                            color: "#888",
                            fontSize: 12,
                            padding: "6px 14px",
                            cursor: "pointer",
                        }}
                    >
                        Sair
                    </button>
                </div>
            </div>

            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>


                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 32 }}>
                    {[
                        { label: "Total de leads", value: leads.length },
                        {
                            label: "Hoje",
                            value: leads.filter(
                                (l) => new Date(l.created_at).toDateString() === new Date().toDateString()
                            ).length,
                        },
                        {
                            label: "Esta semana",
                            value: leads.filter((l) => {
                                const d = new Date(l.created_at);
                                const now = new Date();
                                const diff = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
                                return diff <= 7;
                            }).length,
                        },
                        {
                            label: "Este mês",
                            value: leads.filter((l) => {
                                const d = new Date(l.created_at);
                                const now = new Date();
                                return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                            }).length,
                        },
                    ].map(({ label, value }) => (
                        <div
                            key={label}
                            style={{
                                background: "#111",
                                border: "1px solid #1f1f1f",
                                borderRadius: 12,
                                padding: "16px 20px",
                            }}
                        >
                            <p style={{ fontSize: 11, color: "#555", marginBottom: 6 }}>{label}</p>
                            <p style={{ fontSize: 28, fontWeight: 700, color: "#22c55e" }}>{value}</p>
                        </div>
                    ))}
                </div>

                {/* Filtros */}
                <div
                    style={{
                        background: "#111",
                        border: "1px solid #1f1f1f",
                        borderRadius: 14,
                        padding: "20px",
                        marginBottom: 20,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 12,
                        alignItems: "flex-end",
                    }}
                >
                    <div>
                        <p style={{ fontSize: 11, color: "#555", marginBottom: 6 }}>Buscar</p>
                        <input
                            placeholder="Nome, email ou WhatsApp..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ ...inputDarkStyle, margin: 0, width: 220 }}
                        />
                    </div>
                    <div>
                        <p style={{ fontSize: 11, color: "#555", marginBottom: 6 }}>De</p>
                        <input
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            style={{ ...inputDarkStyle, margin: 0, width: 160 }}
                        />
                    </div>
                    <div>
                        <p style={{ fontSize: 11, color: "#555", marginBottom: 6 }}>Até</p>
                        <input
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            style={{ ...inputDarkStyle, margin: 0, width: 160 }}
                        />
                    </div>
                    <button
                        onClick={() => { setDateFrom(""); setDateTo(""); setSearch(""); }}
                        style={{
                            background: "transparent",
                            border: "1px solid #333",
                            borderRadius: 8,
                            color: "#666",
                            fontSize: 12,
                            padding: "10px 16px",
                            cursor: "pointer",
                        }}
                    >
                        Limpar filtros
                    </button>
                </div>

                {/* Tabela */}
                <div
                    style={{
                        background: "#111",
                        border: "1px solid #1f1f1f",
                        borderRadius: 14,
                        overflow: "hidden",
                    }}
                >
                    <div
                        style={{
                            padding: "16px 20px",
                            borderBottom: "1px solid #1f1f1f",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <p style={{ fontWeight: 600, fontSize: 14 }}>Leads cadastrados</p>
                        <span
                            style={{
                                background: "#22c55e22",
                                color: "#22c55e",
                                fontSize: 12,
                                fontWeight: 600,
                                padding: "4px 12px",
                                borderRadius: 20,
                            }}
                        >
                            {filtered.length} resultado{filtered.length !== 1 ? "s" : ""}
                        </span>
                    </div>

                    {loading ? (
                        <p style={{ textAlign: "center", color: "#444", padding: "3rem" }}>Carregando...</p>
                    ) : filtered.length === 0 ? (
                        <p style={{ textAlign: "center", color: "#444", padding: "3rem" }}>
                            Nenhum lead encontrado.
                        </p>
                    ) : (
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                                <thead>
                                    <tr style={{ background: "#0f0f0f" }}>
                                        {["Nome", "WhatsApp", "Email", "Instagram", "Cadastrado em"].map((h) => (
                                            <th
                                                key={h}
                                                style={{
                                                    textAlign: "left",
                                                    padding: "12px 20px",
                                                    color: "#444",
                                                    fontWeight: 500,
                                                    borderBottom: "1px solid #1f1f1f",
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((lead, i) => (
                                        <tr
                                            key={lead.id}
                                            style={{
                                                background: i % 2 === 0 ? "transparent" : "#0d0d0d",
                                                borderBottom: "1px solid #1a1a1a",
                                            }}
                                        >
                                            <td style={tdStyle}>{lead.nome}</td>
                                            <td style={tdStyle}>
                                                <a
                                                    href={`https://wa.me/55${lead.whatsapp?.replace(/\D/g, "")}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    style={{ color: "#22c55e", textDecoration: "none" }}
                                                >
                                                    {lead.whatsapp}
                                                </a>
                                            </td>
                                            <td style={tdStyle}>{lead.email}</td>
                                            <td style={{ ...tdStyle, color: "#555" }}>
                                                {lead.instagram || "—"}
                                            </td>
                                            <td style={{ ...tdStyle, color: "#555", whiteSpace: "nowrap" }}>
                                                {formatDate(lead.created_at)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};



const Admin = () => {
    const [session, setSession] = useState<Session | null>(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setChecking(false);
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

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


const inputDarkStyle: React.CSSProperties = {
    width: "100%",
    padding: "11px 14px",
    marginBottom: 16,
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: 10,
    fontSize: 14,
    color: "#fff",
    boxSizing: "border-box",
    outline: "none",
};

const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 12,
    fontWeight: 500,
    color: "#555",
    marginBottom: 6,
};

const tdStyle: React.CSSProperties = {
    padding: "13px 20px",
    color: "#ccc",
    verticalAlign: "middle",
};