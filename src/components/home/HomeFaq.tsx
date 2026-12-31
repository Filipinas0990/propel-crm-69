import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal, { SplitText } from "./Reveal";
import { faqs } from "./content";

type Props = { items?: { q: string; a: string }[]; intro?: string };

const HomeFaq = ({ items = faqs, intro = "O que costumam nos perguntar antes da primeira conversa." }: Props) => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <h2 className="font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] text-h-ink">
            <SplitText text="Perguntas frequentes" />
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-h-soft">{intro}</p>
        </Reveal>

        <Reveal delay={100}>
          <ul className="h-stagger border-t border-h-line">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} style={{ "--i": i } as React.CSSProperties} className="border-b border-h-line">
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[16.5px] font-semibold text-h-ink"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-1">{f.q}</span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          isOpen ? "bg-h-blue text-white" : "bg-h-ink/[0.05] text-h-muted group-hover:bg-h-ink/10"
                        }`}
                      >
                        <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`pb-5 pr-12 text-[15px] leading-relaxed text-h-soft transition-[opacity,transform] duration-500 ${
                          isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                        }`}
                      >
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default HomeFaq;
