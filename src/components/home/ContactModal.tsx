import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { interesses, type Interesse } from "./content";

type Props = { open: boolean; initialInteresse?: Interesse; onClose: () => void };

type Form = { nome: string; whatsapp: string; email: string; interesse: Interesse | "" };
const empty: Form = { nome: "", whatsapp: "", email: "", interesse: "" };

const maskPhone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

const inputCls =
  "w-full rounded-xl border border-h-line bg-white px-4 py-3 text-[15px] text-h-ink outline-none transition-shadow placeholder:text-h-muted/70 focus:border-h-blue focus:ring-4 focus:ring-h-blue/10";

const ContactModal = ({ open, initialInteresse, onClose }: Props) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<Form>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const firstInput = useRef<HTMLInputElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setStatus("idle");
    setForm({ ...empty, interesse: initialInteresse ?? "" });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => firstInput.current?.focus(), 60);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, initialInteresse]);

  if (!open) return null;

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: k === "whatsapp" ? maskPhone(e.target.value) : e.target.value }));

  const step1Ok =
    form.nome.trim().length >= 2 &&
    form.whatsapp.replace(/\D/g, "").length >= 10 &&
    /^\S+@\S+\.\S+$/.test(form.email.trim());

  const submit = async () => {
    if (!form.interesse) return;
    setStatus("sending");
    try {
      // o cliente do Supabase é grande: só baixa quando alguém envia o formulário
      const { supabase } = await import("@/lib/supabaseClient");
      const { error } = await supabase.from("leads").insert([
        { nome: form.nome.trim(), whatsapp: form.whatsapp.trim(), email: form.email.trim(), cargo: form.interesse },
      ]);
      setStatus(error ? "error" : "sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-h-deep/60 backdrop-blur-sm duration-300 animate-in fade-in motion-reduce:animate-none sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contato-titulo"
        className="relative max-h-[92dvh] duration-500 animate-in fade-in slide-in-from-bottom-8 zoom-in-95 motion-reduce:animate-none w-full overflow-y-auto rounded-t-[28px] bg-h-paper p-6 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.45)] sm:max-w-[480px] sm:rounded-[28px] sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/[0.05] text-h-soft transition-colors hover:bg-black/10"
        >
          <X className="h-4 w-4" />
        </button>

        {status === "sent" ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-h-ok/10 text-h-ok">
              <Check className="h-7 w-7" strokeWidth={2.6} />
            </span>
            <h2 id="contato-titulo" className="mt-5 font-editorial text-[26px] font-semibold text-h-ink">
              Recebemos seu contato!
            </h2>
            <p className="mt-2 text-[15px] text-h-soft">
              Vamos falar com você pelo WhatsApp <strong className="text-h-ink">{form.whatsapp}</strong>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full rounded-full bg-h-ink py-3.5 text-[15px] font-semibold text-white"
            >
              Fechar
            </button>
          </div>
        ) : (
          <>
            <p className="font-term text-[11px] text-h-muted">// vamos conversar · passo {step} de 2</p>
            <h2 id="contato-titulo" className="mt-2 pr-10 font-editorial text-[26px] font-semibold leading-tight text-h-ink">
              {step === 1 ? "Como falamos com você?" : "O que você precisa?"}
            </h2>
            <div className="mt-4 flex gap-1.5" aria-hidden>
              <span className="h-1 flex-1 rounded-full bg-h-blue" />
              <span className={`h-1 flex-1 rounded-full transition-colors ${step === 2 ? "bg-h-blue" : "bg-h-ink/10"}`} />
            </div>

            {step === 1 ? (
              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step1Ok) setStep(2);
                }}
              >
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-medium text-h-soft">Nome</span>
                  <input ref={firstInput} className={inputCls} autoComplete="name" placeholder="Seu nome" value={form.nome} onChange={set("nome")} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-medium text-h-soft">WhatsApp</span>
                  <input
                    className={inputCls}
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="(00) 00000-0000"
                    value={form.whatsapp}
                    onChange={set("whatsapp")}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-medium text-h-soft">E-mail</span>
                  <input
                    className={inputCls}
                    type="email"
                    autoComplete="email"
                    placeholder="voce@empresa.com.br"
                    value={form.email}
                    onChange={set("email")}
                  />
                </label>
                <button
                  type="submit"
                  disabled={!step1Ok}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-h-blue py-3.5 text-[15px] font-semibold text-white transition-[background-color,opacity] hover:bg-h-bluehover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="mt-6">
                <div role="radiogroup" aria-label="Interesse" className="grid grid-cols-2 gap-2.5">
                  {interesses.map(({ valor, icon: Icon }) => {
                    const selected = form.interesse === valor;
                    return (
                      <button
                        key={valor}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setForm((f) => ({ ...f, interesse: valor }))}
                        className={`flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-all ${
                          selected ? "border-h-blue bg-white ring-4 ring-h-blue/10" : "border-h-line bg-white/60 hover:bg-white"
                        }`}
                      >
                        <Icon className={`h-[18px] w-[18px] ${selected ? "text-h-blue" : "text-h-muted"}`} strokeWidth={1.8} />
                        <span className={`text-[13.5px] font-semibold leading-tight ${selected ? "text-h-blue" : "text-h-ink"}`}>{valor}</span>
                      </button>
                    );
                  })}
                </div>

                {status === "error" && (
                  <p role="alert" className="mt-4 rounded-xl bg-h-warnsoft px-4 py-3 text-[13.5px] text-[#9a4a14]">
                    Não foi possível enviar agora. Tente de novo em instantes.
                  </p>
                )}

                <button
                  type="button"
                  onClick={submit}
                  disabled={!form.interesse || status === "sending"}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-h-blue py-3.5 text-[15px] font-semibold text-white transition-[background-color,opacity] hover:bg-h-bluehover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {status === "sending" ? "Enviando…" : "Enviar"}
                  {status !== "sending" && <ArrowRight className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 py-2.5 text-[14px] text-h-muted hover:text-h-ink"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Voltar
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
