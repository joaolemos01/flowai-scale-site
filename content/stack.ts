export type StackItem = { name: string; icon?: string; monogram?: string; note?: string };
export type StackGroup = { title: "Em produção" | "Em formação"; description: string; items: StackItem[] };

export const stackIntro =
  "As ferramentas que uso no dia a dia para entregar, e as que estou estudando agora. Sem selo que não se sustenta numa conversa técnica.";

export const stackGroups: StackGroup[] = [
  {
    title: "Em produção",
    description: "Uso em projetos entregues e em automações rodando.",
    items: [
      { name: "n8n", icon: "n8n" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "openjdk" },
      { name: "PostgreSQL / Supabase", icon: "postgresql" },
      { name: "SQL", monogram: "SQL" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML", icon: "html5" },
      { name: "Docker", icon: "docker" },
      { name: "APIs REST", monogram: "API" },
      { name: "LLMs", monogram: "IA" },
    ],
  },
  {
    title: "Em formação",
    description: "Estudando agora, com prática em projetos de laboratório.",
    items: [
      { name: "AWS Cloud", monogram: "AWS", note: "certificação em andamento" },
      { name: "C++", icon: "cplusplus", note: "autodidata" },
    ],
  },
];
