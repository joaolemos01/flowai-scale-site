# Deploy na VPS (Easypanel) — flowaiscale.tech

O site roda como um container Docker construído pelo `Dockerfile` da raiz (Next.js `standalone`, porta 3000). O Easypanel puxa o repositório do GitHub, faz o build e publica com HTTPS automático (Traefik + Let's Encrypt), do mesmo jeito que o site da Betânia.

## 1. DNS do domínio

No painel onde o domínio `flowaiscale.tech` foi registrado, crie:

| Tipo | Nome | Valor | TTL |
|---|---|---|---|
| A | `@` | IP público da VPS | 300 (ou automático) |
| CNAME | `www` | `flowaiscale.tech` | 300 (ou automático) |

Se o registrador tiver um registro A/AAAA padrão (página de "parking"), apague-o. A propagação costuma levar de alguns minutos a poucas horas. Para conferir: `nslookup flowaiscale.tech` deve devolver o IP da VPS.

## 2. App no Easypanel

1. No projeto do Easypanel, **Create Service → App**, nome `flowai-scale`.
2. **Source → GitHub**: conecte a conta (se ainda não estiver) e escolha o repositório `joaolemos01/flowai-scale-site`, branch `main`.
3. **Build → Dockerfile**, caminho `Dockerfile`.
4. **Environment** (opcional, mas recomendado):
   ```
   NEXT_PUBLIC_SITE_URL=https://flowaiscale.tech
   GITHUB_TOKEN=<token pessoal só com leitura pública, opcional>
   ```
   `NEXT_PUBLIC_SITE_URL` já tem esse valor por padrão no Dockerfile; só mude se trocar de domínio. O `GITHUB_TOKEN` evita o limite de 60 requisições/hora da API do GitHub (crie em GitHub → Settings → Developer settings → Fine-grained tokens, sem nenhuma permissão extra).
5. **Domains**: adicione `flowaiscale.tech` e `www.flowaiscale.tech`, **porta 3000**, HTTPS ligado. Se o Easypanel oferecer, redirecione `www` para o domínio sem `www`.
6. **Deploy**. O primeiro build leva alguns minutos.
7. Ative o **Auto Deploy** para publicar a cada push no `main`.

## 3. Conferência depois do deploy

- `https://flowaiscale.tech` abre com cadeado (HTTPS).
- A seção "Do laboratório" lista os repositórios com o topic `portfolio`.
- `https://flowaiscale.tech/projetos/betania-advocacia` abre a captura navegável.
- `https://flowaiscale.tech/sitemap.xml` e `/robots.txt` respondem.
- Compartilhe o link no WhatsApp/LinkedIn para ver a imagem de prévia (Open Graph).
- Opcional: cadastre o domínio no Google Search Console e envie o `sitemap.xml`.

## Observações

- O cache do feed do GitHub fica no disco do container e é refeito a cada deploy. Com uma única instância, não precisa de configuração extra.
- Para testar a imagem localmente: `docker build -t flowai-scale . && docker run -p 3000:3000 flowai-scale`.
