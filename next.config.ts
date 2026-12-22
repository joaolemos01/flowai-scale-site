import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * CSP sem nonce (mantém as páginas estáticas/ISR): scripts só do próprio domínio.
 * 'unsafe-inline' é necessário para o payload inline do React Server Components;
 * 'unsafe-eval' só em desenvolvimento.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // build enxuto para o container Docker da VPS (server.js + dependências mínimas)
  output: "standalone",
  // não anunciar o framework no cabeçalho X-Powered-By
  poweredByHeader: false,
  cacheComponents: true,
  // desligado: com ele, slugs inexistentes em /projetos respondiam 200 em vez de 404
  partialPrefetching: false,
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // arquivos do escritório com hash no nome: nunca mudam
      { source: "/escritorio/assets/:arquivo*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/escritorio/modelos/:arquivo*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/escritorio/pessoas/:arquivo*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
  // escritório 3D: site estático próprio, gerado em escritorio-flowai-scale e copiado para public/escritorio
  async rewrites() {
    return [{ source: "/escritorio", destination: "/escritorio/index.html" }];
  },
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
