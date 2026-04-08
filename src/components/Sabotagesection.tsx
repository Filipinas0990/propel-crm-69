const problems = [
    "Demora na resposta e o lead esfria antes de você agir",
    "Atendimento desorganizado sem histórico de cada contato",
    "Falta de personalização — trata todo lead do mesmo jeito",
    "Limitação no WhatsApp sem integração com o funil",
    "Não acompanha métricas e não sabe o que está funcionando",
    "Falta de processos claros para o time seguir todo dia",
];

const FunnelSVG = () => (
    <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[200px] sm:max-w-[240px] mx-auto">
        {/* Cifrões */}
        <text x="28" y="32" fontSize="22" fill="#22c55e" opacity="0.9">$</text>
        <text x="90" y="24" fontSize="26" fill="#22c55e">$</text>
        <text x="155" y="32" fontSize="22" fill="#22c55e" opacity="0.9">$</text>

        {/* Funil — corpo */}
        <path d="M20 44 L200 44 L140 160 L80 160 Z" fill="#166534" opacity="0.8" />
        {/* Funil — meio */}
        <path d="M80 160 L140 160 L125 210 L95 210 Z" fill="#15803d" opacity="0.9" />
        {/* Funil — gargalo */}
        <path d="M95 210 L125 210 L115 230 L105 230 Z" fill="#16a34a" />

        {/* Separadores internos */}
        <line x1="50" y1="90" x2="170" y2="90" stroke="#22c55e" strokeWidth="1" opacity="0.3" />
        <line x1="65" y1="128" x2="155" y2="128" stroke="#22c55e" strokeWidth="1" opacity="0.3" />

        {/* Bolinha triste */}
        <circle cx="110" cy="254" r="22" fill="#166534" stroke="#22c55e" strokeWidth="1.5" opacity="0.9" />
        {/* Olhos */}
        <circle cx="103" cy="250" r="2.5" fill="#22c55e" />
        <circle cx="117" cy="250" r="2.5" fill="#22c55e" />
        {/* Boca triste */}
        <path d="M103 261 Q110 256 117 261" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
);

const SabotageSection = () => (
    <section className="py-16 sm:py-24 px-4 overflow-hidden">
        <div className="max-w-5xl mx-auto">

            {/* Cabeçalho centralizado */}
            <div className="text-center mb-10 sm:mb-14">
                <span className="section-badge mb-6">ATENÇÃO</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 leading-tight">
                    Não deixe seu atendimento{" "}
                    <span className="text-destructive">sabotar</span> suas vendas
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
                    Um atendimento ineficiente pode estar afastando seus clientes e reduzindo seus resultados todos os dias — sem você perceber.
                </p>
            </div>

            {/* Layout: lista + funil */}
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

                {/* Lista de problemas */}
                <div className="flex-1 w-full">
                    <ul className="space-y-3 sm:space-y-4">
                        {problems.map((item, i) => (
                            <li
                                key={i}
                                className="flex gap-3 items-start p-3 sm:p-4 rounded-xl bg-card border border-destructive/15 hover:border-destructive/35 transition-colors"
                            >
                                <div className="w-6 h-6 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center shrink-0 mt-0.5">
                                    <span className="text-destructive text-[10px] font-black">✕</span>
                                </div>
                                <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>

                    {/* CTA de ancoragem */}
                    <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
                        <p className="text-sm text-muted-foreground mb-3">
                            O Kelmor resolve cada um desses problemas.{" "}
                            <span className="text-primary font-semibold">Hoje mesmo.</span>
                        </p>
                        <a
                            href="#preco"
                            className="inline-block py-2.5 px-6 rounded-lg bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wide hover:opacity-90 active:scale-95 transition-all"
                        >
                            Ver solução →
                        </a>
                    </div>
                </div>

                {/* Funil ilustrativo */}
                <div className="w-full md:w-auto md:shrink-0 flex flex-col items-center gap-4">
                    <FunnelSVG />
                    <div className="text-center">
                        <p className="text-xs text-muted-foreground/60 italic max-w-[180px]">
                            Dinheiro entrando, mas escapando pelo funil quebrado
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </section>
);

export default SabotageSection;