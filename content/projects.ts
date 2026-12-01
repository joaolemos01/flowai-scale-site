export type Capture = { src: string; width: number; height: number };

export type Project = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  challenge: string;
  architecture: string;
  impact: string;
  stack: string[];
  liveUrl?: string;
  repoName?: string;
  captures?: { desktop: Capture; mobile: Capture };
  apiExample?: { request: string; response: string };
};

export const projects: Project[] = [
  {
    slug: "betania-advocacia",
    title: "Betânia Batista Advocacia",
    context: "Site institucional para cliente real",
    summary:
      "Presença online para um escritório de advocacia trabalhista e previdenciária de Campina Grande que atende clientes de todo o Brasil.",
    challenge:
      "O escritório precisava de uma presença online profissional, rápida e confiável, que passasse credibilidade e levasse o visitante direto para uma conversa no WhatsApp.",
    architecture:
      "HTML e CSS puros, sem JavaScript, com paleta 60-30-10 e variações da logo geradas por script. Publicado em container Docker com Nginx numa VPS gerenciada pelo Easypanel, com HTTPS automático (Traefik e Let's Encrypt) e cabeçalhos de segurança como CSP, HSTS e proteção contra clickjacking.",
    impact:
      "Site no ar em domínio próprio, com carregamento rápido, superfície de ataque mínima e contato direto pelo WhatsApp em todas as páginas.",
    stack: ["HTML5", "CSS3", "Docker", "Nginx", "VPS", "Easypanel", "Traefik"],
    liveUrl: "https://betaniabatistaadvocacia.com.br",
    repoName: "site-betania-advocacia",
    captures: {
      desktop: { src: "/projects/betania-advocacia/desktop.webp", width: 1440, height: 6984 },
      mobile: { src: "/projects/betania-advocacia/mobile.webp", width: 499, height: 16000 },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function caseSlugByRepo(): Record<string, string> {
  return Object.fromEntries(projects.filter((p) => p.repoName).map((p) => [p.repoName as string, p.slug]));
}
