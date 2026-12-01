import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // build enxuto para o container Docker da VPS (server.js + dependências mínimas)
  output: "standalone",
  cacheComponents: true,
  // desligado: com ele, slugs inexistentes em /projetos respondiam 200 em vez de 404
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
