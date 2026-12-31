import { CalendarClock, ChartColumn, Clock, FileClock, History, Inbox, Kanban, MessagesSquare, MonitorSmartphone, Smartphone, UsersRound, Workflow, type LucideIcon } from "lucide-react";
import type { Contact } from "@/components/home/contact";

/**
 * Copy da página /crm-whatsapp.
 * Só entra função que o sistema já tem (conferido no código do CRM em 31/12/2026).
 * O CRM não tem IA: quem recebe e tria é um robô com perguntas definidas pela empresa.
 */

const msg = (message: string): Contact => ({ message });

export const crmContacts = {
  hero: msg("Olá! Vi a página do CRM de WhatsApp e quero ver o sistema funcionando com o meu processo."),
  dor: msg("Olá! Meu atendimento no WhatsApp está bagunçado e quero organizar com o CRM da Kelmor."),
  piloto: msg("Olá! Quero começar pelo piloto do CRM de WhatsApp (30 dias). Como funciona?"),
  robo: msg("Olá! Quero o robô do CRM da Kelmor recebendo e triando meus leads no WhatsApp."),
  mensalidade: msg("Olá! Quero saber quanto fica o CRM de WhatsApp para a minha empresa."),
  acompanha: msg("Olá! Tenho interesse no CRM de WhatsApp com acompanhamento mensal."),
  prova: msg("Olá! Quero ver o CRM de WhatsApp da Kelmor rodando antes de decidir."),
  final: msg("Olá! Vim pela página do CRM de WhatsApp e quero falar sobre o atendimento da minha empresa."),
};

export const meta = {
  title: "CRM de WhatsApp para PMEs — time atendendo junto, pipeline e triagem automática | Kelmor",
  description:
    "O WhatsApp da empresa fora do celular de uma pessoa só: time inteiro no mesmo número, histórico do cliente, pipeline de vendas e robô que tria. Implantação feita por quem constrói, preço fechado e sem fidelidade forçada.",
};

export const seals = [
  "Produto próprio, em produção todos os dias",
  "Implantação feita por quem constrói",
  "Preço fechado antes de começar",
  "Dados e contas no nome da sua empresa",
];

export const symptoms: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Clock, title: "Lead fora do horário", desc: "A mensagem chega às 21h. Quando alguém vê, o cliente já comprou de quem respondeu primeiro." },
  { icon: Smartphone, title: "O número refém de um celular", desc: "Se a pessoa falta, adoece ou sai, o histórico dos clientes vai junto." },
  { icon: MessagesSquare, title: "Ninguém sabe quem respondeu", desc: "Dois atendentes respondem a mesma pessoa, ou nenhum responde. Cada um começa do zero." },
  { icon: FileClock, title: "Orçamento sem follow-up", desc: "Você manda o preço, o cliente some e ninguém lembra de chamar de volta." },
];

export const steps = [
  {
    title: "A gente conecta o seu número",
    desc: "Seu número atual entra no CRM por QR code, como no WhatsApp Web, e o aplicativo continua no celular. Se preferir a API oficial da Meta, também conectamos.",
    get: "o time inteiro enxergando as mesmas conversas.",
  },
  {
    title: "Seu time atende junto, com histórico",
    desc: "Cada conversa tem dono, fila e o histórico do cliente à mão. Dá para transferir sem o cliente repetir tudo.",
    get: "atendimento que não depende de um celular nem de uma pessoa.",
  },
  {
    title: "O robô recebe e tria",
    desc: "Fora do horário ou na correria, ele responde na hora, faz as perguntas que você definir e passa a conversa para a fila certa.",
    get: "nenhum lead no vácuo, e gente cuidando do que é sensível.",
  },
  {
    title: "Cada conversa anda no pipeline",
    desc: "O cliente passa pelas etapas da venda e o próximo contato fica agendado. Você vê onde cada venda travou.",
    get: "follow-up programado, sem depender de memória.",
  },
];

export const features: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Inbox, title: "Caixa de entrada única", desc: "Todas as conversas de WhatsApp da empresa na mesma tela." },
  { icon: UsersRound, title: "Time no mesmo número", desc: "Todo mundo atende junto, com filas por setor e cada conversa com dono." },
  { icon: History, title: "Histórico do cliente", desc: "Conversas, atendimentos, etiquetas e anotações, de qualquer atendente." },
  { icon: Kanban, title: "Pipeline de vendas", desc: "Cada cliente numa etapa clara, com as etapas do seu processo." },
  { icon: Workflow, title: "Robô de triagem", desc: "Primeiro contato na hora, com as suas perguntas, e entrega para a fila certa." },
  { icon: CalendarClock, title: "Retomada programada", desc: "Mensagens agendadas e campanhas para quem já é seu contato." },
  { icon: ChartColumn, title: "Relatórios", desc: "Vendas, motivos de não venda e tempo até o primeiro atendimento." },
  { icon: MonitorSmartphone, title: "App Windows e Linux", desc: "O CRM no computador do time, com o mesmo login do sistema web." },
];

export const robotDoes = [
  "Responde na hora, em qualquer horário",
  "Faz as perguntas que você definiu",
  "Marca o contato com etiqueta",
  "Entrega a conversa para a fila certa",
];

