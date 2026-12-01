export const site = {
  name: "FlowAI Scale",
  domain: "flowaiscale.tech",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === "production" ? "https://flowaiscale.tech" : "http://localhost:3000"),
  founder: "João Lemos",
  location: "Campina Grande-PB",
  copyrightYear: 2026,
  githubUser: "joaolemos01",
  whatsapp: {
    number: "5583986783915",
    display: "(83) 98678-3915",
    defaultMessage: "Olá, João! Vim pelo site da FlowAI Scale e quero agendar um diagnóstico.",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/joao-lemos-111475360/",
    github: "https://github.com/joaolemos01",
    instagram: "https://instagram.com/flowaiscale",
    instagramHandle: "@flowaiscale",
  },
} as const;
