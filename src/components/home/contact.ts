import type { Offer } from "./content";

/**
 * Número de WhatsApp da Kelmor: DDI + DDD + número, só dígitos (ex.: "55" + "64" + "9XXXXXXXX").
 * Todos os botões do site usam este número.
 */
export const WHATSAPP_NUMBER = "5564993307382";

/** Uma mensagem por origem do clique: a primeira mensagem da conversa diz de onde ela veio. */
export type Contact = { message: string };

const offerContacts: Record<Offer["id"], Contact> = {
  diagnostico: {
    message: "Oi! Quero pedir meu diagnóstico gratuito da Kelmor. Minha empresa é [nome] e a tarefa que mais consome meu time é [tarefa].",
  },
  presenca: {
    message: "Oi! Quero a Presença Digital Express (Google + Instagram em 48h). Minha empresa é [nome].",
  },
  reativacao: {
    message: "Oi! Quero a Reativação de Base para chamar de volta quem pediu orçamento e não fechou. Minha empresa é [nome].",
  },
  volta: {
    message: "Oi! Quero o Volta pra Casa (presença arrumada + reativação em 7 dias). Minha empresa é [nome].",
  },
  piloto: {
    message: "Oi! Quero saber do Piloto Kelmor (primeiro processo em 30 dias). O processo que mais consome meu time é [processo].",
  },
  projeto: {
    message: "Oi! Quero falar sobre um projeto sob medida. Minha ideia/necessidade é [resumo].",
  },
  acompanha: {
    message: "Oi! Quero saber do Kelmor Acompanha (mensalidade com relatório). Hoje eu já tenho rodando [agente/sistema].",
  },
};

export const contacts = {
  ...offerContacts,
  final: { message: "Oi! A tarefa que eu quero tirar do caminho do meu time é [tarefa]." },
  fixo: { message: "Oi! Vim pelo site da Kelmor e quero saber como vocês podem ajudar minha empresa." },
};

export const agentContact = (agent: string): Contact => ({
  message: `Oi! Vi o ${agent} no site e quero saber como ele entraria na minha empresa.`,
});

/** Páginas de produto: uma mensagem por página, para saber de qual anúncio veio a conversa. */
export const siteMessages = {
  crm: "Oi! Vim pela página do Kelmor CRM e quero conhecer o sistema. Minha empresa é [nome].",
  financas: "Oi! Vim pela página do Kelmor Finanças e quero começar a usar.",
  financasEmpresas: "Oi! Vim pela página do Kelmor Finanças para Empresas e quero conhecer o sistema. Minha empresa é [nome].",
  conciliador: "Oi! Vim pela página do Kelmor Conciliador e quero saber como ele funcionaria na minha empresa. Hoje eu uso o sistema [nome] e o banco [banco].",
  imobiliarias: "Oi! Vim pela página do CRM para imobiliárias da Kelmor e quero uma demonstração.",
  ia: "Oi! Vim pela página do kelmor IA e quero uma demonstração.",
  chat: "Oi! Vim pela página do kelmor Chat e quero uma demonstração.",
} as const;

export const whatsappUrl = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const openWhatsApp = (message: string) => {
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
};
