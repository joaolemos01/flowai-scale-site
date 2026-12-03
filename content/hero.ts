export const heroContent = {
  badge: "Engenharia de Software & Automação Inteligente",
  title: "Tire o gargalo da sua operação. Deixe a escala fluir.",
  subtitle:
    "Agentes de IA, automações com n8n, integrações e sistemas sob medida em Python, Java e Cloud — para sua empresa atender, vender e operar 24/7 sem depender de trabalho manual.",
  primaryCta: "Falar com especialista no WhatsApp",
  secondaryCta: "Explorar soluções & cases",
  secondaryHref: "/#solucoes",
} as const;

export type FlowStepId = "lead" | "agent" | "db" | "conversion";

export const flowSteps: { id: FlowStepId; label: string; payload: string }[] = [
  { id: "lead", label: "Lead · WhatsApp", payload: "“Quero orçamento para 3 lojas”" },
  { id: "agent", label: "Agente IA", payload: "intenção: orçamento · confiança 0,87" },
  { id: "db", label: "Postgres / CRM", payload: "INSERT INTO leads (origem, intenção) …" },
  { id: "conversion", label: "Conversão", payload: "Reunião marcada às 14h" },
];

/** Palco do hero: avatar + elementos dev flutuantes (conteúdo ilustrativo, sem métricas). */
export const heroStage = {
  avatar: {
    src: "/avatar/joao-setup.webp",
    width: 1269,
    height: 630,
    alt: "João Lemos em versão 3D low-poly acenando, sentado no seu setup de trabalho",
  },
  terminal: {
    title: "deploy.sh",
    lines: [
      { kind: "cmd", text: "flowai deploy --agente whatsapp" },
      { kind: "ok", text: "fluxo n8n publicado" },
      { kind: "ok", text: "webhook conectado ao CRM" },
      { kind: "live", text: "agente ativo 24/7" },
    ],
  },
  code: {
    title: "agente.py",
    lines: [
      "def qualificar(lead):",
      "    intencao = llm.classificar(lead)",
      "    crm.salvar(lead, intencao)",
      "    return agenda.propor(lead)",
    ],
  },
  chips: [
    { id: "n8n", label: "Workflow n8n" },
    { id: "api", label: "API em Java" },
  ],
  badge: "automação · agentes de ia · engenharia · ",
  notes: {
    left: "Atendimento que não dorme.",
    right: "Menos trabalho manual. Mais escala.",
  },
} as const;
