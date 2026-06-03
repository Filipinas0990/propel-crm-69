# Kelmor Chat — Design Spec
**Data:** 2026-06-01  
**Rota:** `/whatsapp` → `WhatsappPage.tsx`  
**Produto:** Kelmor Chat — assistente de IA no WhatsApp do corretor imobiliário

---

## Contexto

A `WhatsappPage.tsx` atual é um placeholder "em breve". Este spec define a substituição completa por uma landing page de vendas agressiva para o produto **Kelmor Chat** — assistente virtual que fica no WhatsApp do próprio corretor, responde leads 24h, qualifica e agenda visitas automaticamente.

**Objetivo principal da página:** Capturar leads e agendar demonstrações.  
**Público-alvo:** Corretores e imobiliárias brasileiras.  
**Dores atacadas:** (1) leads perdidos fora do horário, (2) sem tempo para qualificar cada lead, (3) lead que esfria antes do contato humano.

---

## Design System

Segue o padrão da landing principal com estas especificidades para o Kelmor Chat:

- **Hero:** dark (`#0a0a0a`) — diferencia visualmente do Speedchat (azul claro)
- **Brand color:** `#1452B0` (azul escuro), `#0f3d8a` (dark variant)
- **Alternância de seções:** dark → light → dark → light → grey → blue-soft → dark → CTA gradient → footer
- **Fontes e espaçamentos:** idênticos ao `ChatPage.tsx` (Speedchat)
- **Sem emojis** no corpo da página
- **Modal de agendamento:** reusar o componente `Modal` existente do `ChatPage.tsx` (3 steps + Supabase)
- **Navbar e Footer:** reusar os componentes `Navbar` e `KelmorLogo` existentes
- **Sticky CTA mobile:** mesmo padrão do Speedchat (fixo no bottom em mobile)

---

## Seções

### S1 — Hero (dark `#0a0a0a`)

**Estrutura:** AnnouncementBar azul + Navbar + grid 2 colunas (texto | chat mock)

**Announcement bar:** `"IA treinada com o conhecimento da sua imobiliária — responde como você, 24h por dia"`

**Badge:** ícone SVG Zap + pill `"kelmor Chat · Imobiliário"`

**Headline:**
```
Enquanto você dorme,
seu lead já escolheu
outro corretor.
```
- "outro corretor." em `#1452B0`

**Subtítulo:** `"Assistente de IA no seu próprio WhatsApp. Responde na hora, qualifica o lead e agenda a visita — enquanto você faz o que importa."`

**Social proof:** estrelas ★★★★★ + `"+800 corretores já usam · média 4.9"`

**CTA box** (card branco com sombra):
- Botão primário: `"Agendar demonstração gratuita →"` (abre Modal)
- Trust signal: ícone ShieldCheck + `"Sem alterar seu número atual"` / `"Configurado em menos de 10 minutos"`

**Visual direita:** card branco com conversa de WhatsApp simulada — lead perguntando sobre imóvel no Itaim, bot respondendo e agendando visita. Timestamp: `"02:34 — respondido automaticamente"` (reforça dor de fora do horário).

**Logo strip:** `"CORRETORES QUE JÁ USAM RECEBEM LEADS DE"` + logos: Zap Imóveis · OLX · VivaReal · ImóvelWeb · Loft

---

### S2 — Os 3 Momentos Que Custam Comissão (light `#f8f8f8`)

**Título:** `"3 momentos que custam comissão"`

**3 cards** com ícone, título da dor, descrição e stat de impacto:

| # | Título | Descrição | Stat |
|---|--------|-----------|------|
| 1 | Fora do horário | Lead chega às 23h, você responde amanhã de manhã. Concorrente respondeu às 23h05. | "78% dos leads convertem com quem responde primeiro" |
| 2 | Sem tempo para qualificar | Você atende 10 leads por dia mas só 2 têm perfil real. 8 tomam seu tempo e não compram. | "Corretor gasta 3h/dia com leads não qualificados" |
| 3 | Lead que esfria | Cliente pediu info, você prometeu enviar depois. Depois virou silêncio. | "Lead perde 80% do interesse em 1 hora sem resposta" |

---

### S3 — Sem o Chat vs Com o Chat (dark `#0a0a0a`)

**Título:** `"Esse sistema não é para qualquer corretor"`

**Tabela comparativa** (mesmo componente do Speedchat, adaptado):

| Sem Kelmor Chat | Com Kelmor Chat |
|-----------------|-----------------|
| Perde leads fora do horário comercial | Atende leads 24h/7 dias, no seu número atual |
| Gasta horas qualificando quem não vai comprar | Recebe só leads qualificados prontos para visita |
| Lead esfria antes do primeiro contato humano | Bot mantém o contato aquecido até você assumir |
| Depende de memória para fazer follow-up | Histórico completo de todas as conversas |

