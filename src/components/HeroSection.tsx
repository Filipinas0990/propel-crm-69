import { useState } from "react";

const leads = {
  aguardando: ["João Pedro", "Odair Silva", "Gabriel S."],
  emContato: ["Carlos Mendes", "Patricia Lima"],
  emAtendimento: ["Carolina Duarte", "Vitória", "Gustavo"],
  visitaAgendada: ["André Barbosa", "Marcelo Silva"],
};

const DashboardMock = () => (
  <div
    className="w-full rounded-xl overflow-hidden text-left"
    style={{
      background: "#1a1a1a",
      border: "1px solid #2a2a2a",
      fontFamily: "system-ui, sans-serif",
    }}
  >
    {/* Browser bar */}
    <div
      style={{
        background: "#111",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        borderBottom: "1px solid #2a2a2a",
      }}
    >
      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
      <div
        style={{
          flex: 1,
          margin: "0 12px",
          background: "#222",
          borderRadius: 6,
          padding: "3px 12px",
          fontSize: 12,
          color: "#666",
          textAlign: "center",
        }}
      >
        app.kelmor.com.br/dashboard
      </div>
    </div>

    {/* App layout */}
    <div style={{ display: "flex", minHeight: 320 }}>
      {/* Sidebar */}
      <div
        style={{
          width: 140,
          background: "#141414",
          borderRight: "1px solid #222",
          padding: "16px 0",
          flexShrink: 0,
        }}
      >
        <div style={{ padding: "0 12px 12px", fontSize: 13, fontWeight: 700, color: "#fff" }}>
          Imovel<span style={{ color: "#22c55e" }}>Pro</span>
        </div>
        {[
          { icon: "▦", label: "Dashboard", active: true },
          { icon: "◈", label: "Leads" },
          { icon: "⌂", label: "Imóveis" },
          { icon: "◷", label: "Visitas" },
          { icon: "◻", label: "Propostas" },
          { icon: "◎", label: "Comissões" },
          { icon: "⚙", label: "Configurações" },
        ].map(({ icon, label, active }) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 12px",
              fontSize: 12,
              color: active ? "#fff" : "#555",
              background: active ? "#22c55e22" : "transparent",
              borderLeft: active ? "2px solid #22c55e" : "2px solid transparent",
            }}
          >
            <span style={{ fontSize: 11 }}>{icon}</span>
            {label}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "16px 20px", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Pipeline de Leads</span>
          <span style={{ fontSize: 11, color: "#555" }}>Mar 2026</span>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 16 }}>
          {[
            { label: "Leads Ativos", value: "34" },
            { label: "Visitas Semana", value: "12" },
            { label: "Propostas", value: "7" },
            { label: "Comissão Mês", value: "R$14k", green: true },
          ].map(({ label, value, green }) => (
            <div
              key={label}
              style={{
                background: "#222",
                borderRadius: 8,
                padding: "8px 10px",
                border: "1px solid #2a2a2a",
              }}
            >
              <div style={{ fontSize: 10, color: "#666", marginBottom: 2 }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: green ? "#22c55e" : "#fff" }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Kanban columns */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {[
            { title: "Aguardando", color: "#555", names: leads.aguardando },
            { title: "Em Contato", color: "#eab308", names: leads.emContato },
            { title: "Em Atendimento", color: "#22c55e", names: leads.emAtendimento },
            { title: "Visita Agendada", color: "#3b82f6", names: leads.visitaAgendada },
          ].map(({ title, color, names }) => (
            <div key={title}>
              <div style={{ fontSize: 10, fontWeight: 600, color, marginBottom: 6 }}>{title}</div>
              {names.map((name) => (
                <div
                  key={name}
                  style={{
                    background: "#222",
                    border: "1px solid #2a2a2a",
                    borderRadius: 6,
                    padding: "5px 8px",
                    fontSize: 11,
                    color: "#ccc",
                    marginBottom: 4,
                  }}
                >
                  {name}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const HeroSection = () => (
  <section className="relative pt-32 pb-16 overflow-hidden">
    <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />
    <div className="relative max-w-4xl mx-auto px-4 text-center">
      <span className="section-badge mb-6 inline-flex">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        🏠 PLATAFORMA PRÓPRIA
      </span>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6">
        Pare de perder vendas por pura{" "}
        <span className="text-primary">desorganização.</span>
      </h1>

      <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto mb-12">
        O único CRM construído do zero para corretores brasileiros. Sem Notion, sem planilha, sem complicação.
      </p>

      <div className="max-w-4xl mx-auto rounded-xl overflow-hidden glow-border">
        <DashboardMock />
      </div>
    </div>
  </section>
);

export default HeroSection;