# FlowAI Scale — site oficial

Site e portfólio da **FlowAI Scale**, empresa de automação inteligente, agentes de IA e engenharia de software fundada por **João Lemos** em Campina Grande-PB.

**Produção:** https://flowaiscale.tech

## Destaques

- **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**, com Server Components por padrão e interatividade isolada em poucos Client Components.
- **Cache Components (`'use cache'` + `cacheLife('hours')`)**: a seção "Do laboratório" lê a API do GitHub e mostra sozinha os repositórios com o topic `portfolio`, revalidando a cada hora. Se o GitHub falhar, a última versão boa continua no ar.
- **Captura navegável de projetos**: cada projeto entregue tem página própria com a captura da página inteira dentro de uma moldura de navegador ou de celular, gerada por um script Playwright (`npm run capture -- <slug>`).
- **Diagrama de fluxo animado** no hero (Lead → Agente IA → Postgres/CRM → Conversão) com Motion, respeitando `prefers-reduced-motion`.
- **Acessibilidade**: abas WAI-ARIA com teclado, menu mobile com foco preso, foco visível, contraste AA.
- **SEO técnico**: metadata, imagem Open Graph gerada no servidor, JSON-LD (`Organization` + `Person`), sitemap e robots.
- **Testes**: Vitest (unidade) e Playwright (ponta a ponta em desktop e mobile, com API do GitHub simulada).
- **Deploy**: imagem Docker multi-stage (`output: "standalone"`) numa VPS com Easypanel e HTTPS automático.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16, React 19, TypeScript |
| Estilo e movimento | Tailwind CSS 4, Motion, Lucide, Simple Icons |
| Dados | API REST do GitHub (cache de 1h) |
| Testes | Vitest, Playwright |
| Infraestrutura | Docker, VPS, Easypanel (Traefik + Let's Encrypt) |

## Rodando localmente

```bash
npm install
npm run dev          # http://localhost:3000
```

Variáveis (opcionais em desenvolvimento), veja `.env.example`:

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública usada em canonical, sitemap e Open Graph. Em produção, o padrão é `https://flowaiscale.tech`. |
| `GITHUB_TOKEN` | Opcional. Aumenta o limite de requisições à API do GitHub. |

## Testes

```bash
npm test             # unidade (Vitest)
npm run e2e          # ponta a ponta (Playwright: build de produção + API do GitHub simulada)
npm run lint
```

## Adicionando um projeto entregue

1. Crie a entrada em `content/projects.ts` (slug, textos de desafio/arquitetura/impacto, stack, `liveUrl`, `repoName`).
2. Gere as capturas: `npm run capture -- <slug>` (o script imprime as dimensões para preencher `captures`).
3. Para aparecer também em "Do laboratório", adicione o topic `portfolio` ao repositório no GitHub.

## Estrutura

```
app/            rotas (home, /projetos/[slug]), metadata, OG image, sitemap, robots
components/     brand, hero, layout, sections, project, ui, seo
content/        textos e dados do site (editáveis sem mexer nos componentes)
lib/            GitHub, WhatsApp, formatação
scripts/        capture.ts (capturas dos projetos)
e2e/            testes Playwright
docs/           design e plano de implementação
```

## Deploy (Docker)

```bash
docker build -t flowai-scale .
docker run -p 3000:3000 flowai-scale
```

---

Desenvolvido por [João Lemos](https://www.linkedin.com/in/joao-lemos-111475360/) · [FlowAI Scale](https://flowaiscale.tech) · [@flowaiscale](https://instagram.com/flowaiscale)