**CTA strip** ao final: `"Pronto para qualificar seus leads automaticamente?"` + botão azul

---

### S4 — Na Prática: Do Lead ao Agendamento (light branco)

**Título:** `"Na prática é assim:"`
**Subtítulo:** `"A história de um lead imobiliário do início ao fim"`

**5 steps** (mesmo componente de steps do Speedchat):
1. Lead chega via Zap Imóveis, OLX ou anúncio no WhatsApp
2. O Chat responde em menos de 2 minutos com as perguntas certas
3. Qualifica automaticamente: orçamento, tipo, região, urgência
4. Se qualificado: agenda a visita diretamente pelo WhatsApp
5. Você recebe a notificação com o lead já pronto para fechar

**Stats (3 colunas):** `+800 corretores` · `500k conversas/mês` · `97% satisfação`

---

### S5 — A Virada (cinza `#e8e8e8`)

**Badge:** `"A VIRADA"` (pill com borda vermelha)

**Headline:**
```
O problema não é você.
É que seu WhatsApp dorme.
```

**Copy:** `"Você não precisa de mais scripts ou mais ferramentas de CRM. Você precisa que alguém responda enquanto você não pode — e passe o lead pra você só quando estiver pronto para comprar."`

**Seta + link:** `"↓ VEJA COMO FUNCIONA"`

---

### S6 — Funcionalidades (blue-soft `#eff4ff`)

**Título:** `"Tudo que o Kelmor Chat faz pelo corretor"`

**Grid 3×2** de cards:

| Ícone | Título | Descrição |
|-------|--------|-----------|
| MessageSquare | Resposta 24h no WhatsApp | Nunca mais perca um lead por demora na resposta |
| Sparkles | Qualificação automática de leads | Filtra orçamento, tipo, região e urgência antes de chegar em você |
| Calendar | Agendamento de visitas | Marca visitas direto no WhatsApp sem precisar de você |
| History | Histórico completo de conversas | Todo o contexto do lead disponível antes do seu contato |
| Workflow | Integração com portais imobiliários | Zap, OLX, VivaReal e mais — leads entram direto no Chat |
| UserCheck | Transferência para atendimento humano | Você assume na hora certa, com o lead já aquecido |

---

### S7 — É Pra Você / Não É Pra Você (dark `#0a0a0a`)

**Título:** `"É pra você se..."`

**2 colunas:**

**É pra você se:**
- Você perde leads fora do horário comercial
- Seu time gasta horas qualificando quem não vai comprar
- Você usa WhatsApp como canal principal de vendas
- Quer escalar sem contratar mais corretores

**Não é pra você se:**
- Você não usa WhatsApp para captar leads
- Quer um sistema de CRM (veja o Kelmor Gestão)
- Prefere atender cada lead pessoalmente do início

**4 stats** abaixo: `<2min resposta média` · `3× mais visitas agendadas` · `0 setup técnico` · `seu número, não muda nada`

---

### S8 — CTA Final (gradient `#0f3d8a → #1452B0`)

**Headline:** `"Pronto para nunca mais perder um lead dormindo?"`  
**Subtítulo:** `"Conecte seu número atual e comece a qualificar leads em minutos."`  
**Botão:** `"Agendar demonstração gratuita →"` (fundo branco, texto azul escuro)

---

### S9 — Footer (dark `#05091a`)

Reusar o footer existente do `ChatPage.tsx` com os mesmos links de produtos e empresa. Nenhuma alteração necessária.

---

## Componentes Reutilizados

| Componente | Origem | Uso |
|-----------|--------|-----|
| `Modal` | `ChatPage.tsx` | Formulário 3 steps de agendamento + Supabase |
| `Navbar` | `@/components/Navbar` | Navegação principal |
| `KelmorLogo` | `@/components/KelmorLogo` | Footer |
| Sticky CTA mobile | `ChatPage.tsx` | Barra fixa bottom em mobile |

---

## Dados / Integrações

- **Supabase:** leads inseridos na tabela `leads` (mesmo comportamento do Modal do Speedchat)
- **WhatsApp mock:** conversa estática, sem integração real — apenas visual

---

## Constraints

- A regra de botões imutáveis aplica-se à landing principal (`Index.tsx`). Para esta página nova, os textos definidos neste spec são a fonte da verdade.
- Botões desta página: `"Agendar demo →"` (Navbar, componente existente), `"Agendar demonstração gratuita →"` (hero e seções internas), `"Agendar demonstração gratuita →"` (CTA final)
- Manter `export default WhatsappPage` e o arquivo em `src/pages/WhatsappPage.tsx`
- Rota `/whatsapp` já configurada no `App.tsx` — nenhuma alteração no roteamento
- Todo o código da página em um único arquivo (padrão do projeto para páginas de produto)
