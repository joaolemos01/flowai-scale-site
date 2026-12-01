export type RichPart = { text: string; bold: boolean };

/** Converte marcações **negrito** em trechos; não interpreta nenhum outro markdown. */
export function parseBold(input: string): RichPart[] {
  return input
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((chunk) =>
      chunk.startsWith("**") && chunk.endsWith("**") ? { text: chunk.slice(2, -2), bold: true } : { text: chunk, bold: false },
    );
}
