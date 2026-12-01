# FlowAI Scale Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site de página única da FlowAI Scale com soluções em abas, cases em duas camadas (projetos curados com captura navegável + feed automático do GitHub), stack, sobre o fundador e conversão contínua para WhatsApp.

**Architecture:** Next.js App Router com Server Components por padrão; conteúdo em `content/*.ts` tipado; feed do GitHub buscado no servidor com revalidação de 1h (ISR na Vercel); interatividade (abas, filtro, diagrama, navbar, FAB, alternância de captura) em Client Components isolados.

**Tech Stack:** Node 26, Next.js 16.4.x, React 19, TypeScript, Tailwind CSS 4.3.x, `motion` 14.x (Framer Motion), `lucide-react`, `simple-icons`, Vitest (unidade), Playwright (e2e + script de captura).

**Spec:** `docs/superpowers/specs/2026-12-01-flowai-site-design.md`

## Global Constraints

- Idioma: `pt-BR` em `<html lang>`, copy e metadata.
- Tokens (Tailwind `@theme`): `bg #080C11`, `surface #101820`, `surface-2 #18222C`, `line rgba(255,255,255,0.08)`, `text #E8EEF3`, `muted #8A9AA8`, `accent #38A9E1`, `accent-ink #04121B`, `brand-deep #1943D3`, `brand-glow #A4F7FF`.
- Gradiente `brand-deep → accent → brand-glow` só no símbolo da logo e no FlowDiagram.
- Fonte única Archivo (variável, eixos `wght` e `wdth`) via `next/font/google`; display em `wdth` 118–125 peso 700 tracking −0.02em; corpo 17px/1.6; JetBrains Mono só dentro do FlowDiagram e do ApiTerminal.
- Escala tipográfica: 14 · 17 · 21 · 27 · 34 · 43 · 54 · 68 px; H1 do hero `clamp(2.5rem, 6vw, 4.25rem)`.
- Raios: painéis 20px, cards 14px, botões 10px, chips `9999px`.
- Copy: sentence case; sem rótulos em caixa-alta; sem destacar palavra isolada em títulos; sem "→" em botões; sem métricas numéricas de impacto inventadas.
- WhatsApp: `5583986783915`; exibição `(83) 98678-3915`. Mensagem padrão: `Olá, João! Vim pelo site da FlowAI Scale e quero agendar um diagnóstico.`
- URLs: LinkedIn `https://www.linkedin.com/in/joao-lemos-111475360/`, GitHub `https://github.com/joaolemos01`, Instagram `https://instagram.com/flowaiscale` (`@flowaiscale`).
- `NEXT_PUBLIC_SITE_URL` (fallback `http://localhost:3000`); `GITHUB_TOKEN` opcional.
- Movimento: só o FlowDiagram anima sem ação do usuário; um reveal discreto por título de seção; `prefers-reduced-motion` desliga ambos.
- Acessibilidade: foco visível em `accent` (outline 2px, offset 2px), contraste AA, sem overflow horizontal em 390px.
- **Nunca commitar** `curriculo-joao-lemos.pdf.pdf` nem `logo-flowai.png.jpeg` (dados pessoais / arte com marca d'água): ficam no `.gitignore`.

## Review Focus

1. API do GitHub fora do ar ou com limite estourado no build → o build não falha e a seção mostra o estado vazio com link para o perfil. (Task 3, Task 8)
2. Repo com `description`, `language` ou `homepage` nulos → card renderiza sem "null", sem link de demo e sem chip de linguagem vazio. (Task 3, Task 8)
3. `/projetos/slug-inexistente` → página 404, não erro 500. (Task 9)
4. Viewport 390px → nenhuma seção (diagrama, abas, molduras) gera rolagem horizontal. (Task 14)
5. `prefers-reduced-motion: reduce` → FlowDiagram renderiza estático no estado final, sem pulso. (Task 6)

---

### Task 1: Scaffold, tokens, fontes e harness de testes

**Files:**
- Create: projeto Next (`package.json`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `tsconfig.json`, `next.config.ts`), `vitest.config.ts`, `playwright.config.ts`, `e2e/smoke.spec.ts`, `.gitignore`, `.env.example`
- Move: `foto-joao-lemos.jpeg` → `public/foto-joao-lemos.jpg`

**Interfaces:**
- Produces: classes Tailwind dos tokens (`bg-bg`, `bg-surface`, `bg-surface-2`, `border-line`, `text-text`, `text-muted`, `text-accent`, `bg-accent`, `text-accent-ink`); variáveis CSS `--font-archivo`, `--font-mono`; scripts npm `dev`, `build`, `start`, `test` (vitest run), `e2e` (playwright test).

- [ ] **Step 1:** O diretório não está vazio (docs, .git, imagens). Rodar `npx create-next-app@16.4 _scaffold --ts --tailwind --app --eslint --no-src-dir --import-alias "@/*" --use-npm`, mover o conteúdo de `_scaffold/` para a raiz (sem sobrescrever `.git`/`docs`) e apagar `_scaffold/`.
- [ ] **Step 2:** `npm i motion lucide-react simple-icons` e `npm i -D vitest @vitejs/plugin-react @playwright/test` + `npx playwright install chromium`.
- [ ] **Step 3:** `.gitignore` acrescenta `curriculo-joao-lemos.pdf.pdf`, `logo-flowai.png.jpeg`, `.env*.local`. `.env.example` com `NEXT_PUBLIC_SITE_URL=` e `GITHUB_TOKEN=`.
- [ ] **Step 4:** `app/globals.css` com `@theme` contendo os tokens das Global Constraints, `scroll-behavior: smooth` (desligado sob `prefers-reduced-motion`), estilo global de `:focus-visible`. `app/layout.tsx` com `lang="pt-BR"`, Archivo (`axes: ['wdth']`) e JetBrains Mono como variáveis, `body` em `bg-bg text-text`.
- [ ] **Step 5: Escrever teste e2e de fumaça**

```ts
// e2e/smoke.spec.ts
test('home carrega em pt-BR com fundo base', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(8, 12, 17)');
});
```
`playwright.config.ts`: `webServer: { command: 'npm run build && npm run start', port: 3000 }`, projetos `desktop` (1440×900) e `mobile` (390×844).
- [ ] **Step 6:** `npm run e2e -- smoke` → PASS nos dois projetos.
- [ ] **Step 7:** Commit `chore: scaffold Next.js com tokens, fontes e testes`.

### Task 2: Configuração do site e links de WhatsApp

**Files:**
- Create: `content/site.ts`, `lib/whatsapp.ts`, `lib/whatsapp.test.ts`

**Interfaces:**
- Produces: `site: { name: 'FlowAI Scale'; url: string; whatsapp: { number: '5583986783915'; display: '(83) 98678-3915'; defaultMessage: string }; links: { linkedin; github; instagram; instagramHandle: '@flowaiscale' }; githubUser: 'joaolemos01'; location: 'Campina Grande-PB' }`; `whatsappLink(message?: string): string`.

- [ ] **Step 1: Teste**

```ts
expect(whatsappLink()).toBe('https://wa.me/5583986783915?text=' + encodeURIComponent(site.whatsapp.defaultMessage));
expect(whatsappLink('Quero um projeto assim: Betânia & cia')).toContain('text=Quero%20um%20projeto%20assim%3A%20Bet%C3%A2nia%20%26%20cia');
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `content/site.ts` (`url` de `process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'`) e `whatsappLink` com `encodeURIComponent`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: config do site e links de WhatsApp`.

### Task 3: Cliente do GitHub (feed do laboratório)

**Files:**
- Create: `lib/github.ts`, `lib/github.test.ts`, `lib/format.ts`, `lib/format.test.ts`

**Interfaces:**
- Produces:
  - `type LabRepo = { name: string; title: string; description: string | null; language: string | null; tags: string[]; url: string; homepage: string | null; isFork: boolean; pushedAt: string }`
  - `normalizeRepos(raw: unknown[]): LabRepo[]` — pura: mantém só repos com topic `portfolio`, remove `portfolio` de `tags`, `homepage` vazio vira `null`, ordena por `pushedAt` desc.
  - `getLabRepos(): Promise<LabRepo[]>` — `fetch('https://api.github.com/users/joaolemos01/repos?per_page=100', { headers: Accept + Authorization se GITHUB_TOKEN, next: { revalidate: 3600 } })`; resposta não-ok ou exceção → `[]` (nunca lança).
  - `humanizeRepoName(name: string): string` e `relativeTimePtBR(iso: string, now?: Date): string` em `lib/format.ts`.

- [ ] **Step 1: Testes**

```ts
// lib/format.test.ts
expect(humanizeRepoName('api-notificacoes-design-patterns')).toBe('Api Notificacoes Design Patterns');
expect(relativeTimePtBR('2026-11-28T10:00:00Z', new Date('2026-12-01T10:00:00Z'))).toBe('atualizado há 3 dias');
expect(relativeTimePtBR('2026-12-01T09:00:00Z', new Date('2026-12-01T10:00:00Z'))).toBe('atualizado hoje');

// lib/github.test.ts
const raw = [
  { name: 'a', topics: ['portfolio','java'], pushed_at: '2026-11-20T00:00:00Z', description: null, language: null, homepage: '', fork: false, html_url: 'u/a' },
  { name: 'b', topics: ['portfolio'], pushed_at: '2026-11-30T00:00:00Z', description: 'd', language: 'HTML', homepage: 'https://x.com', fork: true, html_url: 'u/b' },
  { name: 'c', topics: [], pushed_at: '2026-12-01T00:00:00Z', description: 'x', language: 'Go', homepage: null, fork: false, html_url: 'u/c' },
];
const out = normalizeRepos(raw);
expect(out.map(r => r.name)).toEqual(['b', 'a']);
expect(out[1]).toMatchObject({ tags: ['java'], homepage: null, description: null, language: null });
expect(out[0].isFork).toBe(true);
// Review Focus 1
vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 403 }));
await expect(getLabRepos()).resolves.toEqual([]);
vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
await expect(getLabRepos()).resolves.toEqual([]);
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar. `relativeTimePtBR`: "hoje", "ontem", "há N dias", "há N meses", "há N anos" com `Intl.RelativeTimeFormat('pt-BR')` ou cálculo manual, sempre prefixado por "atualizado".
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: cliente do GitHub para o feed do laboratório`.

### Task 4: Marca (símbolo SVG e Logo)

**Files:**
- Create: `public/brand/flowai-mark.svg`, `components/brand/Logo.tsx`, `app/icon.svg`

**Interfaces:**
- Produces: `<Logo variant?: 'full' | 'mark' className?: string />` — `full` = símbolo + wordmark "FLOWAI" (`text-text`) "SCALE" (`text-accent`) em Archivo `wdth` 125 peso 700.

- [ ] **Step 1:** Desenhar o símbolo em SVG (viewBox 0 0 64 64) recriando o "F" em fita dupla com a seta ascendente e o check, a partir de `logo-flowai.png.jpeg`; traço com `linearGradient` `#1943D3 → #38A9E1 → #A4F7FF`. Mesmo SVG em `app/icon.svg` (favicon).
- [ ] **Step 2:** Implementar `Logo` com `aria-label="FlowAI Scale"` e o SVG inline.
- [ ] **Step 3:** Verificação visual: renderizar temporariamente em `app/page.tsx`, abrir `npm run dev`, capturar tela e comparar lado a lado com o JPEG original; ajustar até a silhueta bater.
- [ ] **Step 4:** Commit `feat: símbolo da marca em SVG e componente Logo`.

### Task 5: Primitivos de UI, Navbar, Footer e WhatsApp flutuante

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/Badge.tsx`, `components/ui/Chip.tsx`, `components/ui/Section.tsx`, `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`, `components/layout/WhatsAppFab.tsx`, `e2e/layout.spec.ts`
- Modify: `app/layout.tsx`, `app/page.tsx`

**Interfaces:**
- Consumes: `site`, `whatsappLink`, `Logo`.
- Produces: `Button({ href, variant: 'primary' | 'ghost', external?, children })`; `Section({ id, title, intro?, children })` — renderiza `<section id>` com `<h2>` e o reveal único do título (motion, `useReducedMotion` desliga); IDs de âncora: `inicio`, `solucoes`, `cases`, `stack`, `sobre`. `page.tsx` monta `<section id="inicio">` placeholder do hero com `data-hero`.

- [ ] **Step 1: Testes**

```ts
test('navbar leva às seções e CTA abre WhatsApp', async ({ page }) => {
  await page.goto('/');
  for (const [label, id] of [['Soluções','solucoes'],['Cases','cases'],['Stack','stack'],['Sobre','sobre']])
    await expect(page.getByRole('navigation').getByRole('link', { name: label }).first()).toHaveAttribute('href', `#${id}`);
  await expect(page.getByRole('link', { name: 'Agendar diagnóstico' }).first()).toHaveAttribute('href', /wa\.me\/5583986783915/);
});
test('FAB aparece só depois do hero', async ({ page }) => {
  await page.goto('/');
  const fab = page.getByRole('link', { name: 'Conversar no WhatsApp' });
  await expect(fab).toBeHidden();
  await page.locator('#cases').scrollIntoViewIfNeeded();
  await expect(fab).toBeVisible();
});
test('footer tem contatos', async ({ page }) => {
  await page.goto('/');
  const f = page.getByRole('contentinfo');
  await expect(f).toContainText('@flowaiscale');
  await expect(f).toContainText('(83) 98678-3915');
});
```
- [ ] **Step 2:** `npm run e2e -- layout` → FAIL.
- [ ] **Step 3:** Implementar. Navbar: fixa, `backdrop-blur`, `bg-bg/70`, borda `line` após 8px de scroll, link ativo via `IntersectionObserver`; mobile (<768px) com botão de menu que abre sheet (fecha em Esc e ao clicar num link). FAB: `IntersectionObserver` no `[data-hero]`, ícone `MessageCircle`, `aria-label="Conversar no WhatsApp"`. Footer conforme spec 5.7. Seções vazias temporárias com os IDs para os testes de âncora.
- [ ] **Step 4:** `npm run e2e -- layout` → PASS.
- [ ] **Step 5:** Commit `feat: navbar, footer e WhatsApp flutuante`.

### Task 6: Hero e FlowDiagram

**Files:**
- Create: `components/hero/Hero.tsx`, `components/hero/FlowDiagram.tsx`, `content/hero.ts`, `e2e/hero.spec.ts`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `heroContent = { badge, title, subtitle, primaryCta, secondaryCta }` e `flowSteps: { id: 'lead'|'agent'|'db'|'conversion'; label: string; payload: string }[]`.

Copy exata:
- badge: `Engenharia de Software & Automação Inteligente`
- title: `Tire o gargalo da sua operação. Deixe a escala fluir.`
- subtitle: `Agentes de IA, automações com n8n, integrações e sistemas sob medida em Python, Java e Cloud — para sua empresa atender, vender e operar 24/7 sem depender de trabalho manual.`
- primaryCta: `Falar com especialista no WhatsApp` · secondaryCta: `Explorar soluções & cases` (`#solucoes`)
- flowSteps: `Lead · WhatsApp` / `"Quero orçamento para 3 lojas"`; `Agente IA` / `intenção: orçamento · confiança 0,87`; `Postgres / CRM` / `INSERT INTO leads (origem, intenção) …`; `Conversão` / `Reunião marcada às 14h`.

- [ ] **Step 1: Testes**

```ts
test('hero com headline e CTAs', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tire o gargalo da sua operação. Deixe a escala fluir.');
  await expect(page.getByRole('link', { name: 'Falar com especialista no WhatsApp' })).toHaveAttribute('href', /wa\.me/);
  await expect(page.getByRole('link', { name: 'Explorar soluções & cases' })).toHaveAttribute('href', '#solucoes');
});
test('diagrama estático com movimento reduzido', async ({ browser }) => { // Review Focus 5
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage(); await page.goto('/');
  const d = page.getByTestId('flow-diagram');
  await expect(d).toHaveAttribute('data-animated', 'false');
  await expect(d.getByText('Reunião marcada às 14h')).toBeVisible();
});
```
- [ ] **Step 2:** `npm run e2e -- hero` → FAIL.
- [ ] **Step 3:** Implementar. Layout 12 colunas: texto cols 1–6, diagrama 7–12; em <1024px o diagrama vai abaixo dos CTAs. FlowDiagram (client): 4 nós verticais em vidro (`surface/60`, borda `line`), conectores SVG com pulso no gradiente da marca percorrendo a linha em ~8s por ciclo; o payload de cada nó aparece quando o pulso chega; o último conector dobra para cima-direita ecoando a seta da logo. `useInView` pausa fora da tela; `useReducedMotion` → `data-animated="false"` e todos os payloads visíveis. Diagrama `aria-hidden`, com `<p className="sr-only">` descrevendo o fluxo.
- [ ] **Step 4:** `npm run e2e -- hero` → PASS.
- [ ] **Step 5:** Commit `feat: hero com diagrama de fluxo animado`.

### Task 7: Soluções em abas

**Files:**
- Create: `content/solutions.ts`, `components/sections/Solutions.tsx`, `e2e/solutions.spec.ts`

**Interfaces:**
- Produces: `type Solution = { id: 'agentes'|'processos'|'backend'; tab: string; problem: string; deliverables: string[]; capabilities: string[]; tech: string[]; whatsappMessage: string }`; `solutions: Solution[]`.

Abas (rótulos exatos): `Agentes de IA & Atendimento Autônomo`, `Orquestração de Processos & Integrações`, `Engenharia Backend, Dados & Cloud`. Conteúdo conforme spec 5.3; `capabilities` descreve o que o sistema passa a fazer, sem números.

- [ ] **Step 1: Testes**

```ts
test('abas trocam painel por clique e teclado', async ({ page }) => {
  await page.goto('/#solucoes');
  const tabs = page.getByRole('tab');
  await expect(tabs).toHaveCount(3);
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
  await tabs.nth(0).focus(); await page.keyboard.press('ArrowDown');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('n8n');
  await page.keyboard.press('End');
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel').getByRole('link', { name: /Pedir diagnóstico/ })).toHaveAttribute('href', /wa\.me/);
});
```
- [ ] **Step 2:** FAIL. **Step 3:** Implementar padrão WAI-ARIA tabs (tablist vertical no desktop com `aria-orientation="vertical"`, setas ↑↓ e ←→, Home/End, roving tabindex); no mobile, tablist horizontal rolável. Troca de painel com `AnimatePresence` curto (opacity/y 8px, 200ms). CTA `Pedir diagnóstico desta área` usa `whatsappLink(solution.whatsappMessage)`.
- [ ] **Step 4:** PASS. **Step 5:** Commit `feat: seção de soluções em abas`.

### Task 8: Cases — projetos entregues e laboratório

**Files:**
- Create: `content/projects.ts`, `components/sections/Cases.tsx`, `components/sections/ProjectCard.tsx`, `components/sections/LabGrid.tsx` (client), `components/sections/LabCard.tsx`, `e2e/cases.spec.ts`, `e2e/fixtures/github.ts`
- Modify: `lib/github.ts` (honrar `GITHUB_API_BASE` para o e2e)

**Interfaces:**
- Consumes: `getLabRepos`, `LabRepo`, `humanizeRepoName`, `relativeTimePtBR`.
- Produces:
  - `type Project = { slug: string; title: string; context: string; summary: string; challenge: string; architecture: string; impact: string; stack: string[]; liveUrl?: string; repoName?: string; captures?: { desktop: string; mobile: string }; apiExample?: { request: string; response: string } }`
  - `projects: Project[]` (1 entrada: `slug: 'betania-advocacia'`, `title: 'Betânia Batista Advocacia'`, `liveUrl: 'https://betaniabatistaadvocacia.com.br'`, `repoName: 'site-betania-advocacia'`, textos de desafio/arquitetura/impacto da spec 5.4, `captures: { desktop: '/projects/betania-advocacia/desktop.webp', mobile: '/projects/betania-advocacia/mobile.webp' }`)
  - `getProject(slug: string): Project | undefined`
  - `lib/github.ts`: base URL = `process.env.GITHUB_API_BASE ?? 'https://api.github.com'`.

- [ ] **Step 1: Testes** — `e2e/fixtures/github.ts` sobe um servidor HTTP local (porta 4010) que responde à rota de repos com fixture de 5 repos: com topic `portfolio` — `site-betania-advocacia` (HTML), `api-notificacoes-design-patterns` (Java), `dio-spring-boot-learning-track` (Java, fork), `repo-nulo` (`description/language/homepage` nulos); sem o topic — `repo-oculto` ou com 403 conforme variável; o `webServer` do Playwright exporta `GITHUB_API_BASE=http://localhost:4010`.

```ts
test('projeto entregue abre página própria', async ({ page }) => {
  await page.goto('/#cases');
  await page.getByRole('link', { name: 'Ver projeto: Betânia Batista Advocacia' }).click();
  await expect(page).toHaveURL(/\/projetos\/betania-advocacia$/);
});
test('laboratório filtra por linguagem', async ({ page }) => {
  await page.goto('/#cases');
  const lab = page.getByTestId('lab-grid');
  await expect(lab.getByRole('article')).toHaveCount(4);
  await expect(lab).not.toContainText('repo-oculto');
  await lab.getByRole('button', { name: 'Java' }).click();
  await expect(lab.getByRole('article')).toHaveCount(2);
  await expect(lab.getByRole('button', { name: 'Java' })).toHaveAttribute('aria-pressed', 'true');
});
test('repo com campos nulos não mostra lixo', async ({ page }) => { // Review Focus 2
  await page.goto('/#cases');
  const card = page.getByTestId('lab-card-repo-nulo');
  await expect(card).not.toContainText('null');
  await expect(card.getByRole('link', { name: 'Ver demo' })).toHaveCount(0);
});
test('fork marcado e link para case', async ({ page }) => {
  await page.goto('/#cases');
  await expect(page.getByTestId('lab-card-dio-spring-boot-learning-track')).toContainText('Trilha de estudos');
  await expect(page.getByTestId('lab-card-site-betania-advocacia').getByRole('link', { name: 'Ver case' })).toHaveAttribute('href', '/projetos/betania-advocacia');
});
```
Mais um teste em projeto Playwright separado com a fixture em modo 403 (Review Focus 1): o texto `Os projetos estão sendo publicados no GitHub` aparece com link para `https://github.com/joaolemos01`, e o build terminou sem erro.
- [ ] **Step 2:** FAIL. **Step 3:** Implementar. `Cases` (server) chama `getLabRepos()` e renderiza: subtítulo "Projetos entregues" + `ProjectCard`s grandes (prévia = topo da captura desktop recortada, link `Ver projeto: <title>`), depois "Do laboratório" + `LabGrid` com chips de linguagem derivados dos repos (só linguagens não nulas) e "Todos". `app/page.tsx` exporta `revalidate = 3600`.
- [ ] **Step 4:** PASS. **Step 5:** Commit `feat: cases com projetos entregues e feed do GitHub`.

### Task 9: Página do projeto com captura navegável

**Files:**
- Create: `app/projetos/[slug]/page.tsx`, `app/projetos/[slug]/not-found.tsx`, `components/project/BrowserFrame.tsx`, `components/project/PhoneFrame.tsx`, `components/project/ScrollCapture.tsx`, `components/project/ViewportToggle.tsx` (client), `components/project/ApiTerminal.tsx`, `e2e/project.spec.ts`

**Interfaces:**
- Consumes: `projects`, `getProject`, `whatsappLink`, `site`.
- Produces: `generateStaticParams()` a partir de `projects`; `dynamicParams = false`; `generateMetadata` com título `${project.title} · FlowAI Scale`.

- [ ] **Step 1: Testes**

```ts
test('captura navegável alterna desktop/mobile e rola', async ({ page }) => {
  await page.goto('/projetos/betania-advocacia');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Betânia Batista Advocacia');
  await expect(page.getByTestId('browser-frame')).toContainText('betaniabatistaadvocacia.com.br');
  const scroller = page.getByTestId('capture-scroll');
  await scroller.evaluate(el => el.scrollTo(0, 600));
  expect(await scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  await page.getByRole('radio', { name: 'Mobile' }).check();
  await expect(page.getByTestId('phone-frame')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Abrir site real' })).toHaveAttribute('href', 'https://betaniabatistaadvocacia.com.br');
  await expect(page.getByRole('link', { name: 'Ver código' })).toHaveAttribute('href', 'https://github.com/joaolemos01/site-betania-advocacia');
  await expect(page.getByRole('link', { name: 'Quero um projeto assim' })).toHaveAttribute('href', /wa\.me/);
});
test('slug inexistente dá 404', async ({ page }) => { // Review Focus 3
  const res = await page.goto('/projetos/nao-existe');
  expect(res?.status()).toBe(404);
});
```
- [ ] **Step 2:** FAIL. **Step 3:** Implementar. `ScrollCapture`: contêiner com altura fixa (desktop 70vh, mobile 640px), `overflow-y: auto`, `overscroll-behavior: contain`, `tabIndex={0}` com `aria-label="Captura do site, role para navegar"`, `next/image` com largura real da captura. `ViewportToggle`: radiogroup `Desktop` / `Mobile`. Se `apiExample` existir e não houver `captures`, renderiza `ApiTerminal` (JetBrains Mono, request e response). Seção Desafio → Arquitetura → Impacto em três blocos sequenciais.
- [ ] **Step 4:** PASS (com capturas placeholder até a Task 10). **Step 5:** Commit `feat: página de projeto com captura navegável`.

### Task 10: Script de captura e capturas da Betânia

**Files:**
- Create: `scripts/capture.ts`, `public/projects/betania-advocacia/desktop.webp`, `public/projects/betania-advocacia/mobile.webp`
- Modify: `package.json` (script `capture`: `tsx scripts/capture.ts`; `npm i -D tsx sharp`)

**Interfaces:**
- Consumes: `projects` (lê `liveUrl` pelo slug).
- Produces: CLI `npm run capture -- <slug>` → grava `public/projects/<slug>/{desktop,mobile}.webp`.

- [ ] **Step 1:** Implementar: Playwright chromium, viewport 1440×900 e 390×844 (`deviceScaleFactor` 2 no mobile), `waitUntil: 'networkidle'`, rolar até o fim para disparar lazy-load, `fullPage: true`, converter para WebP qualidade 80 com `sharp`, largura máxima 1440 (desktop) e 780 (mobile). Slug desconhecido ou sem `liveUrl` → mensagem `Projeto "<slug>" não encontrado ou sem liveUrl` e exit 1.
- [ ] **Step 2:** `npm run capture -- betania-advocacia` → dois arquivos criados; abrir e conferir visualmente que a página inteira foi capturada.
- [ ] **Step 3:** `npm run capture -- xyz` → exit 1 com a mensagem acima.
- [ ] **Step 4:** `npm run e2e -- project` → PASS com as capturas reais.
- [ ] **Step 5:** Commit `feat: script de captura e capturas do case Betânia`.

### Task 11: Stack e Sobre o fundador

**Files:**
- Create: `content/stack.ts`, `content/founder.ts`, `components/sections/Stack.tsx`, `components/sections/Founder.tsx`, `e2e/about.spec.ts`

**Interfaces:**
- Produces: `stackGroups: { title: 'Em produção' | 'Em formação'; items: { name: string; icon?: string /* slug simple-icons */; note?: string }[] }[]`; `founder = { name: 'João Lemos'; role: 'Fundador & Engenheiro'; title; pas: string[] /* parágrafos, com **negrito** markdown */; timeline: { period: string; label: string }[]; certifications: { name: string; status: 'concluída' | 'em andamento' }[]; education: string }`.

Dados:
- Em produção: n8n, Python, Java, PostgreSQL / Supabase, SQL, JavaScript, HTML, Docker, APIs REST, LLMs. Em formação: AWS Cloud (`certificação em andamento`), C++ (`autodidata`). Itens sem ícone no `simple-icons` usam monograma (2 letras em Archivo expanded).
- Título e os 4 parágrafos PAS **literais** do briefing (spec 5.6).
- Timeline: `2018–2019` Atendimento e vendas de serviços financeiros · `2020–2022` Vendedor especialista no varejo · `2022–2025` Gestão comercial e pipeline de vendas · `2025–2026` Operação, estoque e mapeamento de gargalos · `Hoje` Fundador da FlowAI Scale.
- Certificações: Automações com n8n (concluída), CI&T — Java AI Copilot (concluída), AWS Cloud (em andamento). Formação: Engenharia Elétrica e Eletrônica — UNINASSAU.

- [ ] **Step 1: Testes**

```ts
test('stack separa produção e formação', async ({ page }) => {
  await page.goto('/#stack');
  const s = page.locator('#stack');
  await expect(s.getByRole('heading', { name: 'Em formação' })).toBeVisible();
  await expect(s).toContainText('certificação em andamento');
  await expect(s).toContainText('autodidata');
});
test('sobre tem título PAS, foto e redes', async ({ page }) => {
  await page.goto('/#sobre');
  const s = page.locator('#sobre');
  await expect(s.getByRole('heading', { level: 2 })).toHaveText('Engenharia de Software & Automação Inteligente: Transformando Gargalos Operacionais em Escala Previsível');
  await expect(s.getByRole('img', { name: 'João Lemos' })).toBeVisible();
  await expect(s.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/joao-lemos-111475360/');
  await expect(s.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/joaolemos01');
});
```
- [ ] **Step 2:** FAIL. **Step 3:** Implementar. Negritos do PAS via parser mínimo de `**…**` → `<strong>` (sem lib de markdown). Founder: coluna esquerda foto (≤320px, `next/image`, `alt="João Lemos"`) + timeline como `<ol>` + certificações; coluna direita título, PAS, botões LinkedIn/GitHub e CTA de WhatsApp.
- [ ] **Step 4:** PASS. **Step 5:** Commit `feat: seções stack e sobre o fundador`.

### Task 12: Trilho de fluxo (progresso)

**Files:**
- Create: `components/layout/FlowRail.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1:** Implementar (client, só ≥1280px): linha vertical fina fixa na margem esquerda (`line`), com preenchimento no gradiente da marca proporcional a `useScroll().scrollYProgress`, e um nó por seção (`solucoes`, `cases`, `stack`, `sobre`) que acende em `accent` quando a seção está ativa; nós são links com `aria-label` do nome da seção. Sob movimento reduzido, o preenchimento atualiza sem suavização.
- [ ] **Step 2:** Verificação: `npm run dev`, captura em 1440px no topo e no meio da página; o trilho não sobrepõe conteúdo do container de 1200px; some em 1024px.
- [ ] **Step 3:** Commit `feat: trilho de progresso da página`.

### Task 13: SEO técnico

**Files:**
- Create: `app/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, `components/seo/JsonLd.tsx`, `e2e/seo.spec.ts`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Testes**

```ts
test('metadata e dados estruturados', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/FlowAI Scale/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /opengraph-image/);
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent() ?? '{}');
  expect(ld['@graph'].map((n: any) => n['@type'])).toEqual(expect.arrayContaining(['Organization', 'Person']));
  expect((await request.get('/sitemap.xml')).ok()).toBe(true);
  expect(await (await request.get('/sitemap.xml')).text()).toContain('/projetos/betania-advocacia');
  expect((await request.get('/robots.txt')).ok()).toBe(true);
});
```
- [ ] **Step 2:** FAIL. **Step 3:** Implementar. `metadata`: `metadataBase: new URL(site.url)`, title template `%s · FlowAI Scale`, default `FlowAI Scale — Automação Inteligente, Agentes de IA e Engenharia de Software`, description a partir do subtitle do hero, `openGraph.locale: 'pt_BR'`, canonical. OG image 1200×630 em `bg`, símbolo + headline do hero em Archivo. JSON-LD `@graph` com `Organization` (nome, url, logo, sameAs Instagram) e `Person` (João Lemos, jobTitle `Fundador & Engenheiro`, worksFor, sameAs LinkedIn/GitHub).
- [ ] **Step 4:** PASS. **Step 5:** Commit `feat: SEO técnico (metadata, OG, JSON-LD, sitemap)`.

### Task 14: Verificação final responsiva e de qualidade

**Files:**
- Create: `e2e/responsive.spec.ts`

- [ ] **Step 1: Teste** (Review Focus 4)

```ts
for (const path of ['/', '/projetos/betania-advocacia'])
  test(`sem overflow horizontal em ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw).toBeLessThanOrEqual(cw);
  });
```
- [ ] **Step 2:** `npm run e2e` (suíte inteira) → PASS; `npm test` → PASS; `npm run build` sem erros nem warnings de tipo.
- [ ] **Step 3:** Capturas de tela da home e da página de projeto em 1440px e 390px; revisar contra a spec (hierarquia, um só momento de impacto, nada de caixa-alta em rótulos, acento usado só em ação/destaque) e corrigir o que destoar.
- [ ] **Step 4:** Lighthouse (Chrome DevTools ou `npx lighthouse http://localhost:3000 --preset=desktop`) → Performance, SEO e Acessibilidade ≥ 95; registrar os números no resumo final.
- [ ] **Step 5:** Commit `test: verificação responsiva e ajustes finais`.
