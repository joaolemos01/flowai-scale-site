/** Aceita só URLs absolutas http(s); qualquer outro protocolo (javascript:, data:, ...) vira null. */
export function safeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  try {
    const { protocol } = new URL(trimmed);
    return protocol === "http:" || protocol === "https:" ? trimmed : null;
  } catch {
    return null;
  }
}

/**
 * JSON seguro para dentro de <script type="application/ld+json">: escapa <, >, & e os separadores
 * de linha U+2028/U+2029, então nenhum dado consegue fechar a tag ou injetar HTML.
 */
const LINE_SEP = new RegExp(String.fromCharCode(0x2028), "g");
const PARA_SEP = new RegExp(String.fromCharCode(0x2029), "g");
const BS = String.fromCharCode(92); // barra invertida

export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, BS + "u003c")
    .replace(/>/g, BS + "u003e")
    .replace(/&/g, BS + "u0026")
    .replace(LINE_SEP, BS + "u2028")
    .replace(PARA_SEP, BS + "u2029");
}
