import { Info } from "lucide-react";

const StatBannerSection = () => (
  <section className="relative py-24 md:py-32 bg-white overflow-hidden">
    <div className="mx-auto max-w-6xl px-6 text-center">
      <h2 className="font-display font-bold tracking-tight text-[#05091a] text-[1.9rem] sm:text-5xl md:text-7xl lg:text-[5rem] leading-[1.1] md:leading-[1.02]">
        <span style={{ color: "#ef5a4c" }}>63%</span> dos leads não
        <br />
        são atendidos a tempo
      </h2>

      <p className="mt-8 inline-flex items-center gap-2 text-[#2d3142]/70 text-base md:text-lg">
        <span className="italic">1 dia, 5 horas e 17 minutos</span> é o tempo médio de resposta
        <Info className="w-4 h-4 text-[#2d3142]/40" />
      </p>

      <div className="mt-16 grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {[
          "58% convertem fora do horário comercial",
          "97% abandonam o site sem converter",
        ].map((text) => (
          <div
            key={text}
            className="flex items-center gap-3 px-6 py-5 rounded-full border"
            style={{ background: "#fafaf7", borderColor: "rgba(5,9,26,0.06)" }}
          >
            <span
              className="grid place-items-center w-7 h-7 rounded-full shrink-0"
              style={{ background: "#fde68a" }}
            >
              <span className="text-[#92400e] font-bold text-sm">!</span>
            </span>
            <span className="text-sm font-semibold text-[#05091a] uppercase tracking-wide text-left">
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StatBannerSection;
