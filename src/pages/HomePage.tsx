import { useCallback, useEffect, useState } from "react";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeHero from "@/components/home/HomeHero";
import RetrabalhoSection from "@/components/home/RetrabalhoSection";
import CasesSection from "@/components/home/CasesSection";
import BuildSection from "@/components/home/BuildSection";
import ProcessSection from "@/components/home/ProcessSection";
import { ForWhoSection, WhySection } from "@/components/home/WhySection";
import DiagnosticoSection from "@/components/home/DiagnosticoSection";
import HomeFaq from "@/components/home/HomeFaq";
import { FinalCta, HomeFooter } from "@/components/home/HomeFooter";
import ContactModal from "@/components/home/ContactModal";
import HomeIntro, { shouldPlayIntro } from "@/components/home/HomeIntro";
import type { Interesse } from "@/components/home/content";

type IntroPhase = "play" | "exit" | "off";

/**
 * Home institucional da Kelmor (software, automações e IA).
 * A antiga landing de CRM para imobiliárias agora vive em /imobiliarias.
 */
const HomePage = () => {
  const [contact, setContact] = useState<{ open: boolean; interesse?: Interesse }>({ open: false });
  const openContact = useCallback((interesse?: Interesse) => setContact({ open: true, interesse }), []);
  const openGeneral = useCallback(() => openContact(), [openContact]);
  const closeContact = useCallback(() => setContact((c) => ({ ...c, open: false })), []);

  // Abertura animada: o site só monta quando ela começa a sair, para as animações do hero tocarem à vista.
  const [intro, setIntro] = useState<IntroPhase>(() => (shouldPlayIntro() ? "play" : "off"));
  const finishIntro = useCallback(() => setIntro((p) => (p === "play" ? "exit" : p)), []);
  const removeIntro = useCallback(() => setIntro("off"), []);

  useEffect(() => {
    document.title = "Kelmor — Software, automações e IA sob medida";
  }, []);

  return (
    <div className="home min-h-screen">
      {intro !== "off" && <HomeIntro leaving={intro === "exit"} onFinish={finishIntro} onGone={removeIntro} />}
      {intro !== "play" && (
        <>
          <HomeNavbar onContact={openGeneral} />
          <main>
            <HomeHero onContact={openGeneral} />
            <RetrabalhoSection />
            <CasesSection onContact={openGeneral} />
            <BuildSection onContact={openContact} />
            <ProcessSection />
            <WhySection />
            <ForWhoSection />
            <DiagnosticoSection onContact={() => openContact("Diagnóstico gratuito")} />
            <HomeFaq />
            <FinalCta onContact={openGeneral} />
          </main>
          <HomeFooter onContact={openGeneral} />
          <ContactModal open={contact.open} initialInteresse={contact.interesse} onClose={closeContact} />
        </>
      )}
    </div>
  );
};

export default HomePage;
