import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { fronts } from "./content";

const BuildSection = () => (
  <section id="frentes" className="bg-white py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading label="O QUE PODEMOS CONSTRUIR" title="Da automação de uma tarefa a um produto inteiro.">
        <p>
          O caminho depende do que o seu negócio precisa agora. Estas são as frentes da Kelmor — nomeadas pelo que entregam,
          não pela tecnologia.
        </p>
      </SectionHeading>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-h-line bg-h-line sm:grid-cols-2 lg:grid-cols-4">
        {fronts.map((f, i) => (
          <Reveal as="li" key={f.title} delay={(i % 4) * 80} className="bg-white">
            <div className="flex h-full flex-col p-6">
              <span className="font-term text-[12px] text-h-blue">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-editorial text-[20px] font-semibold leading-tight text-h-ink">{f.title}</h3>
              <p className="mb-5 mt-3 text-[14px] leading-relaxed text-h-soft">{f.desc}</p>
              <p className="mt-auto border-t border-h-line pt-4 text-[13px] leading-snug text-h-soft">
                <strong className="font-semibold text-h-ink">Ideal para:</strong> {f.ideal}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default BuildSection;
