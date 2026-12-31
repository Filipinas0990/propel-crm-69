import {
  Bot,
  Building2,
  CalendarCheck,
  ChartColumn,
  Code2,
  FileCog,
  Headphones,
  House,
  LineChart,
  MapPin,
  MessageCircle,
  Receipt,
  RefreshCw,
  Rocket,
  Search,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

// ── Navegação ────────────────────────────────────────────────
// `id` precisa bater com o id da <section> correspondente na HomePage.
export const navLinks = [
  { id: "ofertas", label: "Ofertas" },
  { id: "agentes", label: "Agentes" },
  { id: "produtos", label: "Produtos" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "faq", label: "FAQ" },
] as const;

export type Product = { name: string; desc: string; href: string; icon: LucideIcon };

export const products: Product[] = [
  { name: "Kelmor para Imobiliárias", desc: "CRM, WhatsApp e IA para corretores e imobiliárias", href: "/imobiliarias", icon: Building2 },
  { name: "Sistema de atendimento", desc: "WhatsApp, e-mail e chat num só lugar", href: "/speedchat", icon: Headphones },
  { name: "kelmor IA", desc: "Agente de IA que atende 24h no WhatsApp", href: "/ia", icon: Bot },
  { name: "kelmor Chat", desc: "Assistente virtual no seu próprio número", href: "/whatsapp", icon: MessageCircle },
];

// ── Formulário de contato ────────────────────────────────────
// O valor escolhido é gravado na coluna `cargo` da tabela `leads`
// (mesma tabela das landings de produto), para aparecer no /admin.
// Ao mudar um valor aqui, atualize também a lista `cargos` em src/pages/admin.tsx.
export const interesses = [
  { valor: "Diagnóstico gratuito", icon: Search },
  { valor: "Volta pra Casa", icon: House },
  { valor: "Presença Digital Express", icon: MapPin },
  { valor: "Reativação de Base", icon: RefreshCw },
  { valor: "Piloto Kelmor", icon: Rocket },
  { valor: "Projeto sob medida", icon: Code2 },
  { valor: "Kelmor Acompanha", icon: LineChart },
  { valor: "Ainda não sei", icon: MessageCircle },
] as const;

export type Interesse = (typeof interesses)[number]["valor"];

// ── Portfólio ────────────────────────────────────────────────
// Cada projeto: o problema que existia e o que a Kelmor entregou. Sem números inventados.
export type ProjectKind = "Produto Kelmor" | "Projeto para cliente" | "Infraestrutura";

export const projectKinds: { kind: ProjectKind; hint: string }[] = [
  { kind: "Produto Kelmor", hint: "sistema nosso, pronto para usar" },
  { kind: "Projeto para cliente", hint: "feito sob medida para uma empresa" },
  { kind: "Infraestrutura", hint: "a base técnica dos nossos produtos" },
];

export type Project = {
  /** Escolhe a ilustração em PortfolioVisuals.tsx */
  id: "imob" | "speedchat" | "api" | "desktop" | "farmacias";
  kind: ProjectKind;
  live?: boolean;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  tags: string[];
  /** Cor do projeto (ilustração, número e destaques) */
  accent: string;
  /** Fundo claro da área da ilustração */
  tint: string;
  link?: { label: string; href: string };
  /** Sem link: true = mensagem cita o produto; senão, mensagem de projeto sob medida */
  askProduct?: boolean;
};

export const projects: Project[] = [
  {
    id: "imob",
    kind: "Produto Kelmor",
    live: true,
    title: "Kelmor para Imobiliárias",
    summary: "CRM completo para corretores e imobiliárias.",
    problem: "Leads chegando pelo WhatsApp e se perdendo entre conversas, planilhas e anotações.",
    solution: "Pipeline de vendas, WhatsApp dentro do sistema, IA que qualifica os leads e financeiro, tudo em um lugar só.",
    tags: ["Pipeline de vendas", "WhatsApp integrado", "IA 24h", "Financeiro"],
    accent: "#1452b0",
    tint: "#e8eefb",
    link: { label: "Conhecer o produto", href: "/imobiliarias" },
  },
  {
    id: "speedchat",
    kind: "Produto Kelmor",
    title: "Sistema de atendimento",
    summary: "Central de atendimento multicanal para qualquer empresa.",
    problem: "Cliente falando no WhatsApp, no e-mail e no chat do site, e o time sem saber quem respondeu o quê.",
    solution: "Uma caixa de entrada única, com o time inteiro atendendo e o histórico de cada cliente à mão.",
    tags: ["WhatsApp", "E-mail", "Chat do site", "Time inteiro"],
    accent: "#e11d48",
    tint: "#fdecef",
    link: { label: "Conhecer o sistema", href: "/speedchat" },
  },
  {
    id: "farmacias",
    kind: "Projeto para cliente",
    title: "Painel de performance para rede de farmácias",
    summary: "Painel interno sob medida para a gestão de uma rede.",
    problem: "Ofertas, campanhas e reuniões espalhadas em grupos e planilhas, sem visão de quem estava performando.",
    solution: "Um painel único com ranking de gestores, campanhas, ofertas, reuniões e banco de imagens para os anúncios.",
    tags: ["Ranking de gestores", "Campanhas", "Reuniões", "Banco de imagens"],
    accent: "#0f9d6b",
    tint: "#e4f5ee",
  },
  {
    id: "api",
    kind: "Infraestrutura",
    live: true,
    title: "API de WhatsApp própria",
    summary: "A conexão de WhatsApp que roda por baixo dos nossos produtos.",
    problem: "Depender de intermediários para enviar e receber mensagens, sem controle sobre a conexão.",
    solution: "Conexão de WhatsApp nossa, operada por nós e ligada ao seu sistema — sem intermediário no meio.",
    tags: ["Conexão própria", "Operada pela Kelmor", "Ligável ao seu sistema"],
    accent: "#6d4ee0",
    tint: "#efebfd",
  },
  {
    id: "desktop",
    kind: "Produto Kelmor",
    title: "App desktop de atendimento",
    summary: "O CRM como aplicativo para Windows e Linux.",
    problem: "Atendimento aberto numa aba do navegador, que fecha, se perde e some no meio das outras.",
    solution: "Versão desktop com o mesmo login do sistema web, para o time atender o dia inteiro.",
    tags: ["Windows", "Linux", "Mesmo login"],
    accent: "#c2700a",
    tint: "#fbf1e1",
    askProduct: true,
  },
];

// ── Ofertas ("Por onde começar") ─────────────────────────────
// Preços e prazos confirmados em 31/12/2026.
// Os mesmos valores aparecem na resposta "Quanto custa?" do FAQ, no fim deste arquivo.
export type Offer = {
  /** id do card na página: #oferta-<id> */
  id: "diagnostico" | "presenca" | "reativacao" | "volta" | "piloto" | "projeto" | "acompanha";
  title: string;
  sub?: string;
  price: string;
  term: string;
  pitch: string;
  bullets: string[];
  cta: string;
  featured?: boolean;
};

export const offers: Offer[] = [
  {
    id: "diagnostico",
    title: "Diagnóstico Kelmor",
    price: "Grátis para PMEs",
    term: "conversa de 30–45 min",
    pitch: "Você sai sabendo onde a automação paga a conta primeiro — e quanto custa começar.",
    bullets: [
      "Documento com os 3 processos de maior retorno",
      "Custo estimado do jeito atual",
      "Preço fechado do primeiro passo (e o que não vale automatizar agora)",
    ],
    cta: "Pedir meu diagnóstico gratuito",
  },
  {
    id: "presenca",
    title: "Presença Digital Express",
    price: "R$ 297",
    term: "até 48h úteis",
    pitch: "Seu Google e seu Instagram prontos para quem clicar virar conversa no WhatsApp.",
    bullets: [
      "Google Meu Negócio completo (categoria, horário, fotos, link de WhatsApp)",
      "Bio reescrita, destaques organizados e link direto de conversa",
      "Checklist de antes/depois + 1 rodada de ajuste",
    ],
    cta: "Quero a Presença Express",
  },
  {
    id: "reativacao",
    title: "Reativação de Base",
    price: "R$ 497 + mensagens",
    term: "até 7 dias",
    pitch: "Uma campanha para chamar de volta quem já pediu orçamento e não fechou.",
    bullets: [
      "Base organizada e limpa (só quem já foi seu cliente ou pediu orçamento)",
      "Mensagem escrita para o seu nicho e aprovada por você antes do envio",
      "Relatório: quantos responderam e quais conversas estão quentes",
    ],
    cta: "Quero reativar minha base",
  },
  {
    id: "volta",
    title: "Volta pra Casa",
    sub: "Presença Express + Reativação de Base",
    price: "R$ 697",
    term: "7 dias · sem mensalidade",
    pitch: "A gente arruma a casa digital e chama a base de volta — em 7 dias, com preço fechado e relatório do que voltou.",
    bullets: [
      "Google e Instagram arrumados em até 48h",
      "Campanha de reativação com relatório no dia 7",
      "Avulsos sairiam R$ 794",
    ],
    cta: "Quero o Volta pra Casa",
    featured: true,
  },
  {
    id: "piloto",
    title: "Piloto Kelmor",
    sub: "primeiro processo em 30 dias",
    price: "a partir de R$ 1.500",
    term: "fluxo simples · agente de WhatsApp completo a partir de R$ 4.000",
    pitch: "Um processo, uma meta, preço fechado. Você sabe o resultado antes de investir mais.",
    bullets: [
      "Um agente ou automação em produção, ligado ao que você já usa",
      "Meta combinada antes, por escrito, e relatório meta × resultado",
      "Treinamento do time, manual simples e 30 dias de ajustes inclusos",
    ],
    cta: "Quero começar pelo Piloto",
  },
  {
    id: "projeto",
    title: "Projeto sob medida",
    price: "a partir de R$ 7.900",
    term: "sistema · primeira versão típica em 4–8 semanas",
    pitch: "Da automação de uma tarefa a um produto inteiro, construído para o seu jeito de trabalhar.",
    bullets: [
      "Escopo, prazo e investimento definidos antes de qualquer linha de código",
      "Entregas curtas: você testa, opina e acompanha",
      "Treinamento, manual e contas/dados no nome da sua empresa",
    ],
    cta: "Falar sobre meu projeto",
  },
  {
    id: "acompanha",
    title: "Kelmor Acompanha",
    sub: "mensalidade com relatório",
    price: "a partir de R$ 390/mês",
    term: "sem fidelidade forçada",
    pitch: "A gente não entrega e some: todo mês você vê o número e a gente ajusta.",
    bullets: [
      "Monitoramento, ajustes e suporte no WhatsApp",
      "Relatório mensal de resultado + reunião curta para decidir o próximo passo",
      "Níveis conforme a operação: Essencial a partir de R$ 390/mês · Operação a partir de R$ 1.200/mês · Agente R$ 1.900–3.500/mês",
    ],
    cta: "Quero o acompanhamento mensal",
  },
];

// ── Agentes por função ───────────────────────────────────────
export const agents: { name: string; icon: LucideIcon; desc: string; connected: string; approval: string; result: string }[] = [
  {
    name: "Agente de Vendas",
    icon: TrendingUp,
    desc: "Recebe o lead no WhatsApp, responde na hora (inclusive fora do horário), qualifica, faz follow-up de orçamento parado e entrega a conversa quente para o seu vendedor fechar.",
    connected: "WhatsApp + CRM/pipeline",
    approval: "desconto fora da tabela, condição especial e fechamento — quem fecha é gente.",
    result: "nenhum lead sem resposta, nenhum orçamento esquecido.",
  },
  {
    name: "Agente de Atendimento",
    icon: Headphones,
    desc: "Responde dúvidas frequentes, informa status de pedido ou serviço, envia documento e resolve o repetitivo em segundos, 24h.",
    connected: "WhatsApp, e-mail e chat do site, numa caixa de entrada única",
    approval: "reclamação, exceção e qualquer caso fora do roteiro — vai para o seu time com o histórico junto.",
    result: "cliente respondido na hora e time livre do copia-e-cola.",
  },
  {
    name: "Agente de Agendamento",
    icon: CalendarCheck,
    desc: "Agenda, confirma, lembra e remarca compromissos pelo WhatsApp, direto na sua agenda.",
    connected: "WhatsApp + agenda/sistema da empresa",
    approval: "encaixe fora da grade, cancelamento com regra especial e conflito de agenda.",
    result: "agenda cheia sem o time confirmando um por um no telefone.",
  },
  {
    name: "Agente de Cobrança",
    icon: Receipt,
    desc: "Avisa vencimento, envia boleto/Pix, lembra quem atrasou com tom educado e registra promessa de pagamento.",
    connected: "WhatsApp e e-mail + financeiro/ERP ou planilha",
    approval: "negociação, desconto e parcelamento — o agente cobra o combinado; quem negocia é gente.",
    result: "menos inadimplência por esquecimento, sem o financeiro gastar o dia cobrando na mão.",
  },
  {
    name: "Agente de Operações (Backoffice)",
    icon: FileCog,
    desc: "Tira o trabalho invisível das costas do time: lê documentos, lança dados e faz os sistemas conversarem.",
    connected: "WhatsApp, e-mail, planilhas, ERP e sistemas da empresa",
    approval: "lançamento acima do valor combinado, divergência de documento e exceção de processo.",
    result: "fim da digitação repetida — pedido do WhatsApp direto no sistema, NF-e e boleto lidos e lançados, extrato conciliado.",
  },
  {
    name: "Agente de Gestão",
    icon: ChartColumn,
    desc: "Entrega o número pronto para o dono, sem abrir sistema nem pedir relatório para ninguém.",
    connected: "WhatsApp do gestor, e-mail e painel web",
    approval: "nada — ele informa e alerta; a decisão continua sendo do gestor. Acesso ao número só para quem você autorizar.",
    result: "você enxerga a operação todo dia: vendas, ranking de lojas/gestores e alerta quando um número sai do normal.",
  },
];

// ── Controle e segurança ─────────────────────────────────────
export const guarantees = [
  { title: "Decisão sensível passa por gente", desc: "desconto, negociação, reclamação e exceção são aprovados pela sua equipe antes de qualquer resposta." },
  { title: "Tudo fica no histórico", desc: "cada conversa e cada lançamento do agente podem ser conferidos depois." },
  { title: "Acesso só ao necessário", desc: "por perfil, com tratamento conforme a LGPD." },
  { title: "Dados e contas no seu nome", desc: "você não fica refém — a mensalidade é sem fidelidade forçada e o histórico continua seu." },
];

// ── Frentes ("O que podemos construir") ──────────────────────
export const fronts = [
  {
    title: "Automação de Processos",
    desc: "Tiramos do time as tarefas que se repetem todo dia e fazemos seus sistemas conversarem entre si: pedido do WhatsApp lançado direto no sistema, follow-up automático, leitura de NF-e, boletos e contratos, relatórios e alertas na hora certa.",
    ideal: "quem perde horas copiando dados de uma tela para outra.",
  },
  {
    title: "Agentes de IA por Função",
    desc: "Agentes sob medida de Vendas, Atendimento, Agendamento, Cobrança, Operações e Gestão, treinados no seu negócio e com aprovação humana no que é sensível.",
    ideal: "quem recebe mais mensagem do que consegue responder a tempo.",
  },
  {
    title: "Software Sob Medida",
    desc: "Sistema, CRM, painel ou produto digital construído para o seu jeito de trabalhar — escopo, prazo e investimento definidos antes de qualquer linha de código.",
    ideal: "quem tem uma ideia de produto/sistema para tirar do papel ou usa ferramenta que não se adapta.",
  },
  {
    title: "Integrações e APIs",
    desc: "Conectamos o que você já tem: WhatsApp, ERP, planilhas, e-mail e sistemas sem conector pronto. Antes de propor sistema novo, fazemos os atuais conversarem.",
    ideal: "quem tem sistema bom, mas isolado — e o time fazendo a ponte na mão.",
  },
  {
    title: "Dados, Painéis e Relatórios",
    desc: "O número da operação pronto, na tela certa e na hora certa: painel de indicadores, ranking de gestores e lojas, relatório no WhatsApp do gestor e alerta quando algo sai do normal.",
    ideal: "dono de rede, franquia ou operação com mais de uma unidade, que hoje depende de planilha e grupo de WhatsApp.",
  },
  {
    title: "Atendimento e CRM (produtos Kelmor)",
    desc: "Produtos próprios em produção, prontos para usar e adaptáveis: CRM para imobiliárias, atendimento multicanal numa caixa só e app desktop para o time atender o dia inteiro.",
    ideal: "imobiliárias e qualquer empresa que atende em vários canais e perde o histórico no caminho.",
  },
  {
    title: "Sustentação e Evolução (Kelmor Acompanha)",
    desc: "Manter rodando, ajustar e melhorar todo mês, com relatório de resultado e reunião curta — sem fidelidade forçada.",
    ideal: "todo cliente com agente, automação ou sistema em produção que não quer ser abandonado depois da entrega.",
  },
  {
    title: "Treinamento e Autonomia",
    desc: "Entregamos com o seu time sabendo usar: treinamento na entrega, manual simples, 30 dias de ajustes inclusos e contas/dados no nome da sua empresa.",
    ideal: "toda entrega Kelmor — faz parte do pacote, não é extra escondido.",
  },
];

// ── Como funciona ────────────────────────────────────────────
export const steps = [
  {
    title: "Diagnóstico (30–45 min, gratuito)",
    desc: "Você conta onde o trabalho trava.",
    get: "documento com os 3 processos de maior retorno, o custo do jeito atual e o preço fechado do primeiro passo.",
  },
  {
    title: "Primeiro passo com preço fechado",
    desc: "Volta pra Casa em 7 dias ou Piloto de um processo em até 30 dias, com meta combinada antes.",
    get: "resultado medido e relatório — se não bater a meta, você sabe antes de investir mais.",
  },
  {
    title: "Kelmor Acompanha (mensal, sem fidelidade forçada)",
    desc: "Monitoramento, ajustes, suporte no WhatsApp e relatório mensal de resultado, com reunião curta para decidir o próximo processo.",
    get: "o número, todo mês, sem precisar pedir.",
  },
];

// ── Por que a Kelmor ─────────────────────────────────────────
export const reasons = [
  { title: "Usamos o que construímos", desc: "Nosso CRM e nossa conexão de WhatsApp rodam em produção todos os dias, com clientes reais. Você recebe a mesma engenharia." },
  { title: "Feito para o Brasil", desc: "WhatsApp como canal principal, Pix, nota fiscal, LGPD e sistemas nacionais: a realidade do seu negócio é o ponto de partida." },
  { title: "Você fala com quem constrói", desc: "Sem camadas de atendimento. Quem entende o seu processo é quem escreve o código e responde suas mensagens." },
];

// ── Para quem ────────────────────────────────────────────────
// Cada dor aponta para o card da oferta que a resolve (#oferta-<id>).
export const fitChecks: { text: string; step: string; offer: Offer["id"] }[] = [
  { text: "Seu time gasta horas por semana copiando informação entre WhatsApp, planilha e sistema.", step: "Agente de Operações, no Piloto", offer: "piloto" },
  { text: "Você recebe mais mensagens do que consegue responder a tempo — e lead fora do horário esfria.", step: "Agente de Vendas ou de Atendimento, no Piloto", offer: "piloto" },
  { text: "Tem cliente antigo e orçamento parado que ninguém chamou de volta.", step: "Volta pra Casa, em 7 dias", offer: "volta" },
  { text: "Seu Google e seu Instagram estão largados e quem clica não vira conversa.", step: "Presença Digital Express, em 48h", offer: "presenca" },
  { text: "Tem uma ideia de produto ou sistema e quer tirá-la do papel.", step: "Projeto sob medida", offer: "projeto" },
  { text: "Usa uma ferramenta pronta que não se adapta ao seu jeito de trabalhar.", step: "Diagnóstico gratuito para mapear a troca", offer: "diagnostico" },
];

export const arrivalMoments = [
  "Só com o problema, sem saber ainda qual é a solução.",
  "Com o processo mapeado e pronto para automatizar.",
  "Com um sistema que já existe e precisa evoluir ou ser integrado.",
];

export const notForYou = [
  "Você quer uma ferramenta pronta para configurar sozinho, sem ninguém construindo junto. A Kelmor é serviço sob medida, não assinatura de plataforma.",
  "Você espera garantia de venda. A gente entrega campanha, agente e relatório — e mede o resultado com você. Fechar a venda continua sendo da sua empresa.",
  "Sua empresa não tem processo repetitivo nem atendimento pelo WhatsApp. Nesse caso, o diagnóstico vai te dizer isso com todas as letras — e tudo bem.",
];

// ── FAQ ──────────────────────────────────────────────────────
export const faqs = [
  {
    q: "Quanto custa?",
    // mesmos preços e prazos de `offers`
    a: "Depende do degrau — e você vê a ordem de grandeza antes de falar com a gente: Volta pra Casa R$ 697 em 7 dias; Piloto a partir de R$ 1.500 (fluxo simples) ou R$ 4.000 (agente de WhatsApp completo); sistema sob medida a partir de R$ 7.900; acompanhamento mensal a partir de R$ 390/mês. O número final vai escrito na proposta, com escopo e prazo, antes de começar.",
  },
  {
    q: "Vou ter que configurar alguma coisa?",
    a: "Não. A Kelmor monta, liga nos seus sistemas e treina seu time. Você aprova as regras e o que o agente pode fazer sozinho.",
  },
  {
    q: "E se a IA errar ou falar besteira com meu cliente?",
    a: "Todo agente tem regra, limite e uma pessoa de referência na sua empresa: desconto, negociação, reclamação e exceção passam por gente, e tudo fica registrado no histórico para conferir depois.",
  },
  {
    q: "Minha equipe não é boa com tecnologia. É problema?",
    a: "É o critério do projeto: a solução segue o jeito que seu time já trabalha, com treinamento na entrega, manual simples e 30 dias de ajustes inclusos.",
  },
  {
    q: "Preciso trocar de sistema?",
    a: "Na maioria dos casos, não. Começamos conectando o que você já tem — WhatsApp, planilhas, ERP e e-mail. Só propomos sistema novo quando ele resolve melhor.",
  },
  {
    q: "O sistema e os dados ficam com quem?",
    a: "Com você: contas e dados no nome da sua empresa, histórico acessível e mensalidade sem fidelidade forçada. Você continua no Acompanha porque quer, não porque ficou refém.",
  },
  {
    q: "Vocês atendem só imobiliárias?",
    a: "Não. Imobiliária é um dos nossos produtos em produção. Construímos automações, agentes e sistemas para qualquer PME que vende e atende pelo WhatsApp.",
  },
  {
    q: "Quanto tempo leva para ver resultado?",
    a: "Volta pra Casa: 7 dias, com relatório. Piloto: até 30 dias, com meta combinada antes. Sistema sob medida: primeira versão típica em 4–8 semanas, com entregas curtas no caminho.",
  },
  {
    q: "E a LGPD?",
    a: "Acesso só ao necessário, por perfil, histórico do que o agente fez e tratamento conforme a LGPD. Campanha de reativação só para quem já foi seu cliente ou pediu orçamento, com saída fácil (“responda SAIR”).",
  },
  {
    q: "Depois da entrega, vocês somem?",
    a: "Não. Toda entrega inclui treinamento, manual e 30 dias de ajustes. Depois, o Kelmor Acompanha mantém tudo rodando com monitoramento, suporte no WhatsApp e relatório mensal de resultado — sem fidelidade forçada.",
  },
];
