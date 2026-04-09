const problems = [
    "Demora na resposta e o lead esfria antes de você agir",
    "Atendimento desorganizado sem histórico de cada contato",
    "Falta de personalização — trata todo lead do mesmo jeito",
    "Limitação no WhatsApp sem integração com o funil",
    "Não acompanha métricas e não sabe o que está funcionando",
    "Falta de processos claros para o time seguir todo dia",
];

const FunnelSVG = () => (
    <svg
        viewBox="0 0 260 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[220px] sm:max-w-[280px] md:max-w-[320px] mx-auto"
    >
        <defs>
            <linearGradient id="funnelGrad" x1="130" y1="54" x2="130" y2="186" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
        </defs>

        <text x="20" y="38" fontSize="32" fill="#22c55e" opacity="0.85" fontWeight="bold">$</text>
        <text x="100" y="28" fontSize="38" fill="#22c55e" fontWeight="bold">$</text>
        <text x="185" y="38" fontSize="32" fill="#22c55e" opacity="0.85" fontWeight="bold">$</text>

        <path d="M10 54 L250 54 L170 186 L90 186 Z" fill="#166534" />
        <path d="M10 54 L250 54 L170 186 L90 186 Z" fill="url(#funnelGrad)" opacity="0.4" />
        <path d="M90 186 L170 186 L152 240 L108 240 Z" fill="#15803d" />
        <path d="M108 240 L152 240 L140 268 L120 268 Z" fill="#16a34a" />

        <line x1="38" y1="108" x2="222" y2="108" stroke="#22c55e" strokeWidth="1.2" opacity="0.35" />
        <line x1="58" y1="154" x2="202" y2="154" stroke="#22c55e" strokeWidth="1.2" opacity="0.35" />

        <circle cx="130" cy="306" r="32" fill="#166534" stroke="#22c55e" strokeWidth="2" opacity="0.95" />
        <circle cx="119" cy="300" r="4" fill="#22c55e" />
        <circle cx="141" cy="300" r="4" fill="#22c55e" />
        <path d="M113 292 Q119 288 125 292" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M135 292 Q141 288 147 292" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M117 316 Q130 308 143 316" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
);

const SabotageSection = () => (
    <section className="py-16 sm:py-24 px-4 overflow-hidden">
        <div className="max-w-5xl mx-auto">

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

            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

                {/* Lista — sempre primeiro no mobile, esquerda no desktop */}
                <div className="flex-1 w-full order-1">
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


                </div>


                <div className="w-full md:w-[340px] md:shrink-0 order-2 flex flex-col items-center gap-3">
                    <FunnelSVG />
                    <p className="text-xs text-muted-foreground/60 italic text-center max-w-[200px]">
                        Dinheiro entrando, mas escapando pelo funil quebrado
                    </p>
                </div>

            </div>
        </div>
    </section>
);

export default SabotageSection;