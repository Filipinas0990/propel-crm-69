import { ArrowRight } from "lucide-react";
import { openWhatsApp, siteMessages } from "@/components/home/contact";

const CtaSection = () => {

  return (
    <>
      <section id="cta" className="relative py-24 md:py-32 overflow-hidden" style={{ background: "#1452B0" }}>
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.18), transparent 40%)" }}
        />
        <div className="absolute inset-0 grid-bg-light opacity-20" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display font-bold text-4xl md:text-6xl text-white tracking-tight leading-[1.05]">
            Pronto para fechar
            <br /> mais negócios?
          </h2>
          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl mx-auto">
            Veja a kelmor funcionando no seu cenário. 30 minutos, sem compromisso.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => openWhatsApp(siteMessages.imobiliarias)}
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-white text-[#1452B0] transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.2)", border: "none", cursor: "pointer" }}
            >
              📅 Agendar demonstração gratuita
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

    </>
  );
};

export default CtaSection;
