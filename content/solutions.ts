export type Solution = {
  id: "agentes" | "processos" | "backend";
  tab: string;
  summary: string;
  problem: string;
  deliverables: string[];
  capabilities: string[];
  tech: string[];
  whatsappMessage: string;
};

export const solutionsIntro =
  "Três frentes que se conectam: atender quem chega, mover a informação sozinha entre os sistemas e sustentar tudo com engenharia de verdade.";

export const solutions: Solution[] = [
  {
    id: "agentes",
    tab: "Agentes de IA & Atendimento Autônomo",
    summary: "WhatsApp e CRM com um agente que responde, qualifica e agenda.",
    problem:
      "Leads chegam pelo WhatsApp a qualquer hora, esperam resposta, esfriam e somem. A equipe responde as mesmas perguntas o dia inteiro e ninguém sabe ao certo em que etapa cada contato está.",
    deliverables: [
      "Agente de IA no WhatsApp treinado com as regras, produtos e tom da sua empresa",
      "Triagem e qualificação automática de leads, com passagem para um humano quando faz sentido",
      "Agendamento de reuniões e registro de cada conversa no CRM",
      "Painel com o histórico e o status de cada contato",
    ],
    capabilities: [
      "Responde em segundos, inclusive fora do horário comercial",
      "Nenhum lead fica sem retorno ou se perde entre planilhas",
      "Sua equipe entra só nas conversas que precisam de gente",
    ],
    tech: ["n8n", "LLMs", "WhatsApp API", "PostgreSQL", "Supabase", "Webhooks"],
    whatsappMessage: "Olá, João! Quero um diagnóstico de atendimento com agente de IA no WhatsApp.",
  },
  {
    id: "processos",
    tab: "Orquestração de Processos & Integrações",
    summary: "n8n e APIs ligando planilhas, CRMs, bancos e sistemas de gestão.",
    problem:
      "Dados copiados à mão de um sistema para outro, relatórios montados toda semana, pedidos que travam porque alguém esqueceu um passo. A operação depende de pessoas fazendo trabalho de máquina.",
    deliverables: [
      "Mapeamento do processo atual e dos gargalos antes de qualquer automação",
      "Fluxos no n8n conectando CRM, planilhas, ERP, e-mail e banco de dados",
      "Integrações via APIs REST e webhooks, com tratamento de erros e alertas",
      "Relatórios e notificações que saem sozinhos no horário certo",
    ],
    capabilities: [
      "Tarefas repetitivas rodam sozinhas, com registro de cada execução",
      "Os sistemas passam a conversar entre si sem retrabalho",
      "Falhas viram alerta, não descoberta tardia",
    ],
    tech: ["n8n", "APIs REST", "Webhooks", "Google APIs", "Python", "JavaScript"],
    whatsappMessage: "Olá, João! Quero um diagnóstico para automatizar processos e integrar sistemas.",
  },
  {
    id: "backend",
    tab: "Engenharia Backend, Dados & Cloud",
    summary: "APIs, bancos de dados e infraestrutura sob medida para escalar.",
    problem:
      "Quando a ferramenta pronta não cobre o seu caso, a empresa se adapta ao software em vez do contrário. Dados ficam espalhados, sem estrutura, e cada nova necessidade vira um remendo.",
    deliverables: [
      "APIs e serviços backend em Java (Spring Boot) e Python",
      "Modelagem e organização de dados em PostgreSQL e Supabase",
      "Deploy em containers Docker, VPS e cloud, com HTTPS e cabeçalhos de segurança",
      "Sites e aplicações web rápidas, feitas para converter",
    ],
    capabilities: [
      "Software que se encaixa no seu processo, não o contrário",
      "Dados centralizados e prontos para relatórios e IA",
      "Infraestrutura preparada para crescer junto com a operação",
    ],
    tech: ["Java", "Spring Boot", "Python", "PostgreSQL", "SQL", "Docker", "AWS"],
    whatsappMessage: "Olá, João! Quero conversar sobre um sistema sob medida (backend, dados ou cloud).",
  },
];
