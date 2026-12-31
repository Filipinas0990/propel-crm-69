import { useCallback, useEffect, useState } from "react";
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
import ContactModal from "@/components/home/ContactModal";
import { WhatsAppFab } from "@/components/home/ContactLink";
import { OpenFormContext } from "@/components/home/contact";
import type { Interesse } from "@/components/home/content";
import { getIntro } from "@/components/home/hooks";

/**
 * Home institucional da Kelmor (software, automações e IA).
 * A antiga landing de CRM para imobiliárias agora vive em /imobiliarias.
 */
const HomePage = () => {
  const [contact, setContact] = useState<{ open: boolean; interesse?: Interesse }>({ open: false });
  const openContact = useCallback((interesse?: Interesse) => setContact({ open: true, interesse }), []);
  const closeContact = useCallback(() => setContact((c) => ({ ...c, open: false })), []);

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

  return (
    <OpenFormContext.Provider value={openContact}>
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
        <ContactModal open={contact.open} initialInteresse={contact.interesse} onClose={closeContact} />
      </div>
    </OpenFormContext.Provider>
  );
};

export default HomePage;
