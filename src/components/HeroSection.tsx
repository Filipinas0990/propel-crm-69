import { ArrowRight, Zap } from "lucide-react";
import { openWhatsApp, siteMessages } from "@/components/home/contact";

const HeroSection = () => {

  return (
    <>
      <section
        className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28"
        style={{
          background: "radial-gradient(ellipse 90% 70% at 50% 0%, #dbe7ff 0%, #eef3ff 35%, #ffffff 75%)",
        }}
      >
        {/* subtle grid */}
        <div className="absolute inset-0 grid-bg-light opacity-60 pointer-events-none" />

        {/* soft blobs */}
        <div className="orb" style={{ width: 520, height: 520, top: -180, left: "10%", background: "radial-gradient(circle, rgba(20,82,176,0.18), transparent 70%)" }} />
        <div className="orb" style={{ width: 460, height: 460, top: -140, right: "8%", background: "radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)" }} />

        <div className="relative mx-auto max-w-7xl px-6 text-center">

          {/* Brand mark */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <span
                className="grid place-items-center w-16 h-16 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #1452B0, #3b82f6)",
                  boxShadow: "0 20px 50px rgba(20,82,176,0.35), 0 0 0 8px rgba(20,82,176,0.06)",
                }}
              >
                <Zap className="w-7 h-7 text-white" strokeWidth={2.5} fill="white" />
              </span>
              <span
                className="absolute -right-2 -top-2 px-2 py-0.5 rounded-full bg-white text-[10px] font-semibold text-[#1452B0] border border-[#1452B0]/15"
                style={{ boxShadow: "0 2px 8px rgba(5,9,26,0.08)" }}
              >
                IA
              </span>
            </div>
          </div>

          <h1 className="font-display font-bold text-[#05091a] tracking-tight text-[1.9rem] sm:text-5xl md:text-7xl lg:text-[5.25rem] leading-[1.1] md:leading-[1.02]">
            Feche mais negócios com
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #1452B0, #3b82f6 60%, #6366f1)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              atendimento e IA no WhatsApp
            </span>
          </h1>

          <p className="mt-7 text-lg md:text-xl text-[#2d3142]/75 max-w-2xl mx-auto leading-relaxed">
            Plataforma feita para organizar leads, automatizar follow-up
            e nunca mais deixar um cliente esfriar.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => openWhatsApp(siteMessages.imobiliarias)}
              className="group inline-flex items-center gap-2 px-7 py-4 text-base font-semibold text-white rounded-full transition-all hover:scale-[1.02] hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, #1452B0, #2563eb)",
                boxShadow: "0 12px 40px rgba(20,82,176,0.4)",
                border: "none",
                cursor: "pointer",
              }}
            >
              Agendar demonstração
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

    </>
  );
};

export default HeroSection;
