import { useEffect } from "react";
import { prefersReducedMotion } from "./hooks";

// Abertura da home: o "k" da Kelmor (public/kelmor.png) se monta sobre o azul da marca,
// a pergunta aparece palavra por palavra e a cortina azul sobe revelando o site.
// A coreografia está no CSS (classes .ki-* em src/index.css); aqui só controlamos o tempo.
const FINISH_AT = 3200; // ms: quando a cortina começa a subir (dá tempo de ler a pergunta)
export const INTRO_EXIT_MS = 850;

// A pergunta: a segunda linha ganha destaque em azul claro.
const QUESTION = ["Quem responde o seu cliente", "às 3 da manhã?"];

const PAPER = "#f5f4ef";
const INK = "#0b1324";
const WORD = "kelmor";

// Toca a cada carregamento do site (inclusive F5), mas não de novo quando a pessoa navega
// para outra página e volta para a home sem recarregar.
let playedThisLoad = false;

/** Nunca toca para quem pediu menos movimento ou chegou por um link #âncora. */
export const shouldPlayIntro = () => {
  if (typeof window === "undefined" || playedThisLoad || prefersReducedMotion() || window.location.hash) return false;
  return true;
};

type Props = {
  leaving: boolean;
  /** Abertura terminou (ou a pessoa pulou): hora de montar o site por baixo e subir a cortina. */
  onFinish: () => void;
  /** A cortina saiu da tela: pode desmontar a abertura. */
  onGone: () => void;
};

const HomeIntro = ({ leaving, onFinish, onGone }: Props) => {
  useEffect(() => {
    playedThisLoad = true;
  }, []);

  // Fim da abertura; clique ou qualquer tecla adianta.
  useEffect(() => {
    if (leaving) return;
    const t = window.setTimeout(onFinish, FINISH_AT);
    window.addEventListener("keydown", onFinish);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onFinish);
    };
  }, [leaving, onFinish]);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(onGone, INTRO_EXIT_MS);
    return () => window.clearTimeout(t);
  }, [leaving, onGone]);

  let wordIndex = 0;

  return (
    <div
      role="status"
      aria-label={`Kelmor. ${QUESTION.join(" ")}`}
      onClick={leaving ? undefined : onFinish}
      className={`ki-curtain fixed inset-0 z-[100] grid place-items-center overflow-hidden px-4 ${leaving ? "is-leaving pointer-events-none" : ""}`}
    >
      <div aria-hidden className="dots-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,#000_20%,transparent_75%)]" />

      <div aria-hidden className="ki-stage relative flex flex-col items-center text-center">
        {/* o "k": haste sobe, braços saem de dentro dela, balão de conversa encaixa no recorte */}
        <svg viewBox="-12 -12 644 646" className="w-[72px] overflow-visible md:w-[88px]">
          <defs>
            <clipPath id="ki-arms-clip">
              <rect x="212" y="-20" width="460" height="680" />
            </clipPath>
          </defs>
          <rect className="ki-stem" x="0" y="0" width="219" height="622" fill={PAPER} />
          <g clipPath="url(#ki-arms-clip)">
            <path
              className="ki-arms"
              fill={PAPER}
              d="M217 316 L326 145 H573 L449 318 H398 Q367 318 367 349 V459 Q367 490 398 490 H479 L573 622 H326 L217 448 Z"
            />
          </g>
          <circle className="ki-ping" cx="452" cy="404" r="80" fill="none" stroke={PAPER} strokeWidth="5" />
          <path
            className="ki-bubble"
            fill={INK}
            d="M396 339 H505 L528 270 Q533 261 538 270 L563 339 L613 383 Q620 392 610 393 L516 390 V461 Q516 469 508 469 H396 Q388 469 388 461 V347 Q388 339 396 339 Z"
          />
        </svg>

        <p className="mt-4 text-[22px] font-bold leading-none tracking-[-0.03em] text-white/90 md:text-[24px]" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
          {WORD.split("").map((ch, i) => (
            <span key={i} className="ki-letter inline-block" style={{ "--i": i } as React.CSSProperties}>
              {ch}
            </span>
          ))}
        </p>

        {/* a pergunta: cada palavra sobe de dentro de uma máscara */}
        <h2 className="font-editorial mt-10 text-[clamp(2rem,5.4vw,3.6rem)] font-semibold leading-[1.06] text-white md:mt-12">
          {QUESTION.map((line, l) => (
            <span key={l} className={`block [text-wrap:balance] ${l === QUESTION.length - 1 ? "text-h-sky" : ""}`}>
              {line.split(" ").map((w, i) => (
                <span key={i}>
                  {i > 0 && " "}
                  <span className="ki-mask">
                    <span className="ki-word" style={{ "--i": wordIndex++ } as React.CSSProperties}>
                      {w}
                    </span>
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div className="mt-10 h-[2px] w-40 overflow-hidden rounded-full bg-white/15 md:mt-12">
          <div className="ki-bar h-full rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
};

export default HomeIntro;
