import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import ProblemSection from "@/components/ProblemSection";
import ComparisonSection from "@/components/ComparisonSection";
import FeaturesSection from "@/components/FeaturesSection";
import FaqSection from "@/components/FaqSection";
import Forwhosection from "@/components/Forwhosection";
import Featuresstrategicsection from "@/components/Featuresstrategicsection";
import ShowcaseSection from "@/components/Showcasesection";
import PhoneFeatureSection from "@/components/Phonefeaturesection";
import KelmorLogo from "@/components/KelmorLogo";

const Index = () => (
  <div className="min-h-screen">
    <style>{`
      .ann-bar {
        background: #1452B0;
        padding: 9px 20px;
        text-align: center;
        position: fixed;
        top: 0; left: 0; right: 0;
        z-index: 51;
        line-height: 1.3;
      }
      .ann-bar span {
        font-size: 12px;
        font-weight: 700;
        color: rgba(255,255,255,0.85);
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .ann-bar strong { color: #fff; }
      @media (max-width: 500px) { .ann-bar { display: none; } }

      .kelmor-footer-links a {
        color: rgba(255,255,255,0.35);
        text-decoration: none;
        font-size: 13px;
        transition: color 0.2s;
      }
      .kelmor-footer-links a:hover { color: rgba(255,255,255,0.7); }
    `}</style>

    <div className="ann-bar">
      <span>Tecnologia feita para corretor brasileiro — <strong>Organize. Converta. Feche.</strong></span>
    </div>

    <Navbar />
    <HeroSection />
    <ProductsSection />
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
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", margin: 0, textAlign: "center" }}>
            O sistema feito do zero para corretores e imobiliárias brasileiras.
          </p>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginBottom: 24 }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", margin: 0 }}>
            © 2026 Kelmor. Todos os direitos reservados.
          </p>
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

export default Index;
