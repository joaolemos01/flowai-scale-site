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
