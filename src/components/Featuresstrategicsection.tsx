"use client";

import { useEffect, useRef } from "react";

const features = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 3H15M12 3V6M7 6H17C18.1 6 19 6.9 19 8V16C19 17.1 18.1 18 17 18H7C5.9 18 5 17.1 5 16V8C5 6.9 5.9 6 7 6Z" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="9" cy="11" r="1.2" fill="#93c5fd" />
                <circle cx="15" cy="11" r="1.2" fill="#93c5fd" />
                <path d="M9 15H15" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M2 10H5M19 10H22" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        title: "Pipeline Inteligente",
        description: "Visualize cada lead no funil certo. Arraste e organize facilmente.",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="#93c5fd" strokeWidth="1.5" />
                <path d="M9.5 9.5L11 12L13.5 7.5L15 12L16.5 9.5" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: "Gestão de Visitas",
        description: "Agende e acompanhe visitas com total controle.",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="#93c5fd" strokeWidth="1.5" />
                <path d="M12 7V12L15.5 14" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        title: "Atendimento no Tempo Certo",
        description: "Nunca perca um follow-up com lembretes automáticos.",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 20L8 14L12 17L16 10L20 13" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 6H20V8" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 6L16 10" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        title: "Relatórios e Comissões",
        description: "Controle financeiro e comissões em tempo real.",
    },
];

export default function FeaturesStrategicSection() {
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("strat-anim-in");
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (headerRef.current) observer.observe(headerRef.current);
        cardsRef.current.forEach((c) => c && observer.observe(c));

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700&display=swap');

                .strat-root {
                    padding-bottom: 0;
                }

                .strat-robot-wrap {
                    display: flex;
                    justify-content: center;
                    position: relative;
                    z-index: 20;
                    margin-bottom: -35px;
                }

                .strat-robot-circle {
                    width: 90px;
                    height: 90px;
                    background: #060a14;
                    border: 1.5px solid rgba(37,99,235,0.4);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 24px rgba(37,99,235,0.2);
                }

                .strat-banner {
                    background: linear-gradient(160deg, #0d2a6e 0%, #163e9e 50%, #0d2a6e 100%);
                    padding: 60px 20px 110px;
                    text-align: center;
                    margin-bottom: 0;
                }

                .strat-badge {
                    display: inline-block;
                    background: rgba(255,255,255,0.10);
                    border: 1px solid rgba(255,255,255,0.22);
                    border-radius: 999px;
                    padding: 10px 22px;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.12em;
                    color: #93c5fd;
                    margin-bottom: 16px;
                }

                .strat-title {
                    font-family: 'Syne', sans-serif;
                    font-size: clamp(24px, 5vw, 32px);
                    font-weight: 700;
                    line-height: 1.3;
                    max-width: 700px;
                    margin: 0 auto;
                    color: white;
                }

                .strat-title span {
                    color: #93c5fd;
                }

                .strat-header {
                    opacity: 0;
                    transform: translateY(20px);
                    transition: 0.6s ease;
                }

                .strat-header.strat-anim-in {
                    opacity: 1;
                    transform: translateY(0);
                }

                .strat-cards-outer {
                    max-width: 1100px;
                    margin: -80px auto 0;
                    padding: 0 20px 80px;
                }

                .strat-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 18px;
                }

                @media (max-width: 1024px) {
                    .strat-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                /* ── MOBILE ── */
                @media (max-width: 600px) {
                    .strat-grid {
                        grid-template-columns: 1fr;
                        gap: 16px;
                    }

                    .strat-cards-outer {
                        padding: 0 32px 60px;
                    }

                    .strat-card {
                        padding: 40px 28px !important;
                    }

                    .strat-icon-box {
                        width: 68px !important;
                        height: 68px !important;
                        border-radius: 18px !important;
                        margin-bottom: 24px !important;
                    }

                    .strat-icon-box svg {
                        width: 34px !important;
                        height: 34px !important;
                    }

                    .strat-card-title {
                        font-size: 18px !important;
                        margin-bottom: 12px !important;
                    }

                    .strat-card-desc {
                        font-size: 15px !important;
                        line-height: 1.7 !important;
                        color: rgba(255,255,255,0.7) !important;
                    }
                }

                .strat-card {
                    background: rgba(10, 22, 40, 0.7);
                    backdrop-filter: blur(6px);
                    border: 1px solid rgba(37,99,235,0.2);
                    border-radius: 16px;
                    padding: 28px 20px;
                    text-align: center;
                    transition: 0.3s ease;
                    opacity: 0;
                    transform: translateY(20px);
                }

                .strat-card.strat-anim-in {
                    opacity: 1;
                    transform: translateY(0);
                }

                .strat-card:hover {
                    transform: translateY(-6px) scale(1.02);
                    border-color: rgba(37,99,235,0.45);
                    box-shadow: 0 0 24px rgba(37,99,235,0.12);
                }

                .strat-icon-box {
                    width: 50px;
                    height: 50px;
                    margin: 0 auto 16px;
                    background: rgba(37,99,235,0.1);
                    border: 1px solid rgba(37,99,235,0.25);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .strat-card-title {
                    font-family: 'Syne', sans-serif;
                    font-size: 15px;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 8px;
                }

                .strat-card-desc {
                    font-size: 13.5px;
                    color: rgba(255,255,255,0.6);
                    line-height: 1.6;
                }
            `}</style>

            <section className="strat-root">

                {/* ROBÔ */}
                <div className="strat-robot-wrap">
                    <div className="strat-robot-circle">
                        <svg width="44" height="44" viewBox="0 0 34 34" fill="none">
                            <rect x="8" y="12" width="18" height="13" rx="3" stroke="#93c5fd" strokeWidth="1.5" />
                            <rect x="12" y="8" width="10" height="5" rx="2" stroke="#93c5fd" strokeWidth="1.4" />
                            <line x1="17" y1="8" x2="17" y2="6" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
                            <circle cx="17" cy="5" r="1.4" fill="#93c5fd" />
                            <circle cx="13" cy="19" r="1.8" fill="#93c5fd" />
                            <circle cx="21" cy="19" r="1.8" fill="#93c5fd" />
                            <path d="M13 24H21" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                </div>

                {/* BANNER */}
                <div className="strat-banner">
                    <div ref={headerRef} className="strat-header">
                        <div className="strat-badge">Funcionalidades Estratégicas</div>

                        <h2 className="strat-title">
                            Transforme sua gestão em uma{" "}
                            <span>máquina de fechar negócios</span>
                        </h2>
                    </div>
                </div>

                {/* CARDS */}
                <div className="strat-cards-outer">
                    <div className="strat-grid">
                        {features.map((f, i) => (
                            <div
                                key={i}
                                className="strat-card"
                                ref={(el) => (cardsRef.current[i] = el)}
                                style={{ transitionDelay: `${i * 0.1}s` }}
                            >
                                <div className="strat-icon-box">{f.icon}</div>
                                <h3 className="strat-card-title">{f.title}</h3>
                                <p className="strat-card-desc">{f.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </section>
        </>
    );
}