import { useEffect } from "react";

const useScrollReveal = () => {
    useEffect(() => {
        const els = document.querySelectorAll(".sc-reveal");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        (entry.target as HTMLElement).style.opacity = "1";
                        (entry.target as HTMLElement).style.transform = "translateY(0)";
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);
};

/* ── SVG Mocks ── */

const PipelineSVG = () => (
    <svg viewBox="0 0 340 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full rounded-xl">
        <rect width="340" height="190" rx="10" fill="#0f0f0f" />
        <rect width="340" height="30" rx="10" fill="#0a0a0a" />
        <circle cx="14" cy="15" r="4" fill="#ff5f57" />
        <circle cx="26" cy="15" r="4" fill="#febc2e" />
        <circle cx="38" cy="15" r="4" fill="#28c840" />
        <rect x="100" y="9" width="140" height="12" rx="3" fill="#1a1a1a" />
        <text x="112" y="19" fontSize="6" fill="#444">app.kelmor.com.br/pipeline</text>
        {["Novo", "Contato", "Visita", "Fechado"].map((label, i) => (
            <g key={label}>
                <rect x={8 + i * 83} y={38} width={76} height={144} rx="6" fill="#141414" stroke="#22c55e" strokeWidth="0.5" strokeOpacity="0.25" />
                <text x={16 + i * 83} y={52} fontSize="7" fill="#22c55e" fontWeight="bold">{label}</text>
                {[0, 1, 2].slice(0, i === 3 ? 1 : 3).map((j) => (
                    <g key={j}>
                        <rect x={12 + i * 83} y={58 + j * 38} width={68} height={32} rx="5" fill="#1e1e1e" stroke="#22c55e" strokeWidth="0.3" strokeOpacity="0.3" />
                        <circle cx={22 + i * 83} cy={70 + j * 38} r="6" fill="#166534" />
                        <rect x={32 + i * 83} y={65 + j * 38} width={38} height="5" rx="2" fill="#2a2a2a" />
                        <rect x={32 + i * 83} y={74 + j * 38} width={26} height="4" rx="2" fill="#1a3320" />
                    </g>
                ))}
            </g>
        ))}
    </svg>
);

const KanbanSVG = () => (
    <svg viewBox="0 0 340 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full rounded-xl">
        <rect width="340" height="190" rx="10" fill="#0f0f0f" />
        <rect width="340" height="30" rx="10" fill="#0a0a0a" />
        <circle cx="14" cy="15" r="4" fill="#ff5f57" />
        <circle cx="26" cy="15" r="4" fill="#febc2e" />
        <circle cx="38" cy="15" r="4" fill="#28c840" />
        <text x="130" y="20" fontSize="8" fill="#22c55e" fontWeight="bold">KANBAN</text>
        {[
            { label: "A Fazer", count: 4, color: "#888" },
            { label: "Em Progresso", count: 3, color: "#eab308" },
            { label: "Concluído", count: 2, color: "#22c55e" },
        ].map(({ label, count, color }, i) => (
            <g key={label}>
                <rect x={8 + i * 111} y={38} width={104} height={144} rx="6" fill="#141414" stroke="#333" strokeWidth="0.5" />
                <text x={16 + i * 111} y={53} fontSize="7" fill={color} fontWeight="bold">{label}</text>
                {Array.from({ length: count }).map((_, j) => (
                    <rect key={j} x={12 + i * 111} y={60 + j * 28} width={96} height={22} rx="4"
                        fill={i === 2 ? "#1a3320" : "#1e1e1e"}
                        stroke={i === 2 ? "#22c55e" : "#2a2a2a"} strokeWidth="0.5" />
                ))}
            </g>
        ))}
        <text x="218" y="138" fontSize="20">🤚</text>
    </svg>
);

const InsightsSVG = () => (
    <svg viewBox="0 0 340 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full rounded-xl">
        <rect width="340" height="190" rx="10" fill="#0f0f0f" />
        <rect x="8" y="8" width="156" height="82" rx="8" fill="#141414" stroke="#22c55e" strokeWidth="0.4" strokeOpacity="0.4" />
        <text x="18" y="24" fontSize="7" fill="#666">Leads Ativos</text>
        <text x="18" y="52" fontSize="26" fill="#fff" fontWeight="bold">34</text>
        <polyline points="18,75 38,65 60,68 82,52 104,58 126,44 150,38" stroke="#22c55e" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        <rect x="172" y="8" width="160" height="82" rx="8" fill="#141414" stroke="#22c55e" strokeWidth="0.4" strokeOpacity="0.4" />
        <text x="182" y="24" fontSize="7" fill="#666">Conversão por etapa</text>
        {[["Novo", "95"], ["Contato", "72"], ["Visita", "44"], ["Fechado", "28"]].map(([l, w], i) => (
            <g key={l}>
                <text x="182" y={38 + i * 14} fontSize="6" fill="#555">{l}</text>
                <rect x="216" y={30 + i * 14} width={Number(w)} height="8" rx="2" fill="#166534" />
                <rect x="216" y={30 + i * 14} width={Number(w)} height="8" rx="2" fill="#22c55e" opacity="0.35" />
                <text x={220 + Number(w)} y={38 + i * 14} fontSize="6" fill="#22c55e">{w}%</text>
            </g>
        ))}

        <rect x="8" y="98" width="156" height="84" rx="8" fill="#141414" stroke="#22c55e" strokeWidth="0.4" strokeOpacity="0.4" />
        <text x="18" y="114" fontSize="7" fill="#666">Comissão do mês</text>
        <text x="18" y="148" fontSize="24" fill="#22c55e" fontWeight="bold">R$ 14k</text>
        <text x="18" y="166" fontSize="6" fill="#555">↑ +18% vs mês anterior</text>

        <rect x="172" y="98" width="160" height="84" rx="8" fill="#141414" stroke="#22c55e" strokeWidth="0.4" strokeOpacity="0.4" />
        <text x="182" y="114" fontSize="7" fill="#666">Taxa de conversão</text>
        <text x="182" y="150" fontSize="30" fill="#fff" fontWeight="bold">32<tspan fontSize="14" fill="#22c55e">%</tspan></text>
        {[20, 30, 18, 38, 28, 42, 36].map((h, i) => (
            <rect key={i} x={260 + i * 10} y={178 - h} width="8" height={h} rx="2" fill="#166534" />
        ))}
    </svg>
);

const WhatsAppSVG = () => (
    <svg viewBox="0 0 340 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full rounded-xl">
        <rect width="340" height="190" rx="10" fill="#0f0f0f" />
        <rect width="340" height="30" rx="10" fill="#0a0a0a" />
        <circle cx="14" cy="15" r="4" fill="#ff5f57" />
        <circle cx="26" cy="15" r="4" fill="#febc2e" />
        <circle cx="38" cy="15" r="4" fill="#28c840" />
        <text x="120" y="20" fontSize="8" fill="#25D366" fontWeight="bold">💬 WhatsApp CRM</text>
        {[
            { name: "João Pedro", msg: "Quando posso visitar?", time: "09:12", unread: true },
            { name: "Maria Silva", msg: "Gostei do imóvel!", time: "08:45", unread: false },
            { name: "Carlos M.", msg: "Me manda o contrato", time: "Ontem", unread: false },
            { name: "Vitória", msg: "Quero marcar visita", time: "Ontem", unread: true },
        ].map((c, i) => (
            <g key={c.name}>
                <rect x="6" y={36 + i * 36} width="148" height="32" rx="5" fill={c.unread ? "#1a3320" : "#141414"} />
                <circle cx="20" cy={52 + i * 36} r="8" fill="#166534" stroke="#22c55e" strokeWidth="0.6" />
                <text x="32" y={49 + i * 36} fontSize="7" fill="#fff" fontWeight="bold">{c.name}</text>
                <text x="32" y={60 + i * 36} fontSize="6" fill="#555">{c.msg}</text>
                <text x="118" y={49 + i * 36} fontSize="5" fill="#444">{c.time}</text>
                {c.unread && <circle cx="144" cy={60 + i * 36} r="4" fill="#22c55e" />}
            </g>
        ))}
        <rect x="160" y="36" width="174" height="148" rx="6" fill="#141414" />
        <rect x="166" y="96" width="100" height="22" rx="8" fill="#166534" opacity="0.85" />
        <text x="174" y="111" fontSize="6.5" fill="#fff">Olá João, tudo bem?</text>
        <rect x="226" y="124" width="102" height="22" rx="8" fill="#1e1e1e" />
        <text x="234" y="139" fontSize="6.5" fill="#aaa">Sim! Quero ver sábado</text>
        <rect x="166" y="152" width="110" height="22" rx="8" fill="#166534" opacity="0.85" />
        <text x="174" y="167" fontSize="6.5" fill="#fff">Perfeito! Agendado ✓</text>
    </svg>
);

const cards = [
    {
        badge: "PIPELINE",
        title: "CRM e Funil de Vendas",
        highlight: "Mantenha seu pipeline sempre em movimento",
        desc: "Veja exatamente em que etapa cada lead está e aja no momento certo para aumentar suas chances de fechar negócios.",
        bullets: ["Etapas personalizadas do funil", "Histórico completo de cada lead", "Próxima ação sempre visível"],
        svg: <PipelineSVG />,
        flip: false,
    },
    {
        badge: "ORGANIZAÇÃO",
        title: "Kanban — Gestão Visual",
        highlight: "Acompanhamento em tempo real",
        desc: "Arraste e solte os leads entre as etapas, atribua tarefas e monitore o progresso sem precisar de planilha.",
        bullets: ["Visualização clara de cada etapa", "Arrastar e soltar intuitivo", "Nenhum lead esquecido"],
        svg: <KanbanSVG />,
        flip: true,
    },
    {
        badge: "MÉTRICAS",
        title: "Insights Poderosos",
        highlight: "Relatórios estratégicos para crescimento",
        desc: "Acompanhe comissões, conversão e metas de forma visual. Tome decisões com base em dados reais do seu funil.",
        bullets: ["Comissões automáticas", "Taxa de conversão por etapa", "Metas da semana em destaque"],
        svg: <InsightsSVG />,
        flip: false,
    },
    {
        badge: "WHATSAPP",
        title: "WhatsApp Conectado",
        highlight: "Nunca perca uma venda por falta de resposta",
        desc: "Gerencie todas as conversas do WhatsApp dentro do CRM. Histórico, agendamento e follow-up em um só lugar.",
        bullets: ["Histórico de conversa por lead", "Agendamento direto pelo chat", "Follow-up automático"],
        svg: <WhatsAppSVG />,
        flip: true,
    },
];

const ShowcaseSection = () => {
    useScrollReveal();

    return (
        <section className="py-16 sm:py-24 px-4 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div
                    className="sc-reveal text-center mb-12 sm:mb-16"
                    style={{ opacity: 0, transform: "translateY(40px)", transition: "opacity 0.6s ease, transform 0.6s ease" }}
                >
                    <span className="section-badge mb-6">SOLUÇÃO COMPLETA</span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 leading-tight">
                        O Kelmor tem a solução{" "}
                        <span className="text-primary">completa para você</span>
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
                        Cada funcionalidade foi pensada para o dia a dia do corretor brasileiro.
                    </p>
                </div>

                {/* Cards */}
                <div className="space-y-5 sm:space-y-6">
                    {cards.map((card, idx) => (
                        <div
                            key={card.title}
                            className="sc-reveal rounded-2xl overflow-hidden border border-primary/15 bg-card"
                            style={{
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition: `opacity 0.6s ease ${idx * 0.12}s, transform 0.6s ease ${idx * 0.12}s`,
                            }}
                        >
                            {/* Mobile layout */}
                            <div className="flex flex-col md:hidden">
                                <div className="p-6">
                                    <span className="text-[10px] font-bold tracking-widest text-primary border border-primary/30 bg-primary/5 px-2.5 py-1 rounded-full mb-4 inline-block">
                                        {card.badge}
                                    </span>
                                    <h3 className="text-xl font-black text-primary mb-2">{card.title}</h3>
                                    <p className="text-sm font-semibold text-foreground mb-2">{card.highlight}</p>
                                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{card.desc}</p>
                                    <ul className="space-y-2">
                                        {card.bullets.map((b) => (
                                            <li key={b} className="flex gap-2 items-start text-sm text-muted-foreground">
                                                <span className="text-primary font-bold shrink-0 mt-0.5">✓</span> {b}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="p-4 sm:p-5 bg-primary/5 border-t border-primary/10">
                                    {card.svg}
                                </div>
                            </div>

                            {/* Desktop layout — alternado */}
                            <div className={`hidden md:flex items-stretch ${card.flip ? "flex-row-reverse" : "flex-row"}`}>
                                {/* Texto */}
                                <div className="w-[38%] p-8 lg:p-10 flex flex-col justify-center">
                                    <span className="text-[10px] font-bold tracking-widest text-primary border border-primary/30 bg-primary/5 px-2.5 py-1 rounded-full mb-4 inline-block w-fit">
                                        {card.badge}
                                    </span>
                                    <h3 className="text-xl lg:text-2xl font-black text-primary mb-2">{card.title}</h3>
                                    <p className="text-sm font-semibold text-foreground mb-3">{card.highlight}</p>
                                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{card.desc}</p>
                                    <ul className="space-y-2.5">
                                        {card.bullets.map((b) => (
                                            <li key={b} className="flex gap-2 items-start text-sm text-muted-foreground">
                                                <span className="text-primary font-bold shrink-0 mt-0.5">✓</span> {b}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {/* Mock */}
                                <div className="w-[62%] p-6 lg:p-8 bg-primary/5 border-primary/10 flex items-center"
                                    style={{ borderLeft: card.flip ? "none" : "1px solid rgba(34,197,94,0.1)", borderRight: card.flip ? "1px solid rgba(34,197,94,0.1)" : "none" }}
                                >
                                    {card.svg}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShowcaseSection;