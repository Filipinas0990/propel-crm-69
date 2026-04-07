import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ComparisonSection from "@/components/ComparisonSection";
import FeaturesSection from "@/components/FeaturesSection";
import PricingSection from "@/components/PricingSection";
import SupportSection from "@/components/SupportSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <TestimonialsSection />
    <ComparisonSection />
    <FeaturesSection />
    <PricingSection />
    <SupportSection />
    <CtaSection />
    <FaqSection />
    <footer className="border-t border-border/50 py-8 text-center text-xs text-muted-foreground">
      © 2026 ImovelPro. Todos os direitos reservados.
    </footer>
  </div>
);

export default Index;
