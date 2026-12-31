import { siteMessages } from "@/components/home/contact";
import type { Project } from "@/components/home/content";

/**
 * Páginas de produto (kelmor.online/<slug>), uma por anúncio.
 * Para criar outra: adicione o item aqui, a tela em PortfolioVisuals.tsx e o card em `projects` (home/content.ts).
 * Só entra função que o sistema já tem.
 */
export type ProductPageData = {
  slug: string;
  name: string;
  visual: Project["id"];
  live?: boolean;
  /** <title> e description da página */
  title: string;
  description: string;
  headline: [string, string];
  sub: string;
  cta: string;
  message: string;
  pain: { title: string; items: string[] };
  featuresTitle: string;
  features: { title: string; desc: string }[];
  stepsTitle: string;
  steps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  closing: string;
};

export const productPages = {
  crm: {
    slug: "crm",
    name: "Kelmor CRM",
    visual: "crm",
    live: true,
    title: "Kelmor CRM — Vendas no WhatsApp, organizadas do primeiro oi ao fechamento",
    description: "CRM para quem vende pelo WhatsApp: conversas do time num lugar só, funil de vendas, follow-up, campanhas e relatórios.",
    headline: ["Sua venda acontece no WhatsApp.", "Seu controle também."],
    sub: "O Kelmor CRM junta as conversas do time, mostra em que etapa cada cliente está e quais viraram venda.",
    cta: "Quero conhecer o CRM",
    message: siteMessages.crm,
    pain: {
      title: "Quantas vendas morreram numa conversa sem resposta?",
      items: [
        "O cliente pediu preço e ninguém voltou a falar com ele.",
        "Cada vendedor no seu celular, e você sem ver nada.",
        "No fim do mês, ninguém sabe o que vendeu pelo WhatsApp.",
      ],
    },
    featuresTitle: "Do primeiro oi à venda, tudo na mesma tela.",
    features: [
      { title: "WhatsApp do time inteiro", desc: "Todos atendem no mesmo sistema, com filas por setor e histórico de cada cliente." },
      { title: "Funil de vendas", desc: "Arraste o cliente de etapa e veja quem está perto de fechar." },
      { title: "Follow-up em dia", desc: "Tarefas, agenda e mensagens agendadas para ninguém ser esquecido." },
      { title: "Automações", desc: "Monte fluxos que respondem e encaminham o atendimento sozinhos." },
      { title: "Campanhas", desc: "Chame a base de volta com mensagens em lote, no horário que você escolher." },
      { title: "Relatórios e metas", desc: "Acompanhe atendimentos, vendas e metas do time em números." },
    ],
    stepsTitle: "Como começa",
    steps: [
      { title: "Você chama no WhatsApp", desc: "Conta como seu time vende hoje." },
      { title: "A gente mostra funcionando", desc: "Você vê o sistema com um exemplo do seu negócio." },
      { title: "Seu número entra no sistema", desc: "Conectamos o WhatsApp, montamos o funil e treinamos o time." },
    ],
    faqs: [
      { q: "Preciso trocar de número?", a: "Não. Você conecta o número que já usa." },
      { q: "Funciona com mais de um vendedor?", a: "Sim. O time atende no mesmo sistema, cada um com seu acesso." },
      { q: "Preciso instalar alguma coisa?", a: "Não. Ele abre no navegador. Se preferir, tem aplicativo para Windows e Linux." },
      { q: "Quanto custa?", a: "Depende do tamanho do time e do que você vai usar. Chame no WhatsApp e você recebe o valor antes de decidir." },
    ],
    closing: "Pare de perder venda dentro do WhatsApp.",
  },
  financas: {
    slug: "financas",
    name: "Kelmor Finanças",
    visual: "financas",
    live: true,
    title: "Kelmor Finanças — Dinheiro, tarefas, agenda e metas num lugar só",
    description: "Organize a vida pessoal e profissional num app só: finanças, tarefas, agenda, metas, treinos e estudos, com assistente de IA.",
    headline: ["Sua vida está em cinco apps.", "Traga para um só."],
    sub: "Finanças, tarefas, agenda e metas no mesmo lugar. Você anota em segundos e enxerga o mês inteiro.",
    cta: "Quero organizar minha vida",
    message: siteMessages.financas,
    pain: {
      title: "Tarefas num lugar, agenda em outro, hábitos e finanças em mais dois.",
      items: [
        "Você abre vários apps e continua sem saber como está o mês.",
        "O boleto vence e você só lembra no dia seguinte.",
        "O salário entra, some, e você não sabe para onde foi.",
      ],
    },
    featuresTitle: "Um app. O mês inteiro na sua frente.",
    features: [
      { title: "Para onde vai seu dinheiro", desc: "Receitas, despesas e contas a pagar por categoria, com aviso do que vai vencer." },
      { title: "Limite de gastos", desc: "Defina quanto gastar em cada categoria e receba o aviso antes de estourar." },
      { title: "Assistente de IA", desc: "Escreva “gastei 45 no mercado” ou mande a foto da nota. Ele prepara, você confere e lança." },
      { title: "Lance pelo Telegram", desc: "Mande texto, áudio, foto ou PDF da fatura sem abrir o app." },
      { title: "Tarefas e agenda", desc: "Quadros, prazos e compromissos junto das contas do mês." },
      { title: "Metas, treinos e estudos", desc: "Acompanhe sua evolução fora do dinheiro também." },
    ],
    stepsTitle: "Como começa",
    steps: [
      { title: "Você chama no WhatsApp", desc: "A gente libera o seu acesso." },
      { title: "Escolhe o que quer ver", desc: "Ligue só as áreas que vai usar. O resto sai do menu." },
      { title: "Lança o primeiro gasto", desc: "Digitando, por foto ou pelo Telegram." },
    ],
    faqs: [
      { q: "Serve para o pessoal e para a empresa?", a: "Sim, com uma conta para cada. Assim o dinheiro da casa não se mistura com o do negócio. Para empresas, veja o Kelmor Finanças para Empresas." },
      { q: "A IA lança coisas sozinha?", a: "Não. Ela prepara o lançamento e nada é gravado antes de você confirmar." },
      { q: "Preciso usar tudo?", a: "Não. Você escolhe as áreas que aparecem no menu e muda quando quiser." },
      { q: "Quanto custa?", a: "Chame no WhatsApp e a gente te passa o valor antes de você começar." },
    ],
    closing: "Feche os cinco apps. Abra um.",
  },
  "financas-empresas": {
    slug: "financas-empresas",
    name: "Kelmor Finanças para Empresas",
    visual: "empresas",
    live: true,
    title: "Kelmor Finanças para Empresas — Descubra onde sua empresa está sangrando",
    description: "Gestão financeira para empresas: lucro por loja, DRE, fluxo de caixa, vendas, clientes e comissões da equipe num sistema só.",
    headline: ["Sua empresa vende.", "Mas o dinheiro está ficando?"],
    sub: "Veja o lucro de verdade, loja por loja, e ache o que está sangrando o caixa antes do fim do mês.",
    cta: "Quero estancar meu caixa",
    message: siteMessages.financasEmpresas,
    pain: {
      title: "Faturar bem e terminar o mês no vermelho tem motivo.",
      items: [
        "Você sabe quanto vendeu, mas não quanto sobrou.",
        "Uma loja dá lucro e paga o prejuízo da outra, sem ninguém ver.",
        "A conta aparece de surpresa e o caixa não estava pronto.",
      ],
    },
    featuresTitle: "O financeiro inteiro, sem planilha.",
    features: [
      { title: "Lucro por loja", desc: "Veja qual dá lucro, qual está no vermelho e o que está pesando." },
      { title: "DRE e ponto de equilíbrio", desc: "O resultado do mês pronto e quanto você precisa vender para empatar." },
      { title: "Fluxo de caixa", desc: "O que entrou, o que saiu e a previsão dos próximos 6 meses." },
      { title: "Vendas", desc: "Lance à mão, importe a planilha ou receba direto do seu PDV por API." },
      { title: "Clientes", desc: "Cadastro com histórico e quanto cada um já comprou." },
      { title: "Equipe", desc: "Comissões, metas, bônus e ranking calculados no sistema." },
    ],
    stepsTitle: "Como começa",
    steps: [
      { title: "Você chama no WhatsApp", desc: "Conta como controla o financeiro hoje." },
      { title: "A gente monta sua empresa", desc: "Lojas, categorias, equipe e entrada das vendas." },
      { title: "Você vê o primeiro mês", desc: "Com lucro, despesas e o que precisa de ajuste." },
    ],
    faqs: [
      { q: "Tenho só uma loja. Serve?", a: "Sim. DRE, fluxo de caixa, vendas, clientes e equipe funcionam com uma ou várias." },
      { q: "Conecta com o meu PDV?", a: "Conecta com PDV que consiga enviar dados por API. Se o seu só exporta relatório, você importa a planilha." },
      { q: "Substitui meu contador?", a: "Não. Ele mostra o resultado para você decidir. Impostos e obrigações continuam com o contador." },
      { q: "Quanto custa?", a: "Depende do tamanho da operação. Chame no WhatsApp e você recebe o valor antes de decidir." },
    ],
    closing: "Descubra para onde está indo o seu lucro.",
  },
  conciliador: {
    slug: "conciliador",
    name: "Kelmor Conciliador",
    visual: "conciliador",
    title: "Kelmor Conciliador — O sistema diz que entrou. Caiu no banco?",
    description: "Confere automaticamente se o dinheiro que o seu sistema registrou bate com o que caiu no banco e mostra só as diferenças.",
    headline: ["O sistema diz que entrou.", "Caiu no banco?"],
    sub: "O Kelmor Conciliador confere os dois automaticamente e mostra só as diferenças para você resolver.",
    cta: "Quero conferir meu caixa",
    message: siteMessages.conciliador,
    pain: {
      title: "Conferir extrato linha por linha não é trabalho de gente.",
      items: [
        "Horas comparando o sistema com o banco, todo mês.",
        "Um valor não bate e começa a caça ao erro.",
        "O que passa batido vira dinheiro perdido.",
      ],
    },
    featuresTitle: "Você só olha o que não bateu.",
    features: [
      { title: "Confere sozinho", desc: "Compara o que o sistema registrou com o que caiu no banco." },
      { title: "Mostra só a diferença", desc: "O que bateu sai da frente. Sobra o que precisa de atenção." },
      { title: "Você decide", desc: "O programa aponta o problema. Quem resolve é você." },
    ],
    stepsTitle: "Como começa",
    steps: [
      { title: "Você chama no WhatsApp", desc: "Conta qual sistema e qual banco você usa." },
      { title: "A gente confere o seu caso", desc: "Vemos como os seus dados saem do sistema e do banco." },
      { title: "Você recebe as diferenças", desc: "Uma lista curta, no lugar do extrato inteiro." },
    ],
    faqs: [
      { q: "Funciona com o meu sistema e o meu banco?", a: "Depende de como cada um fornece os dados. Diga quais você usa e a gente confirma antes de você contratar." },
      { q: "Ele mexe no meu dinheiro?", a: "Não. Ele só compara os registros e mostra o que não bate." },
      { q: "Quanto custa?", a: "Depende do seu sistema e do volume. Chame no WhatsApp e você recebe o valor antes de decidir." },
    ],
    closing: "Pare de caçar diferença no extrato.",
  },
} satisfies Record<string, ProductPageData>;

export type ProductSlug = keyof typeof productPages;
