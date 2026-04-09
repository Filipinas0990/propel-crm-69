import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ComparisonSection from "@/components/ComparisonSection";
import FeaturesSection from "@/components/FeaturesSection";
import PricingSection from "@/components/PricingSection";
import SupportSection from "@/components/SupportSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import Sabotagesection from "@/components/Sabotagesection";
import Forwhosection from "@/components/Forwhosection";
import Featuresstrategicsection from "@/components/Featuresstrategicsection";
import ShowcaseSection from "@/components/Showcasesection";
import PhoneFeatureSection from "@/components/Phonefeaturesection";
const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <Featuresstrategicsection />
    <Sabotagesection />
    <ComparisonSection />
    <ShowcaseSection />




    <FeaturesSection />

    {/*<SupportSection />/*}
    {/* <CtaSection /> */}
    <Forwhosection />
    <PhoneFeatureSection />

    {/* <TestimonialsSection /> */}
    <FaqSection />
    <footer className="border-t border-border/50 py-8 text-center text-xs text-muted-foreground">
      © 2026 Kelmor. Todos os direitos reservados.
    </footer>
  </div>
);

export default Index;
