import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatBannerSection from "@/components/StatBannerSection";
import ProductsSection from "@/components/ProductsSection";
import ProblemSection from "@/components/ProblemSection";
import PainPitchSection from "@/components/PainPitchSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import FeaturesSection from "@/components/FeaturesSection";
import ComparisonSection from "@/components/ComparisonSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import KelmorLogo from "@/components/KelmorLogo";

const footerLinks = {
  Produtos: [
    { label: "kelmor Gestão",      href: "/gestao" },
    { label: "kelmor IA",          href: "/ia" },
    { label: "kelmor Chat",        href: "/whatsapp" },
    { label: "kelmor Sites",       href: "/sites" },
    { label: "Sistema de atendimento", href: "/speedchat" },
  ],
  Empresa: [
    { label: "FAQ",        href: "#faq" },
    { label: "Contato",    href: "#cta" },
    { label: "Privacidade",href: "/privacidade" },
    { label: "Termos",     href: "/termos" },
  ],
};

const Index = () => {
  useEffect(() => {
    document.title = "Kelmor para Imobiliárias — CRM com WhatsApp e IA";
  }, []);

  return (
  <div className="min-h-screen bg-white">
    <Navbar />
    <HeroSection />
    <StatBannerSection />
    <ComparisonSection />
    <CapabilitiesSection />
    <ProductsSection />
    <ProblemSection />
    <FeaturesSection />
    <PainPitchSection />
    <TestimonialsSection />
    <FaqSection />
    <CtaSection />

    <footer className="relative py-16" style={{ background: "#05091a" }}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <KelmorLogo variant="light" size={20} />
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)", maxWidth: 320 }}>
              Tecnologia para empresas que querem crescer com método, no seu ritmo.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>{title}</p>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm transition-colors" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                    >{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>© {new Date().getFullYear()} kelmor. Todos os direitos reservados.</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Feito no Brasil 🇧🇷</p>
        </div>
      </div>
    </footer>
  </div>
  );
};

export default Index;
