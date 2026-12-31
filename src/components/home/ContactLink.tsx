import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { contacts, useOpenForm, whatsappUrl, WHATSAPP_NUMBER, type Contact } from "./contact";

type LinkProps = { contact: Contact; className?: string; children: ReactNode; onClick?: () => void };

/** Botão de contato: abre o WhatsApp com a mensagem pronta ou, sem número configurado, o formulário. */
const ContactLink = ({ contact, className, children, onClick }: LinkProps) => {
  const openForm = useOpenForm();
  const url = whatsappUrl(contact.message);
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
    </a>
  ) : (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openForm(contact.interesse);
      }}
    >
      {children}
    </button>
  );
};

/** CTA principal da página: o texto é sempre o mesmo. */
export const MainCta = ({ light, contact = contacts.diagnostico, label = "Pedir meu diagnóstico gratuito" }: { light?: boolean; contact?: Contact; label?: string }) => (
  <ContactLink
    contact={contact}
    className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 ${
      light
        ? "bg-white text-h-ink hover:bg-h-paper hover:shadow-[0_0_0_8px_rgba(156,188,243,0.15)]"
        : "h-shine h-shine-auto bg-h-blue text-white shadow-[0_12px_28px_-10px_rgba(20,82,176,0.7)] hover:bg-h-bluehover"
    }`}
  >
    {label}
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </ContactLink>
);

/** Botão fixo no canto da tela. Só existe quando há número: ele promete WhatsApp, não formulário. */
export const WhatsAppFab = () =>
  WHATSAPP_NUMBER ? (
    <ContactLink
      contact={contacts.fixo}
      className="fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-h-deep px-4 text-[14px] font-semibold text-white shadow-[0_14px_32px_-10px_rgba(11,19,36,0.6)] ring-1 ring-white/15 transition-colors hover:bg-h-deep2 md:bottom-6 md:right-6 md:px-5"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      <span className="sr-only md:not-sr-only">WhatsApp</span>
    </ContactLink>
  ) : null;

export default ContactLink;
