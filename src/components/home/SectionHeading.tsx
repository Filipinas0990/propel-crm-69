import type { ReactNode } from "react";
import Reveal, { SplitText } from "./Reveal";

type Props = { label?: string; title: string; dark?: boolean; className?: string; children?: ReactNode };

/** Rótulo + título + texto de abertura de uma seção. */
const SectionHeading = ({ label, title, dark, className = "max-w-3xl", children }: Props) => (
  <Reveal className={className}>
    {label && (
      <p className={`mb-4 flex items-center gap-2 font-term text-[12px] tracking-[0.18em] ${dark ? "text-h-okdark" : "text-h-blue"}`}>
        <span aria-hidden className="h-px w-6 bg-current" />
        {label}
      </p>
    )}
    <h2 className={`font-editorial text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] ${dark ? "text-white" : "text-h-ink"}`}>
      <SplitText text={title} step={45} />
    </h2>
    {children && <div className={`mt-4 max-w-2xl text-[16.5px] leading-relaxed ${dark ? "text-white/70" : "text-h-soft"}`}>{children}</div>}
  </Reveal>
);

export default SectionHeading;
