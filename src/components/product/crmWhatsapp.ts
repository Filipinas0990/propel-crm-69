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
    "O WhatsApp da empresa fora do celular de uma pessoa só: time inteiro no mesmo número, histórico do cliente, pipeline de vendas e robô que tria. Implantação feita por quem constrói, preço por escrito antes de começar e sem fidelidade forçada.",
};

export const hero = {
  label: "PARA PMES QUE VENDEM E ATENDEM PELO WHATSAPP",
  title: "O WhatsApp da empresa não pode morar no celular de uma pessoa só.",
  body: "Com o CRM de WhatsApp da Kelmor, seu time inteiro atende no mesmo número, com o histórico de cada cliente à mão e cada conversa virando oportunidade no pipeline. O robô recebe e tria, inclusive fora do horário, e quem fecha é gente.",
  note: "Conversa de 30–45 min, sem custo e sem compromisso. A gente mostra o sistema rodando com o seu processo, não uma apresentação genérica.",
};

export const symptoms = [
  { title: "Lead fora do horário", desc: "A mensagem chega às 21h, no almoço ou no fim de semana. Quando alguém vê, o cliente já comprou de quem respondeu primeiro." },
  { title: "O número refém de um celular", desc: "O WhatsApp da empresa vive num aparelho só. Se a pessoa falta, adoece ou sai, o histórico dos clientes vai junto." },
  { title: "Ninguém sabe quem respondeu", desc: "Dois atendentes respondem a mesma pessoa, ou nenhum responde. Sem histórico compartilhado, cada um começa do zero." },
  { title: "Orçamento sem follow-up", desc: "Você manda o preço, o cliente some e a conversa morre na lista. Sem pipeline, ninguém lembra de chamar de volta." },
];

export const steps = [
  {
    title: "A gente conecta o seu número",
    desc: "O WhatsApp da empresa entra no CRM por QR code, como no WhatsApp Web, e o aplicativo continua no celular.",
    get: "o time inteiro enxergando as mesmas conversas.",
  },
  {
    title: "Seu time atende junto, com histórico",
    desc: "Cada conversa tem dono, status e o histórico do cliente à mão. Todo mundo vê quem está respondendo.",
    get: "atendimento que não depende de um celular nem de uma pessoa.",
  },
  {
    title: "O robô tria e qualifica",
    desc: "Fora do horário ou na correria, ele faz as perguntas que você definir e entrega a conversa ao time, com contexto. Desconto, reclamação e exceção ficam com gente.",
    get: "lead recebido na hora e decisão sensível com uma pessoa.",
  },
  {
    title: "Cada conversa vira oportunidade no pipeline",
    desc: "O cliente anda pelas etapas da venda e a retomada fica agendada. Você vê onde cada venda travou, sem pedir relatório para ninguém.",
    get: "follow-up programado, sem depender de memória.",
  },
];

export const seals = [
  "Produto próprio, em produção todos os dias",
  "Implantação feita por quem constrói",
  "Preço por escrito antes de começar",
  "Dados e contas no nome da sua empresa",
];

export const featureGroups: { title: string; items: { title: string; desc: string }[] }[] = [
  {
    title: "Atender",
    items: [
      { title: "Caixa de entrada única", desc: "Todas as conversas de WhatsApp da empresa na mesma tela." },
      { title: "Time no mesmo número", desc: "Todo mundo atende junto, cada conversa com dono, status e fila." },
      { title: "Histórico do cliente", desc: "O que foi conversado, por qualquer atendente, registrado e à mão." },
    ],
  },
  {
    title: "Vender",
    items: [
      { title: "Pipeline de vendas", desc: "Cada cliente numa etapa clara: novo, qualificado, proposta, fechado." },
      { title: "Retomada programada", desc: "Quem parou de responder recebe a mensagem que o time deixou agendada." },
      { title: "Relatórios", desc: "Vendas, motivos de não venda e tempo até o primeiro atendimento." },
    ],
  },
  {
    title: "Ganhar tempo",
    items: [
      { title: "Robô de triagem", desc: "Primeiro contato automático, perguntas que você define, conversa entregue com contexto." },
      { title: "App Windows e Linux", desc: "O CRM no computador do time, com o mesmo login do sistema web." },
      { title: "Conexão de WhatsApp própria", desc: "Conectada e operada pela Kelmor." },
    ],
  },
];

export const robotDoes = [
  "Faz o primeiro contato, inclusive fora do horário",
  "Faz as perguntas que você definiu",
  "Marca o contato com etiqueta",
  "Entrega a conversa para a fila certa",
  "Deixa a conversa registrada no histórico",
];

