/** summary: explicação em linguagem simples, para quem não é da área entender para que serve. */
export type StackItem = { name: string; icon?: string; monogram?: string; note?: string; summary: string };
export type StackGroup = { title: "Em produção" | "Em formação"; description: string; items: StackItem[] };

export const stackIntro =
  "As ferramentas que uso no dia a dia para entregar, e as que estou estudando agora. Sem selo que não se sustenta numa conversa técnica.";

export const stackHint = "Passe o mouse ou toque em uma habilidade para ver, em palavras simples, para que ela serve.";

export const stackGroups: StackGroup[] = [
  {
    title: "Em produção",
    description: "Uso em projetos entregues e em automações rodando.",
    items: [
      {
        name: "n8n",
        icon: "n8n",
        summary: "Liga seus sistemas e faz tarefas repetitivas sozinho, como responder, avisar e atualizar planilhas sem ninguém clicar.",
      },
      {
        name: "Python",
        icon: "python",
        summary: "Linguagem para criar automações, robôs que leem e organizam dados e integrações com inteligência artificial.",
      },
      {
        name: "Java",
        icon: "openjdk",
        summary: "Linguagem robusta para sistemas que precisam aguentar muito uso sem cair, muito usada por bancos e grandes empresas.",
      },
      {
        name: "PostgreSQL / Supabase",
        icon: "postgresql",
        summary: "O banco de dados: onde ficam guardados com segurança clientes, pedidos e o histórico do seu negócio.",
      },
      {
        name: "SQL",
        monogram: "SQL",
        summary: "A forma de “perguntar” aos dados, como: quantos clientes compraram este mês? Vira relatório em segundos.",
      },
      {
        name: "JavaScript",
        icon: "javascript",
        summary: "Dá vida aos sites: botões, formulários e telas que reagem na hora ao que o visitante faz.",
      },
      {
        name: "HTML",
        icon: "html5",
        summary: "A estrutura de toda página da internet: os textos, imagens e links que aparecem no navegador.",
      },
      {
        name: "Docker",
        icon: "docker",
        summary: "Empacota o sistema para rodar igual em qualquer servidor. Menos erro na hora de colocar no ar e de crescer.",
      },
      {
        name: "APIs REST",
        monogram: "API",
        summary: "A ponte que deixa dois sistemas conversarem, como o WhatsApp mandando os dados do cliente direto para o seu CRM.",
      },
      {
        name: "LLMs",
        monogram: "IA",
        summary: "Os modelos de inteligência artificial (como os do ChatGPT e do Claude) que entendem mensagens e respondem clientes.",
      },
    ],
  },
  {
    title: "Em formação",
    description: "Estudando agora, com prática em projetos de laboratório.",
    items: [
      {
        name: "AWS Cloud",
        monogram: "AWS",
        note: "certificação em andamento",
        summary: "A nuvem da Amazon: servidores para colocar sistemas no ar com segurança e aumentar a capacidade quando precisar.",
      },
      {
        name: "C++",
        icon: "cplusplus",
        note: "autodidata",
        summary: "Linguagem de alto desempenho, usada onde cada milissegundo conta, como jogos e programas pesados.",
      },
    ],
  },
];
