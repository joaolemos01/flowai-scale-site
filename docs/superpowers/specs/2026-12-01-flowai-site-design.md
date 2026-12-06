# FlowAI Scale — site oficial e portfólio · Design

Data: 2026-12-01 · Autor do design: Claude, com aprovação de João Lemos

## 1. Intenção e porquê

Site de página única da **FlowAI Scale** (automação inteligente, agentes de IA, engenharia de software) que serve dois públicos ao mesmo tempo:

- **Dono de empresa / B2B local** — precisa entender em segundos que a FlowAI Scale elimina gargalos operacionais. Ação desejada: chamar no WhatsApp para um diagnóstico.
- **Recrutador tech** — precisa ver prova técnica real e um engenheiro que aprende rápido. Ação desejada: abrir GitHub/LinkedIn.

Referências: agilidade e foco em autoridade individual do portfólio `alissonlimadev.com`; peso institucional e soluções orientadas a resultado da `softexpert.com/pt-BR`.

### Objetivos
- Conversão para WhatsApp em todos os pontos da página (navbar, hero, cada aba de solução, Sobre, botão flutuante).
- Projetos do GitHub aparecem sozinhos no site, sem editar código.
- Credibilidade: tudo o que o site afirma se sustenta numa conversa ou entrevista.
- Rápido (Lighthouse ≥ 95 em performance/SEO/acessibilidade), responsivo, mobile-first.

### Não-objetivos
- Posts do LinkedIn no site (**cancelado** pelo João).
- Blog, área de cliente, formulário de contato com backend, multi-idioma.
- Cases detalhados de clientes nesta versão (serão adicionados depois).

### Anti-objetivos (fracasso mesmo que "funcione")
- Métricas inventadas ("+300% de conversão"), selos de segurança/cloud sem certificação, logos de clientes que não existem.
- Visual de template genérico de SaaS.
- Site lento por causa de animação.

## 2. Restrições e insumos

