const profiles = [
    {
        icon: "🧑‍💼",
        title: "Corretor CLT",
        desc: "Trabalha em imobiliária e precisa organizar sua carteira, acompanhar leads e não perder nenhuma oportunidade de fechamento.",
    },
    {
        icon: "🚀",
        title: "Corretor Autônomo",
        desc: "Trabalha sozinho e acumula tudo na cabeça. Com o Kelmor você tem um sistema completo sem precisar de equipe.",
    },
    {
        icon: "🏢",
        title: "Imobiliária",
        desc: "Gestão centralizada de todos os imóveis, leads e corretores em um único painel. Visão total do negócio.",
    },
    {
        icon: "👥",
        title: "Time Comercial",
        desc: "Equipes que precisam de organização, metas claras e funil compartilhado para fechar mais em menos tempo.",
    },
];

const ForWhoSection = () => (
    <section className="py-16 sm:py-24 px-4">
        <div className="max-w-5xl mx-auto">

            {/* Layout hero: texto + visual */}
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center mb-12 sm:mb-16">

                {/* Bloco verde — destaque */}
                <div className="w-full md:w-2/5 rounded-2xl p-8 sm:p-10 bg-primary/10 border border-primary/25 text-left relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/5 border border-primary/10" />
                    <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-primary/5 border border-primary/10" />

                    <span className="section-badge mb-5 inline-flex">PARA QUEM É</span>
                    <h2 className="text-2xl sm:text-3xl font-black mb-4 leading-tight">
                        Para quem é o{" "}
                        <span className="text-primary">Kelmor?</span>
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        O Kelmor foi construído do zero para o mercado imobiliário brasileiro. Se você se identifica com um dos perfis abaixo, ele foi feito pra você.
                    </p>
                </div>

                {/* Visual SVG */}
                <div className="hidden md:flex w-full md:w-3/5 items-center justify-center">
                    <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-sm sm:max-w-md">
                        <rect x="60" y="20" width="240" height="160" rx="12" fill="#1a1a1a" stroke="#22c55e" strokeWidth="1.5" opacity="0.8" />
                        <rect x="60" y="20" width="240" height="28" rx="12" fill="#111" />
                        <circle cx="80" cy="34" r="4" fill="#ff5f57" />
                        <circle cx="96" cy="34" r="4" fill="#febc2e" />
                        <circle cx="112" cy="34" r="4" fill="#28c840" />
                        <rect x="130" y="26" width="120" height="16" rx="4" fill="#222" />
                        <text x="140" y="38" fontSize="7" fill="#555">app.kelmor.com.br</text>
                        <rect x="76" y="58" width="60" height="8" rx="3" fill="#22c55e" opacity="0.7" />
                        <rect x="76" y="72" width="100" height="6" rx="3" fill="#333" />
                        <rect x="76" y="84" width="80" height="6" rx="3" fill="#333" />
                        <path d="M200 60 L260 60 L240 100 L220 100 Z" fill="#166534" opacity="0.8" />
                        <path d="M220 100 L240 100 L234 120 L226 120 Z" fill="#15803d" />
                        <circle cx="230" cy="132" r="10" fill="#166534" stroke="#22c55e" strokeWidth="1" />
                        <circle cx="227" cy="130" r="1.5" fill="#22c55e" />
                        <circle cx="233" cy="130" r="1.5" fill="#22c55e" />
                        <path d="M226 136 Q230 133 234 136" stroke="#22c55e" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                        <text x="207" y="54" fontSize="12" fill="#22c55e">$</text>
                        <text x="224" y="50" fontSize="14" fill="#22c55e">$</text>
                        <text x="241" y="54" fontSize="12" fill="#22c55e">$</text>
                        <circle cx="310" cy="80" r="18" fill="#166534" stroke="#22c55e" strokeWidth="1.5" />
                        <text x="302" y="85" fontSize="16">🧑‍💼</text>
                        <rect x="298" y="100" width="24" height="36" rx="6" fill="#166534" stroke="#22c55e" strokeWidth="1" />
                        <line x1="298" y1="110" x2="280" y2="126" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
                        <line x1="322" y1="110" x2="310" y2="130" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
                        <line x1="305" y1="136" x2="300" y2="160" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="315" y1="136" x2="320" y2="160" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
                        <rect x="240" y="62" width="60" height="22" rx="6" fill="#22c55e" opacity="0.15" stroke="#22c55e" strokeWidth="0.8" />
                        <text x="248" y="77" fontSize="7" fill="#22c55e">Fechei mais! 🎉</text>
                    </svg>
                </div>
            </div>

            {/* Cards de perfil — ícone grande no mobile, horizontal no desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {profiles.map((p) => (
                    <div
                        key={p.title}
                        className="rounded-2xl bg-card border border-border/50 hover:border-primary/40 hover:scale-[1.02] transition-all duration-200 overflow-hidden"
                    >
                        {/* Ícone grande — destaque mobile */}
                        <div className="w-full flex items-center justify-center py-8 sm:py-6 bg-primary/8 border-b border-border/40">
                            <div className="w-20 h-20 sm:w-16 sm:h-16 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-5xl sm:text-4xl">
                                {p.icon}
                            </div>
                        </div>

                        {/* Texto */}
                        <div className="p-5 text-center sm:text-left">
                            <h3 className="font-bold text-base text-primary mb-2">{p.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    </section>
);

export default ForWhoSection;