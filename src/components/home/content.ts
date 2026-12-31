import {
  CalendarCheck,
  ChartColumn,
  FileCog,
  Headphones,
  Receipt,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

// ── Navegação ────────────────────────────────────────────────
// Todos os produtos, cada um com a sua página. Alimenta o menu "Produtos" e o rodapé.
export const products = [
  { name: "Kelmor CRM", href: "/crm-whatsapp", summary: "Para quem vende pelo WhatsApp" },
  { name: "Kelmor Finanças", href: "/financas", summary: "Organização pessoal e profissional" },
  { name: "Kelmor Finanças para Empresas", href: "/financas-empresas", summary: "Vendas, clientes e lucro por loja" },
  { name: "Kelmor Conciliador", href: "/conciliador", summary: "Confere o sistema com o banco" },
  { name: "CRM para Imobiliárias", href: "/imobiliarias", summary: "Para corretores e imobiliárias" },
];

export type NavItem = {
  label: string;
  /** Destino direto. Sem `links`, o item é um link simples. */
  href?: string;
  links?: { label: string; href: string; hint?: string }[];
  /** ids das <section> da HomePage que acendem este item no menu. */
  sections: string[];
};

export const navItems: NavItem[] = [
  { label: "Início", href: "#inicio", sections: ["inicio"] },
  {
    label: "Empresa",
    links: [
      { label: "Sobre a Kelmor", href: "#empresa" },
      { label: "Ofertas e preços", href: "#ofertas" },
      { label: "Agentes de IA", href: "#agentes" },
      { label: "Como funciona", href: "#como-funciona" },
    ],
    sections: ["ofertas", "agentes", "controle", "como-funciona", "empresa"],
  },
  { label: "Produtos", links: products.map((p) => ({ label: p.name, href: p.href, hint: p.summary })), sections: [] },
];

// ── Ofertas ("Por onde começar") ─────────────────────────────
// Preços e prazos confirmados em 31/12/2026.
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
