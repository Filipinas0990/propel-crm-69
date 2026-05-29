import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import Featuresstrategicsection from "@/components/Featuresstrategicsection";
import ComparisonSection from "@/components/ComparisonSection";
import FeaturesSection from "@/components/FeaturesSection";
import ShowcaseSection from "@/components/Showcasesection";
import PhoneFeatureSection from "@/components/Phonefeaturesection";
import Forwhosection from "@/components/Forwhosection";
import FaqSection from "@/components/FaqSection";
import KelmorLogo from "@/components/KelmorLogo";

const GestaoPage = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <HeroSection />
    <ProblemSection />
    <Featuresstrategicsection />
    <ComparisonSection />
    <FeaturesSection />
    <ShowcaseSection />
    <PhoneFeatureSection />
    <Forwhosection />
    <FaqSection />
    <footer style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px 24px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginBottom: 36 }}>
          <KelmorLogo variant="light" size={26} />
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", margin: 0 }}>O sistema feito do zero para corretores e imobiliárias brasileiras.</p>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginBottom: 24 }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", margin: 0 }}>© 2026 Kelmor. Todos os direitos reservados.</p>
          <div className="kelmor-footer-links" style={{ display: "flex", gap: 24 }}>
            <a href="#">Política de Privacidade</a>
            <a href="#">Termos de Uso</a>
            <a href="#">Contato</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
);

export default GestaoPage;