export const peopleDo = ["Desconto fora da tabela", "Reclamação e exceção", "Negociação e fechamento", "Qualquer assunto que você marcar como sensível"];

// Valores do piloto e da mensalidade: mudar aqui muda os cards e as perguntas frequentes.
const PILOT = "R$ 997";
const MONTHLY = "R$ 390/mês";

export type Plan = { title: string; price: string; term: string; bullets: string[]; cta: string; contact: Contact; featured?: boolean };

export const plans: Plan[] = [
  {
    title: "CRM de WhatsApp",
    price: `a partir de ${MONTHLY}`,
    term: "sem fidelidade forçada",
    bullets: [
      "Caixa única, time no mesmo número, histórico e pipeline",
      "Conexão de WhatsApp operada pela Kelmor",
      "Suporte pelo WhatsApp",
      "Dados e contas no nome da sua empresa",
    ],
    cta: "Falar sobre o meu caso",
    contact: crmContacts.mensalidade,
  },
  {
    title: "Piloto de 30 dias",
    price: `a partir de ${PILOT}`,
    term: "implantação paga uma vez · mensalidade só a partir do 2º mês",
    bullets: [
      "Seu número conectado e o time atendendo junto",
      "Pipeline com as etapas do seu processo",
      "Robô de triagem com as suas perguntas",
      "Treinamento do time e manual simples",
      "Meta combinada antes e relatório meta × resultado no fim",
    ],
    cta: "Começar pelo piloto",
    contact: crmContacts.piloto,
    featured: true,
  },
  {
    title: "CRM + Kelmor Acompanha",
    price: "preço no diagnóstico",
    term: "a Kelmor olhando o número todo mês",
    bullets: ["Monitoramento e ajustes", "Relatório mensal de resultado", "Reunião curta para decidir o próximo passo"],
    cta: "Quero acompanhamento mensal",
    contact: crmContacts.acompanha,
  },
];

export const comparison: { topic: string; phone: string; tool: string; kelmor: string }[] = [
  { topic: "Quem atende", phone: "Uma pessoa, num aparelho", tool: "O time, se você configurar", kelmor: "O time inteiro, implantado com você" },
  { topic: "Histórico", phone: "No celular de quem atendeu", tool: "Dentro da ferramenta", kelmor: "No nome da sua empresa" },
  { topic: "Fora do horário", phone: "Ninguém responde", tool: "Automação, se você montar", kelmor: "Robô montado com as suas perguntas" },
  { topic: "Follow-up", phone: "Memória de alguém", tool: "Lembrete, se montar o fluxo", kelmor: "Pipeline e mensagem agendada" },
  { topic: "Quem configura", phone: "—", tool: "Você, com tutorial", kelmor: "A Kelmor, junto com você" },
  { topic: "Preço", phone: "—", tool: "Costuma ser por atendente ou conversa", kelmor: "Fechado antes de começar" },
];

export const fits = [
  "Sua empresa vende pelo WhatsApp e recebe mais conversa do que responde a tempo.",
  "Mais de uma pessoa atende no mesmo número.",
  "Lead fora do horário esfria.",
  "Follow-up depende da memória de alguém.",
];

export const notFits = [
  "Você atende sozinho e o celular dá conta.",
  "Quer uma ferramenta para configurar sozinho.",
  "Espera disparo em massa para lista comprada, ou venda garantida.",
  "Seu atendimento não passa pelo WhatsApp.",
];

export const faqs = [
  {
    q: "Preciso trocar o número da empresa?",
    a: "Não. O número atual vira o número do time inteiro. Conectamos por QR code, como no WhatsApp Web, e o aplicativo continua no celular. Se a escolha for a API oficial da Meta, a gente explica antes o que muda no aparelho.",
  },
  {
    q: "Meu número pode ser banido?",
    a: "Risco zero não existe em nenhum sistema de WhatsApp. O que reduz o risco: atender quem chamou a empresa, nada de disparo para lista comprada e regras de envio combinadas com você.",
  },
  {
    q: "Quanto custa, no fim das contas?",
    a: `Piloto com implantação a partir de ${PILOT} e, continuando, mensalidade a partir de ${MONTHLY}. O preço do seu caso sai fechado no diagnóstico gratuito. Na API oficial, a Meta cobra à parte uma tarifa por mensagem.`,
  },
  {
    q: "Preciso configurar sozinho?",
    a: "Não. Conectar o número, montar o pipeline e as perguntas do robô e treinar o time estão inclusos no piloto.",
  },
  {
    q: "O histórico antigo vem junto? E se eu sair?",
    a: "O histórico garantido é o que passa pelo CRM a partir da implantação. Se você sair, não há fidelidade forçada, e os dados e contas são da sua empresa.",
  },
  {
    q: "E a LGPD?",
    a: "As conversas e os dados dos clientes são da sua empresa, com acesso por perfil e tratamento seguindo a LGPD.",
  },
  {
    q: "Quanto tempo leva para rodar?",
    a: "O piloto dura 30 dias, já no seu número. O prazo da implantação é combinado antes de começar, conforme o tamanho da operação.",
  },
];