export const peopleDo = ["Desconto fora da tabela", "Reclamação e exceção", "Negociação e fechamento", "Qualquer assunto que você marcar como sensível"];

// Valores do piloto e da mensalidade: mudar aqui muda os cards e as perguntas frequentes.
const PILOT = "R$\u00a0997";
const MONTHLY = "R$\u00a0390/mês";

export type Plan = { title: string; price: string; term: string; bullets: string[]; cta: string; contact: Contact; featured?: boolean };

export const plans: Plan[] = [
  {
    title: "CRM de WhatsApp",
    price: `a partir de ${MONTHLY}`,
    term: "sem fidelidade forçada; cancela quando quiser",
    bullets: [
      "Sistema completo: caixa única, time no mesmo número, histórico e pipeline",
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
    term: "implantação paga uma vez; a mensalidade começa no 2º mês",
    bullets: [
      "Número conectado e caixa de entrada única funcionando",
      "Pipeline configurado nas etapas do seu processo",
      "Robô de triagem com as suas perguntas",
      "Treinamento do time e manual simples",
      "Meta combinada antes, por escrito, e relatório meta × resultado no fim dos 30 dias",
    ],
    cta: "Começar pelo piloto",
    contact: crmContacts.piloto,
    featured: true,
  },
  {
    title: "CRM + Kelmor Acompanha",
    price: "sob consulta",
    term: "a Kelmor olhando o número todo mês",
    bullets: ["Monitoramento e ajustes", "Relatório mensal de resultado", "Reunião curta para decidir o próximo passo"],
    cta: "Quero acompanhamento mensal",
    contact: crmContacts.acompanha,
  },
];

export const comparison: { topic: string; phone: string; tool: string; kelmor: string }[] = [
  { topic: "Quem atende", phone: "Uma pessoa, num aparelho", tool: "O time, se você configurar", kelmor: "O time inteiro, implantado com você" },
  { topic: "Histórico", phone: "No celular de quem atendeu", tool: "Dentro da ferramenta", kelmor: "No nome da sua empresa" },
  { topic: "Fora do horário", phone: "Ninguém responde", tool: "Automação, se você montar", kelmor: "Robô tria com as suas perguntas e regras" },
  { topic: "Follow-up", phone: "Memória de alguém", tool: "Lembrete, se montar o fluxo", kelmor: "Pipeline e retomada agendada" },
  { topic: "Quem configura", phone: "—", tool: "Você, com tutorial", kelmor: "A Kelmor, junto com você" },
  { topic: "Como cobra", phone: "—", tool: "Costuma ser por atendente ou conversa", kelmor: "Preço por escrito antes de começar" },
  { topic: "Se quiser sair", phone: "Histórico vai com o funcionário", tool: "Exportação conforme o plano", kelmor: "Sem fidelidade forçada; dados e contas são seus" },
];

export const fits = [
  "Sua empresa vende ou atende pelo WhatsApp e recebe mais conversa do que responde a tempo.",
  "Mais de uma pessoa atende no mesmo número.",
  "Lead fora do horário esfria.",
  "Follow-up depende da memória de alguém.",
  "Você quer triagem automática, sem robô fechando venda.",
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
    a: "Risco zero não existe em nenhum sistema de WhatsApp; quem promete isso está mentindo. O que reduz o risco: atender quem chamou a empresa, nada de disparo para lista comprada e regras de envio combinadas com você. Se a sua operação depende de spam, a Kelmor não é para você.",
  },
  {
    q: "Quanto custa, no fim das contas?",
    a: `Piloto com implantação a partir de ${PILOT} e, continuando, mensalidade a partir de ${MONTHLY}. O preço do seu caso depende do tamanho da operação e sai por escrito depois do diagnóstico gratuito. Na API oficial, a Meta cobra à parte uma tarifa por mensagem.`,
  },
  {
    q: "Preciso configurar sozinho?",
    a: "Não. A implantação é feita com você, por quem constrói o sistema: conectar o número, configurar o pipeline e as perguntas do robô e treinar o time estão inclusos no piloto.",
  },
  {
    q: "O robô pode falar besteira para o meu cliente?",
    a: "Ele segue o roteiro e as perguntas que você aprovar. Reclamação, exceção, desconto e fechamento não são decisão dele: a conversa passa para o time, com o histórico junto.",
  },
  {
    q: "O histórico antigo vem junto? E se eu sair?",
    a: "O histórico que fica guardado é o que passa pelo CRM a partir da implantação; importação do aparelho é avaliada caso a caso, sem promessa vazia. Se você sair, não há fidelidade forçada, e os dados e contas são da sua empresa.",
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
