import { useEffect } from "react";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeHero from "@/components/home/HomeHero";
import RetrabalhoSection from "@/components/home/RetrabalhoSection";
import OffersSection from "@/components/home/OffersSection";
import AgentsSection from "@/components/home/AgentsSection";
import GovernanceSection from "@/components/home/GovernanceSection";
import ProcessSection from "@/components/home/ProcessSection";
import { ForWhoSection, WhySection } from "@/components/home/WhySection";
import { ProofStrip } from "@/components/home/ProofSection";
import DiagnosticoSection from "@/components/home/DiagnosticoSection";
import { FinalCta, HomeFooter } from "@/components/home/HomeFooter";
import { WhatsAppFab } from "@/components/home/ContactLink";

/**
 * Home institucional da Kelmor (software, automações e IA).
 * A antiga landing de CRM para imobiliárias agora vive em /imobiliarias.
 */
const HomePage = () => {
  useEffect(() => {
    document.title = "Kelmor — Automação, agentes de IA e software sob medida para PMEs | Goiás e todo o Brasil";
  }, []);

  // Quem chega por /#secao (ex.: rodapé das páginas de produto): a seção só existe depois que o React monta.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div className="home min-h-screen">
      <HomeNavbar />
      <main>
        <HomeHero />
        <ProofStrip />
        <RetrabalhoSection />
        <OffersSection />
        <AgentsSection />
        <GovernanceSection />
        <WhySection />
        <ProcessSection />
        <ForWhoSection />
        <DiagnosticoSection />
        <FinalCta />
      </main>
      <HomeFooter />
      <WhatsAppFab />
    </div>
  );
};

export default HomePage;