- Stack obrigatória: Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide.
- Arquivos na raiz: `logo-flowai.png.jpeg` (mockup JPEG com fundo grafite e marca d'água do Gemini — **não usável diretamente**), `foto-joao-lemos.jpeg` (301×404 px — boa para avatar até ~320 px), `curriculo-joao-lemos.pdf.pdf`.
- GitHub: `joaolemos01`. Repositórios públicos hoje: `site-betania-advocacia` (HTML), `api-notificacoes-design-patterns` (Java), `dio-spring-boot-learning-track` (Java, fork da trilha DIO). Nenhum tem *topics*, descrição completa ou link de demo ainda.
- Contatos: WhatsApp `5583933003576` / `(83) 93300-3576` (atualizado em 2026-12-06); Instagram `@flowaiscale`; LinkedIn `https://www.linkedin.com/in/joao-lemos-111475360/`; GitHub `https://github.com/joaolemos01`.
- Dados do currículo para enriquecer "Sobre": trajetória comercial (Bompreço 2018–19 → Magazine Luiza 2020–22 → gestor/representante comercial 2022–25 → operação/estoque na Mega Giro 2025–26), certificações **Automações com n8n** e **CI&T — Java AI Copilot**, formação em Engenharia Elétrica e Eletrônica (UNINASSAU), base em Campina Grande-PB.
- AWS: **curso em andamento**. C++: **autodidata**.

## 3. Abordagens consideradas

**Origem dos projetos**
| Abordagem | Trade-off | Decisão |
|---|---|---|
| Lista manual num arquivo `cases.ts` | Total controle, mas exige editar código a cada projeto | Descartada |
| Todos os repositórios públicos automaticamente | Zero esforço, mas vaza forks/testes | Descartada |
| **API do GitHub filtrada pelo topic `portfolio`** | Um clique por repo no GitHub; nada vaza | **Escolhida pelo João** |

**Posts do LinkedIn** — embed manual, widget pago ou fluxo n8n → **cancelado**.

**Renderização**
| Abordagem | Trade-off | Decisão |
|---|---|---|
| Export 100% estático | Mais simples, mas projetos só atualizam com novo deploy | Descartada |
| Busca no navegador do visitante | Sempre atualizado, mas pior SEO e flash de carregamento | Descartada |
| **ISR na Vercel (revalida a cada 1h)** | Página estática rápida + atualização automática; requer hospedagem com suporte a ISR | **Escolhida (decisão do Claude)** |

## 4. Identidade visual

### Paleta 60-30-10 (amostrada dos pixels da logo)
| Token | Hex | Papel |
|---|---|---|
| `bg` | `#080C11` | 60% — fundo base |
| `surface` | `#101820` | 30% — cards, painéis |
| `surface-2` | `#18222C` | 30% — elevação, hover de superfície |
| `line` | `rgba(255,255,255,0.08)` | bordas 1px |
| `text` | `#E8EEF3` | texto primário |
| `muted` | `#8A9AA8` | texto secundário |
| `accent` | `#B9FC01` | 10% — CTAs, foco, estados ativos, dados-chave (definido pelo João em 2026-12-01; antes `#38A9E1`) |
| `accent-hover` | `#CDFF4A` | hover dos botões de destaque |
| `brand` | `#38A9E1` | azul da logo: só no wordmark "SCALE" e no gradiente da marca |
| `accent-ink` | `#04121B` | texto sobre botão `accent` |
| `brand-deep` → `brand-glow` | `#1943D3` → `#A4F7FF` | gradiente da logo; **só** no símbolo e no diagrama do hero |

Regra: o acento nunca é usado como decoração de fundo nem em mais de um elemento por bloco além do CTA.

### Tipografia
Uma família: **Archivo** (variável, eixos de peso e largura — `next/font/google`).
- Display: Archivo largura 118–125 (*expanded*), peso 700, tracking −0.02em — conversa com o wordmark largo da logo.
- Texto: Archivo largura 100, peso 400, 17px / 1.6, linhas ≤ 72 caracteres.
- Escala (razão 1.25): 14 · 17 · 21 · 27 · 34 · 43 · 54 · 68 px; H1 do hero em `clamp(2.5rem, 6vw, 4.25rem)`.
- Monoespaçada (JetBrains Mono) **apenas** dentro do diagrama do hero, onde representa payloads reais de dados.
- Sem caixa-alta em rótulos, sem destacar uma palavra isolada no título, sem "→" em botões.

### Princípios
1. **Um momento de impacto:** o diagrama vivo do hero. Todo o resto é calmo e disciplinado.
2. **A página é um fluxo:** a linha de conexão do diagrama continua como um trilho fino na margem esquerda (só desktop), com um nó em cada seção — funciona como indicador de progresso de leitura.
3. **Honestidade como diferencial:** "em produção" vs. "em formação"; capacidades descritas, não métricas inventadas.
4. **Raios por hierarquia:** painéis 20px, cards 14px, botões 10px, chips totalmente arredondados. Glassmorphism só na navbar e nos nós do diagrama.
5. **Fundo vivo:** camada fixa só em CSS com a malha de pontos do canvas deslizando devagar e duas luzes difusas (azul da marca e um toque do verde de destaque) flutuando em ciclos de 38–52s; parada com `prefers-reduced-motion`.
6. **Movimento:** o diagrama anima em loop; nas seções, apenas um reveal discreto do título (sem stagger em cada card). Interações (abas, filtros) animam para mostrar o que mudou. `prefers-reduced-motion` → diagrama estático no estado final, sem reveals.

## 5. Estrutura da página

```
┌ NAVBAR (fixa, vidro) ─────────────────────────────────────────────┐
│ [símbolo + FLOWAI SCALE]   Soluções  Cases  Stack  Sobre  [Agendar diagnóstico] │
└───────────────────────────────────────────────────────────────────┘
┌ HERO ─────────────────────────────┬───────────────────────────────┐
│ badge: Engenharia de Software &   │  ┌ Lead · WhatsApp ────────┐  │
│        Automação Inteligente      │  │ "quero orçamento p/ 3   │  │
│ H1 (2–3 linhas, expanded)         │  │  lojas"                 │  │
│ sub (IA, n8n, Cloud, sob medida)  │  └──────────┬──────────────┘  │
│ [Falar com especialista no WA]    │  ┌ Agente IA ┴─────────────┐  │
│ [Explorar soluções & cases]       │  │ intenção: orçamento ·87 │  │
│                                   │  └──────────┬──────────────┘  │
│                                   │  ┌ Postgres / CRM ─────────┐  │
│                                   │  │ INSERT INTO leads …     │  │
│                                   │  └──────────┬──────────────┘  │
│                                   │  ┌ Conversão ┴────────── ↗ ┐  │
│                                   │  │ reunião marcada 14h     │  │
└───────────────────────────────────┴───────────────────────────────┘
  (mobile: diagrama abaixo dos CTAs, mesmo fluxo vertical)
┌ SOLUÇÕES ─────────────────────────────────────────────────────────┐
│ [aba 1]  │  Problema que resolve                                  │
│ [aba 2]  │  O que entregamos (3–4 itens)                          │
│ [aba 3]  │  Tecnologias (chips)   [Pedir diagnóstico desta área]  │
└───────────────────────────────────────────────────────────────────┘
  (mobile: abas viram seletor horizontal rolável acima do painel)
┌ CASES ────────────────────────────────────────────────────────────┐
│ Projetos entregues                                                │
│ [ card grande: Betânia Advocacia · prévia · Ver projeto ]         │
│                                   → /projetos/betania-advocacia   │
│ Do laboratório (GitHub, automático)                               │
│ filtros: Todos · Java · HTML …                                    │
│ [card] [card] [card]   ← ordenados por último push                │
└───────────────────────────────────────────────────────────────────┘
┌ /projetos/[slug] ─────────────────────────────────────────────────┐
│ ← voltar     Título · contexto        [Desktop | Mobile]          │
│ ┌ ● ● ●  betaniabatistaadvocacia.com.br ──────────────────────┐   │
│ │  captura da página inteira, rolável dentro da moldura       │   │
│ └─────────────────────────────────────────────────────────────┘   │
│ Desafio → Arquitetura → Impacto · stack · [Abrir site] [Código]   │
└───────────────────────────────────────────────────────────────────┘
┌ STACK ────────────────────────────────────────────────────────────┐
│ Em produção: n8n · Python · Java · PostgreSQL/Supabase · SQL ·    │
│              JavaScript · HTML · Docker · APIs REST · LLMs        │
│ Em formação: AWS Cloud (certificação em andamento) · C++          │
└───────────────────────────────────────────────────────────────────┘
┌ SOBRE O FUNDADOR ─────────────────────────────────────────────────┐
│ [foto]        │ Título + texto PAS (literal do briefing)          │
│ trajetória    │ [LinkedIn] [GitHub]                               │
│ certificações │                                                   │
└───────────────────────────────────────────────────────────────────┘
┌ FOOTER ─ logo · Instagram · WhatsApp · LinkedIn · GitHub · ©2026 ─┐
                                                   (WhatsApp flutuante ●)
```

Alinhamento: texto sempre à esquerda; nada centralizado exceto o footer em mobile. Grid de 12 colunas, container máx. 1200px.

### 5.1 Navbar
Fixa, `backdrop-blur` + `bg/70%` + borda inferior `line` que aparece após 8px de scroll. Links com rolagem suave para âncoras (`#solucoes`, `#cases`, `#stack`, `#sobre`) e indicação da seção ativa. Mobile: menu em sheet com os mesmos links e o CTA. CTA "Agendar diagnóstico" abre WhatsApp com mensagem pré-preenchida.

### 5.2 Hero
- Badge: "Engenharia de Software & Automação Inteligente".
- H1 proposto (João pode trocar): **"Tire o gargalo da sua operação. Deixe a escala fluir."**
- Sub proposto: "Agentes de IA, automações com n8n, integrações e sistemas sob medida em Python, Java e Cloud — para sua empresa atender, vender e operar 24/7 sem depender de trabalho manual."
- CTAs: primário "Falar com especialista no WhatsApp"; secundário "Explorar soluções & cases" (rola para `#solucoes`).
- **FlowDiagram** (SVG + Framer Motion): 4 nós verticais; um pulso no gradiente da logo percorre a linha; cada nó exibe um payload curto que aparece ao ser alcançado; o último trecho da linha dobra para cima-direita, ecoando a seta da logo. Ciclo ~8s. Pausa quando fora da viewport. `aria-hidden` com uma descrição textual equivalente para leitores de tela.

### 5.3 Soluções (abas, padrão WAI-ARIA tabs com setas do teclado)
Cada aba: problema, o que entregamos, tecnologias, CTA de WhatsApp com mensagem específica da área.
1. **Agentes de IA & Atendimento Autônomo** — WhatsApp, triagem e qualificação de leads, agendamento, registro no CRM.
2. **Orquestração de Processos & Integrações** — n8n, webhooks, APIs REST, Google APIs, planilhas ↔ banco ↔ CRM.
3. **Engenharia Backend, Dados & Cloud** — APIs em Java/Spring e Python, PostgreSQL/Supabase, Docker/VPS, AWS.

Sem números de impacto. No lugar de "métricas", cada aba lista **o que o sistema passa a fazer** (ex.: "responde em segundos, inclusive fora do horário").

### 5.4 Cases — duas camadas

**A. Projetos entregues (curados, com página própria)**
- Fonte: `content/projects.ts`, uma entrada por projeto pronto: `slug`, título, cliente/contexto, resumo, `desafio`, `arquitetura`, `impacto` (qualitativo, sem números inventados), stack, URL de produção, URL do repo, capturas.
- Na home: cards grandes (hoje 1 — Betânia Batista Advocacia). Clicar abre `/projetos/[slug]` (rota estática via `generateStaticParams`).
- Página do projeto:
  - **Captura navegável:** moldura de navegador (barra com a URL real do projeto) contendo a captura da página inteira; o visitante rola dentro da moldura como se navegasse. Alternância **Desktop / Mobile** (moldura de celular no modo mobile). Imagens otimizadas via `next/image`, carregadas sob demanda.
  - Abaixo: Desafio → Arquitetura → Impacto (é uma sequência real, então a numeração/seta faz sentido aqui), stack em chips, botões "Abrir site real" e "Ver código".
  - CTA de WhatsApp: "Quero um projeto assim".
  - Metadata/OG próprios por projeto.
- Capturas geradas por script de desenvolvimento (`scripts/capture.ts`, Playwright): página inteira em 1440px e 390px, salvas em WebP em `public/projects/<slug>/desktop.webp` e `mobile.webp`. Roda manualmente (`npm run capture -- <slug>`) ao adicionar ou atualizar um projeto. Não roda no deploy.
- Para projetos sem interface (APIs), a moldura mostra um "terminal" com requisição e resposta de exemplo, definidos no próprio `projects.ts` (campo opcional `apiExample`).
- Sem iframe ao vivo: o site da Betânia bloqueia exibição em frame (`X-Frame-Options: DENY`, `frame-ancestors 'none'`) e essa proteção **não** será alterada.

Texto do case Betânia (rascunho a partir do README; João revisa):
- Desafio: escritório de advocacia trabalhista e previdenciária de Campina Grande precisava de presença online profissional, rápida e confiável para atender clientes de todo o Brasil.
- Arquitetura: HTML/CSS puros sem JavaScript, paleta 60-30-10, variações de logo geradas por script, container Docker + Nginx em VPS com Easypanel, HTTPS automático (Traefik/Let's Encrypt), cabeçalhos de segurança (CSP, HSTS, anti-clickjacking).
- Impacto: site no ar em domínio próprio, carregamento rápido, superfície de ataque mínima e contato direto via WhatsApp.

**B. Do laboratório (automático do GitHub)**
- Fonte: `GET https://api.github.com/users/joaolemos01/repos?per_page=100`, filtrar `topics` contendo `portfolio`, ordenar por `pushed_at` desc. Revalidação ISR: 3600s. `GITHUB_TOKEN` opcional (env) para evitar limite de requisições.
- Card compacto: nome humanizado (`api-notificacoes-design-patterns` → "API Notificações Design Patterns"), descrição, linguagem principal, demais topics como tags (exceto `portfolio`), "atualizado há X dias", links "Ver código" e "Ver demo" (se `homepage` existir). Forks recebem a marca "Trilha de estudos". Se o repo também estiver em `projects.ts`, o card ganha o link "Ver case".
- Filtro por linguagem (chips gerados a partir dos repos exibidos; "Todos" padrão).
- Estado vazio (nenhum repo com o topic, ou API falhou no primeiro build): mensagem "Os projetos estão sendo publicados no GitHub" + link para o perfil. Falha em revalidação mantém a última versão boa (comportamento padrão do ISR).

### 5.5 Stack
Dois grupos rotulados "Em produção" e "Em formação" (AWS com nota "certificação em andamento"; C++ com nota "autodidata"). Ícones de marca via `simple-icons` (Lucide não tem logos de marca); onde a marca não estiver disponível (ex.: AWS), usar monograma tipográfico.

### 5.6 Sobre o fundador
- Foto `foto-joao-lemos.jpeg` via `next/image`, recorte retrato, ≤ 320px.
- Título e texto PAS **literais** do briefing (negritos preservados).
- Coluna lateral de destaques: trajetória (linha do tempo real — vendas → gestão comercial → operação → engenharia de automação), certificações (n8n, CI&T Java AI Copilot, AWS em andamento), formação (Eng. Elétrica e Eletrônica — UNINASSAU), Campina Grande-PB.
- Botões LinkedIn e GitHub logo abaixo do texto.

### 5.7 Footer e conversão contínua
- Footer: símbolo + wordmark, Instagram `@flowaiscale`, WhatsApp `(83) 93300-3576`, LinkedIn, GitHub, "© 2026 FlowAI Scale · Campina Grande-PB".
- Botão flutuante de WhatsApp (canto inferior direito, `accent`), mensagem: "Olá, João! Vim pelo site da FlowAI Scale e quero agendar um diagnóstico." Aparece após o hero sair da tela, para não duplicar o CTA principal.

## 6. Arquitetura técnica

```
app/
  layout.tsx          fontes, metadata, JSON-LD
  page.tsx            compõe as seções; export const revalidate = 3600
  projetos/[slug]/page.tsx  página do projeto com captura navegável
  opengraph-image.tsx imagem OG gerada (logo + headline)
  sitemap.ts, robots.ts
components/
  layout/  Navbar, Footer, WhatsAppFab, FlowRail
  hero/    Hero, FlowDiagram
  sections/ Solutions, Cases (+ ProjectCard, LabCard, LabFilter), Stack, Founder
  project/ BrowserFrame, PhoneFrame, ScrollCapture, ViewportToggle, ApiTerminal
  ui/      Button, Badge, Chip, Section
content/
  site.ts        contatos, URLs, mensagens de WhatsApp
  solutions.ts   textos das 3 abas
  stack.ts       itens e grupos
  founder.ts     PAS, trajetória, certificações
  projects.ts    projetos entregues (curados)
scripts/
  capture.ts     Playwright: gera capturas desktop/mobile de um projeto
lib/
  github.ts      fetch + filtro + normalização (tipado)
  whatsapp.ts    monta link wa.me com texto codificado
public/
  brand/flowai-mark.svg, foto-joao-lemos.jpg
  projects/<slug>/desktop.webp, mobile.webp
```

- Server Components por padrão; Client Components só onde há interação (Navbar, abas, filtro, diagrama, FAB).
- Tailwind v4 com tokens da seção 4 em `@theme`.
- SEO: `metadata` pt-BR, OpenGraph/Twitter, canonical a partir de `NEXT_PUBLIC_SITE_URL`, JSON-LD `Organization` + `Person`.
- Acessibilidade: foco visível em `accent`, contraste AA, abas com teclado, `lang="pt-BR"`.
- Deploy: Vercel.

## 7. Logo
Recriar o símbolo (o "F" com seta) em SVG com o gradiente `#1943D3 → #38A9E1 → #A4F7FF`, fundo transparente. Wordmark em Archivo Expanded Bold: "FLOWAI" em `text` e "SCALE" em `accent` (o mesmo tratamento da logo original). O JPEG original não é usado no site.

## 8. Decisões tomadas pelo Claude (para o João revisar)
- ISR na Vercel em vez de export estático (necessário para o GitHub atualizar sozinho).
- Archivo como família única; JetBrains Mono só no diagrama.
- Headline e sub do hero (texto proposto, editável em `content/`).
- Trilho de progresso contínuo na margem (desktop).
- Forks com etiqueta "Trilha de estudos".
- Stack inclui Docker, APIs REST e LLMs (do currículo), além da lista do briefing.
- WhatsApp flutuante só aparece depois do hero.
- Domínio via variável de ambiente (`NEXT_PUBLIC_SITE_URL`) até o domínio ser definido.
- Capturas navegáveis geradas por Playwright em vez de iframe (escolha do João: captura navegável).
- Texto do case Betânia redigido a partir do README do repositório.
- Texto PAS mantido literal, incluindo "AWS Cloud".

## 9. Ação necessária do João (fora do código)
- Instalar e autenticar o `gh` (ou editar manualmente) para aplicar nos 3 repositórios: topic `portfolio`, descrição e campo "Website" — textos aprovados na conversa de 2026-12-01.
- Informar o domínio quando estiver definido.

## 10. Deixado para o construtor
Curvas exatas e timings do diagrama, ícones específicos por solução, microcopy de estados de hover/foco, implementação do menu mobile, tamanho exato dos breakpoints.
