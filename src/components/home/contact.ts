import { createContext, useContext } from "react";
import type { Interesse, Offer } from "./content";

/**
 * Número de WhatsApp da Kelmor: DDI + DDD + número, só dígitos (ex.: "55" + "64" + "9XXXXXXXX").
 * Vazio: os botões abrem o formulário (ContactModal) e o botão fixo não aparece.
 */
export const WHATSAPP_NUMBER: string = "5564993307382";

/** Uma mensagem por origem do clique: a primeira mensagem da conversa diz de onde ela veio. */
export type Contact = {
  message: string;
  /** Usado só enquanto não há número: já vem marcado no formulário. */
  interesse?: Interesse;
};

const offerContacts: Record<Offer["id"], Contact> = {
  diagnostico: {
    message: "Oi! Quero pedir meu diagnóstico gratuito da Kelmor. Minha empresa é [nome] e a tarefa que mais consome meu time é [tarefa].",
    interesse: "Diagnóstico gratuito",
  },
  presenca: {
    message: "Oi! Quero a Presença Digital Express (Google + Instagram em 48h). Minha empresa é [nome].",
    interesse: "Presença Digital Express",
  },
  reativacao: {
    message: "Oi! Quero a Reativação de Base para chamar de volta quem pediu orçamento e não fechou. Minha empresa é [nome].",
    interesse: "Reativação de Base",
  },
  volta: {
    message: "Oi! Quero o Volta pra Casa (presença arrumada + reativação em 7 dias). Minha empresa é [nome].",
    interesse: "Volta pra Casa",
  },
  piloto: {
    message: "Oi! Quero saber do Piloto Kelmor (primeiro processo em 30 dias). O processo que mais consome meu time é [processo].",
    interesse: "Piloto Kelmor",
  },
  projeto: {
    message: "Oi! Quero falar sobre um projeto sob medida. Minha ideia/necessidade é [resumo].",
    interesse: "Projeto sob medida",
  },
  acompanha: {
    message: "Oi! Quero saber do Kelmor Acompanha (mensalidade com relatório). Hoje eu já tenho rodando [agente/sistema].",
    interesse: "Kelmor Acompanha",
  },
};

export const contacts = {
  ...offerContacts,
  final: { message: "Oi! A tarefa que eu quero tirar do caminho do meu time é [tarefa]." } as Contact,
  fixo: { message: "Oi! Vim pelo site da Kelmor e quero saber como vocês podem ajudar minha empresa." } as Contact,
};

export const agentContact = (agent: string): Contact => ({
  message: `Oi! Vi o ${agent} no site e quero saber como ele entraria na minha empresa.`,
  interesse: "Piloto Kelmor",
});

export const productContact = (product: string): Contact => ({
  message: `Oi! Quero conhecer o ${product} da Kelmor para minha empresa.`,
  interesse: "Projeto sob medida",
});

export const whatsappUrl = (message: string, number = WHATSAPP_NUMBER) =>
  number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;

/** Abre o formulário de contato (a HomePage fornece). */
export const OpenFormContext = createContext<(interesse?: Interesse) => void>(() => {});
export const useOpenForm = () => useContext(OpenFormContext);
