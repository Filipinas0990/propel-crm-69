import {
  Bot,
  Building2,
  Code2,
  Headphones,
  LayoutDashboard,
  MessageCircle,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react";

// ── Navegação ────────────────────────────────────────────────
// `id` precisa bater com o id da <section> correspondente na HomePage.
export const navLinks = [
  { id: "inicio", label: "Início" },
  { id: "cases", label: "Cases" },
  { id: "solucoes", label: "Soluções" },
  { id: "processo", label: "Como funciona" },
] as const;

export type Product = { name: string; desc: string; href: string; icon: LucideIcon };

export const products: Product[] = [
  { name: "Kelmor para Imobiliárias", desc: "CRM, WhatsApp e IA para corretores e imobiliárias", href: "/imobiliarias", icon: Building2 },
  { name: "Speedchat", desc: "WhatsApp, e-mail e chat num só lugar", href: "/speedchat", icon: Headphones },
  { name: "kelmor IA", desc: "Agente de IA que atende 24h no WhatsApp", href: "/ia", icon: Bot },
  { name: "kelmor Chat", desc: "Assistente virtual no seu próprio número", href: "/whatsapp", icon: MessageCircle },
];

// ── Formulário de contato ────────────────────────────────────
// O valor escolhido é gravado na coluna `cargo` da tabela `leads`
// (mesma tabela das landings de produto), para aparecer no /admin.
export const interesses = [
  { valor: "Automação", icon: Workflow },
  { valor: "Agente de IA", icon: Bot },
  { valor: "Aplicação interna", icon: LayoutDashboard },
  { valor: "Software sob medida", icon: Code2 },
  { valor: "Diagnóstico gratuito", icon: Search },
  { valor: "Ainda não sei", icon: MessageCircle },
] as const;

export type Interesse = (typeof interesses)[number]["valor"];

// ── Cases ────────────────────────────────────────────────────
export type Case = {
  tag: string;
  status?: string;
  title: string;
  desc: string;
  stats: { k: string; v: string }[];
  meta: string;
  link?: { label: string; href: string };
  featured?: boolean;
  chips?: string[];
};

export const caseGroups: { label: string; items: Case[] }[] = [
  {
    label: "// produtos kelmor",
    items: [
      {
        tag: "CRM + WhatsApp + IA",
        status: "Em produção",
        title: "Kelmor para Imobiliárias",
        desc: "Sistema completo para corretores e imobiliárias: pipeline de vendas, atendimento no WhatsApp, IA que qualifica leads e financeiro, tudo no mesmo lugar.",
        stats: [
          { k: "Pipeline", v: "cada lead na etapa certa" },
          { k: "WhatsApp", v: "conversas dentro do CRM" },
          { k: "IA 24h", v: "pré-atendimento automático" },
        ],
        chips: ["Gestão", "IA", "Chat", "Sites"],
        meta: "Corretores e imobiliárias",
        link: { label: "Conhecer a solução", href: "/imobiliarias" },
        featured: true,
      },
      {
        tag: "MULTICANAL",
        title: "Speedchat",
        desc: "WhatsApp, e-mail e chat do site numa caixa de entrada só, com o time inteiro atendendo e o histórico de cada cliente à mão.",
        stats: [
          { k: "WhatsApp", v: "no seu número" },
          { k: "E-mail", v: "na mesma fila" },
          { k: "Chat", v: "do seu site" },
        ],
        meta: "Para qualquer empresa",
        link: { label: "Conhecer o Speedchat", href: "/speedchat" },
      },
    ],
  },
  {
    label: "// bastidores e projetos",
    items: [
      {
        tag: "INFRAESTRUTURA",
        status: "Em produção",
        title: "API de WhatsApp própria",
        desc: "Conexão de WhatsApp desenvolvida e operada pela Kelmor, rodando em cluster Kubernetes. É a base dos nossos produtos e pode ser ligada aos seus sistemas.",
        stats: [
          { k: "Própria", v: "sem intermediário" },
          { k: "Kubernetes", v: "cluster dedicado" },
          { k: "Integrável", v: "com o seu sistema" },
        ],
        meta: "Base de todos os produtos Kelmor",
      },
      {
        tag: "APLICAÇÃO",
        title: "App desktop de atendimento",
        desc: "Versão desktop do CRM para Windows e Linux, para o time atender o dia inteiro sem depender de uma aba do navegador.",
        stats: [
          { k: "Windows", v: "instalador" },
          { k: "Linux", v: "instalador" },
          { k: "Mesmo login", v: "do sistema web" },
        ],
        meta: "Aplicativo para o time de atendimento",
      },
      {
        tag: "APLICAÇÃO INTERNA",
        title: "Painel de performance para rede de farmácias",
        desc: "Painel que reúne ofertas, campanhas, reuniões e ranking de gestores da rede em um só lugar, com banco de imagens para os anúncios.",
        stats: [
          { k: "Ranking", v: "de gestores" },
          { k: "Campanhas", v: "e ofertas" },
          { k: "Reuniões", v: "acompanhadas" },
        ],
        meta: "Projeto para cliente · painel interno",
      },
    ],
  },
];

// ── Soluções ("O que podemos construir") ─────────────────────
export const solutions: {
  title: string;
  sub: string;
  desc: string;
  bullets: string[];
  ideal: string;
  interesse: Interesse;
}[] = [
  {
    title: "Automação",
    sub: "integra o que você já usa",
    desc: "Tiramos do time as tarefas que se repetem todo dia e fazemos seus sistemas conversarem entre si.",
    bullets: [
      "Pedidos e cadastros que chegam pelo WhatsApp lançados direto no sistema",
      "Integração entre ERP, planilhas e sistemas que não têm conector pronto",
      "Leitura de documentos (NF-e, boletos, contratos) para preencher sistemas",
      "Relatórios e alertas enviados no WhatsApp ou por e-mail, na hora certa",
    ],
    ideal: "quem perde horas copiando dados de uma tela para outra",
    interesse: "Automação",
  },
  {
    title: "Agente de IA",
    sub: "atende, qualifica e agenda",
    desc: "Um agente treinado com as regras do seu negócio, que conversa com clientes no WhatsApp e passa para o time só o que precisa de gente.",
    bullets: [
      "Pré-atendimento 24h no WhatsApp, com o tom da sua marca",
      "Qualificação de leads com as perguntas do seu processo comercial",
      "Agendamento de visitas, reuniões e serviços direto na agenda",
      "Transferência para um humano com o histórico completo da conversa",
    ],
    ideal: "quem recebe mais mensagens do que consegue responder a tempo",
    interesse: "Agente de IA",
  },
  {
    title: "Aplicação interna",
    sub: "painel do jeito do seu time",
    desc: "Painéis e ferramentas internas que substituem planilhas espalhadas e mostram a operação de verdade.",
    bullets: [
      "Kanban de vendas, pedidos ou atendimentos",
      "Painéis de indicadores e ranking de equipe",
      "Controle financeiro, comissões e metas",
      "Acesso por perfil: cada pessoa vê o que precisa",
    ],
    ideal: "quem gerencia a operação em planilhas e grupos de WhatsApp",
    interesse: "Aplicação interna",
  },
  {
    title: "Software sob medida",
    sub: "da ideia ao produto",
    desc: "Quando o problema pede um sistema novo, construímos do zero, com você acompanhando cada entrega.",
    bullets: [
      "Produto digital para vender aos seus clientes (SaaS)",
      "Aplicativo web, desktop ou mobile",
      "Portal para clientes, parceiros ou fornecedores",
      "Integração com pagamentos, notas fiscais e WhatsApp",
    ],
    ideal: "quem tem uma ideia ou um processo que nenhum sistema pronto resolve",
    interesse: "Software sob medida",
  },
];

// ── Como funciona ────────────────────────────────────────────
export const steps = [
  { title: "Você conta o problema", desc: "Pode ser uma ideia, uma planilha que ninguém aguenta mais ou uma tarefa que toma horas do time." },
  { title: "Desenhamos a solução", desc: "Entendemos o processo e definimos escopo, prazo e investimento antes de qualquer linha de código." },
  { title: "Construímos com você", desc: "Entregas curtas e frequentes: você testa, opina e acompanha a evolução de perto." },
  { title: "Entregamos e seguimos junto", desc: "Colocamos em uso, ajustamos com o time e acompanhamos os primeiros ciclos." },
];

// ── Por que a Kelmor ─────────────────────────────────────────
export const reasons = [
  { title: "Usamos o que construímos", desc: "Nosso CRM e nossa conexão de WhatsApp rodam em produção todos os dias, com clientes reais. Você recebe a mesma engenharia." },
  { title: "Feito para o Brasil", desc: "WhatsApp como canal principal, PIX, nota fiscal, LGPD e sistemas nacionais: a realidade do seu negócio é o ponto de partida." },
  { title: "Você fala com quem constrói", desc: "Sem camadas de atendimento. Quem entende o seu processo é quem escreve o código e responde suas mensagens." },
];

// ── Para quem ────────────────────────────────────────────────
export const fitChecks = [
  "Seu time gasta horas por semana copiando informação entre WhatsApp, planilha e sistema.",
  "Você recebe mais mensagens do que consegue responder a tempo.",
  "Tem uma ideia de produto ou sistema e quer tirá-la do papel.",
  "Usa uma ferramenta pronta que não se adapta ao seu jeito de trabalhar.",
];

export const arrivalMoments = [
  "Só com o problema, sem saber ainda qual é a solução.",
  "Com o processo mapeado e pronto para automatizar.",
  "Com um sistema que já existe e precisa evoluir ou ser integrado.",
];

// ── FAQ ──────────────────────────────────────────────────────
export const faqs = [
  {
    q: "Que tipo de empresa a Kelmor atende?",
    a: "Pequenas e médias empresas que vendem e atendem pelo WhatsApp, operam com planilhas e sistemas que não conversam entre si, ou querem tirar um produto digital do papel.",
  },
  {
    q: "Vocês só fazem sistemas para imobiliárias?",
    a: "Não. A solução para imobiliárias é um dos nossos produtos. Construímos automações, agentes de IA e sistemas para qualquer segmento.",
  },
  {
    q: "Quanto custa um projeto?",
    a: "Depende do escopo. Depois da primeira conversa, você recebe uma proposta com escopo, prazo e investimento definidos antes de começarmos.",
  },
  {
    q: "Preciso trocar os sistemas que já uso?",
    a: "Na maioria dos casos, não. O trabalho começa conectando o que você já tem: WhatsApp, planilhas, ERP e e-mail. Só propomos um sistema novo quando ele resolve melhor.",
  },
  {
    q: "Como fica a segurança dos dados?",
    a: "Os dados ficam em servidores em nuvem, com acesso controlado por perfil, e o tratamento segue a LGPD.",
  },
  {
    q: "E depois da entrega?",
    a: "Acompanhamos o uso, ajustamos o que for preciso e seguimos disponíveis para evoluções. As condições de suporte ficam descritas na proposta.",
  },
];
