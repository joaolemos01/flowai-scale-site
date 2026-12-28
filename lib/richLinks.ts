export type LinkPart = { text: string; href?: string };

/** Converte marcações [texto](https://endereco) em links. Só aceita https: qualquer outra coisa fica como texto. */
export function parseLinks(input: string): LinkPart[] {
  const parts: LinkPart[] = [];
  let last = 0;
  for (const m of input.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g)) {
    if (m.index > last) parts.push({ text: input.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < input.length) parts.push({ text: input.slice(last) });
  return parts;
}
