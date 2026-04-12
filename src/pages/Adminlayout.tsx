import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";

const navItems = [
    {
        path: "/metrics",
        label: "Dashboard",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
        ),
    },
    {
        path: "/admin",
        label: "Leads",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
];

export const AdminLayout = ({
    session,
    children,
}: {
    session: Session;
    children: React.ReactNode;
}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useState(() => {
        const h = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", h);
        return () => window.removeEventListener("resize", h);
    });

    const initials = session.user.email?.slice(0, 2).toUpperCase() ?? "AD";

    const SidebarContent = () => (
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>

            {/* Logo */}
            <div style={{ padding: "28px 24px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <p style={{ fontSize: 15, fontWeight: 800, color: "#fff", letterSpacing: "0.08em" }}>
                    KELMOR <span style={{ color: "#22c55e" }}>CRM</span>
                </p>
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: "16px 12px" }}>
                {navItems.map((item) => {
                    const ativo = location.pathname === item.path;
                    return (
                        <button
                            key={item.path}
                            onClick={() => { navigate(item.path); setDrawerOpen(false); }}
                            style={{
                                width: "100%",
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                padding: "11px 14px",
                                borderRadius: 8,
                                marginBottom: 2,
                                background: ativo ? "rgba(34,197,94,0.12)" : "transparent",
                                border: "none",
                                borderLeft: ativo ? "3px solid #22c55e" : "3px solid transparent",
                                color: ativo ? "#22c55e" : "#6b7280",
                                fontSize: 13,
                                fontWeight: ativo ? 600 : 400,
                                cursor: "pointer",
                                textAlign: "left",
                                transition: "all 0.15s",
                            }}
                            onMouseEnter={(e) => {
                                if (!ativo) {
                                    (e.currentTarget as HTMLButtonElement).style.color = "#d1d5db";
                                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.04)";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!ativo) {
                                    (e.currentTarget as HTMLButtonElement).style.color = "#6b7280";
                                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                                }
                            }}
                        >
                            <span style={{ color: ativo ? "#22c55e" : "#6b7280", flexShrink: 0 }}>
                                {item.icon}
                            </span>
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            {/* Footer — usuário */}
            <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, background: "rgba(255,255,255,0.03)", marginBottom: 8 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#0f2d1a", border: "1px solid #22c55e33", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#22c55e" }}>{initials}</span>
                    </div>
                    <p style={{ fontSize: 11, color: "#6b7280", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
                        {session.user.email}
                    </p>
                </div>
                <button
                    onClick={() => supabase.auth.signOut()}
                    style={{
                        width: "100%", padding: "9px 14px",
                        background: "transparent", border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: 8, color: "#6b7280", fontSize: 12,
                        cursor: "pointer", textAlign: "left",
                        display: "flex", alignItems: "center", gap: 8,
                        transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#ef4444"; (e.currentTarget as HTMLButtonElement).style.borderColor = "#ef444433"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#6b7280"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.06)"; }}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Sair
                </button>
            </div>
        </div>
    );

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "#0d0d0d", color: "#fff" }}>

            {/* ── Sidebar desktop ── */}
            {!isMobile && (
                <aside style={{
                    width: 220,
                    background: "#141414",
                    borderRight: "1px solid rgba(255,255,255,0.06)",
                    position: "sticky",
                    top: 0,
                    height: "100vh",
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                }}>
                    <SidebarContent />
                </aside>
            )}

            {/* ── Mobile header ── */}
            {isMobile && (
                <>
                    <div style={{
                        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
                        background: "#141414", borderBottom: "1px solid rgba(255,255,255,0.06)",
                        height: 56, display: "flex", alignItems: "center",
                        justifyContent: "space-between", padding: "0 16px",
                    }}>
                        <p style={{ fontSize: 14, fontWeight: 800, color: "#fff", letterSpacing: "0.06em" }}>
                            KELMOR <span style={{ color: "#22c55e" }}>CRM</span>
                        </p>
                        <button
                            onClick={() => setDrawerOpen(!drawerOpen)}
                            style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, color: "#9ca3af", width: 34, height: 34, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                            {drawerOpen ? (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                            ) : (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                            )}
                        </button>
                    </div>

                    {/* Overlay */}
                    {drawerOpen && (
                        <div
                            style={{ position: "fixed", inset: 0, zIndex: 98, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(2px)" }}
                            onClick={() => setDrawerOpen(false)}
                        />
                    )}

                    {/* Drawer */}
                    <div style={{
                        position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 99,
                        width: 240,
                        background: "#141414",
                        borderRight: "1px solid rgba(255,255,255,0.06)",
                        transform: drawerOpen ? "translateX(0)" : "translateX(-100%)",
                        transition: "transform 0.25s ease",
                        display: "flex", flexDirection: "column",
                    }}>
                        <div style={{ paddingTop: 56, height: "100%", display: "flex", flexDirection: "column" }}>
                            <SidebarContent />
                        </div>
                    </div>
                </>
            )}

            {/* ── Conteúdo ── */}
            <main style={{ flex: 1, minWidth: 0, paddingTop: isMobile ? 56 : 0 }}>
                {children}
            </main>
        </div>
    );
};