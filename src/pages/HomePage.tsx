import { useEffect } from "react";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeHero from "@/components/home/HomeHero";
import RetrabalhoSection from "@/components/home/RetrabalhoSection";
import OffersSection from "@/components/home/OffersSection";
import AgentsSection from "@/components/home/AgentsSection";
import GovernanceSection from "@/components/home/GovernanceSection";
import CasesSection from "@/components/home/CasesSection";
import BuildSection from "@/components/home/BuildSection";
import ProcessSection from "@/components/home/ProcessSection";
import { ForWhoSection, WhySection } from "@/components/home/WhySection";
import { ProofStrip, SocialProofSection } from "@/components/home/ProofSection";
import DiagnosticoSection from "@/components/home/DiagnosticoSection";
import HomeFaq from "@/components/home/HomeFaq";
import { FinalCta, HomeFooter } from "@/components/home/HomeFooter";
import { WhatsAppFab } from "@/components/home/ContactLink";
import { getIntro } from "@/components/home/hooks";

/**
 * Home institucional da Kelmor (software, automações e IA).
 * A antiga landing de CRM para imobiliárias agora vive em /imobiliarias.
 */
const HomePage = () => {
  // A abertura (index.html) cobre a tela enquanto o site monta por baixo, já com navbar e hero pausados.
  // Quando o site foi pintado, avisamos que a cortina pode subir assim que o tempo dela acabar.
  useEffect(() => {
    const intro = getIntro();
    if (!intro || intro.leaving) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => intro.appReady());
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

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
        <CasesSection />
        <BuildSection />
        <ProcessSection />
        <WhySection />
        <SocialProofSection />
        <ForWhoSection />
        <DiagnosticoSection />
        <HomeFaq />
        <FinalCta />
      </main>
      <HomeFooter />
      <WhatsAppFab />
    </div>
  );
};

export default HomePage;
