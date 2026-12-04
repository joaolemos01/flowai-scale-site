/**
 * Recorta uma pose do render do avatar (fundo cinza claro + base cinza) e remove o fundo.
 * Uso: npx tsx scripts/extract-avatar.ts <origem.jpg> <x> <y> <largura> <altura> <saida.webp> [--flip]
 */
import sharp from "sharp";

// limites do que conta como fundo (cinza/branco pouco saturado); ajustáveis por variável de ambiente
const BG_SAT = Number(process.env.BG_SAT ?? 26);
const BG_LUM = Number(process.env.BG_LUM ?? 96);
// BG_DARK=1: fundo preto (fundo = pixels escuros abaixo de BG_LUM) em vez de claro
const BG_DARK = process.env.BG_DARK === "1";

async function main() {
  const [src, xs, ys, ws, hs, out, flag] = process.argv.slice(2);
  if (!src || !out) {
    console.error("uso: extract-avatar <origem> <x> <y> <w> <h> <saida.webp> [--flip]");
    process.exit(1);
  }
  const [x, y, w, h] = [xs, ys, ws, hs].map(Number);
  const { data, info } = await sharp(src)
    .extract({ left: x, top: y, width: w, height: h })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const isBg = (i: number) => {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    return max - min < BG_SAT && (BG_DARK ? lum < BG_LUM : lum > BG_LUM);
  };

  // flood fill a partir das bordas: só remove o cinza conectado ao fundo (olhos e brilhos internos ficam)
  const bg = new Uint8Array(W * H);
  const stack: number[] = [];
  for (let px = 0; px < W; px++) stack.push(px, px + (H - 1) * W);
  for (let py = 0; py < H; py++) stack.push(py * W, py * W + W - 1);
  while (stack.length) {
    const p = stack.pop()!;
    if (bg[p] || !isBg(p * 4)) continue;
    bg[p] = 1;
    const px = p % W, py = (p / W) | 0;
    if (px > 0) stack.push(p - 1);
    if (px < W - 1) stack.push(p + 1);
    if (py > 0) stack.push(p - W);
    if (py < H - 1) stack.push(p + W);
  }

  const alpha = Buffer.alloc(W * H);
  for (let p = 0; p < W * H; p++) alpha[p] = bg[p] ? 0 : 255;
  // borda suave: desfoca só a máscara
  const soft = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).blur(0.8).extractChannel(0).raw().toBuffer();
  // degradê opcional na base (FADE_FROM/FADE_TO em fração da altura): some o chão claro do render
  const fadeFrom = Number(process.env.FADE_FROM ?? 2);
  const fadeTo = Number(process.env.FADE_TO ?? 2);
  for (let p = 0; p < W * H; p++) {
    const fy = ((p / W) | 0) / H;
    const k = fy <= fadeFrom ? 1 : fy >= fadeTo ? 0 : 1 - (fy - fadeFrom) / (fadeTo - fadeFrom);
    data[p * 4 + 3] = Math.round(soft[p] * k * k * (3 - 2 * k));
  }

  let img = sharp(data, { raw: { width: W, height: H, channels: 4 } });
  if (flag === "--flip") img = img.flop();
  const trimmed = await img.png().toBuffer();
  const res = await sharp(trimmed).trim({ threshold: 1 }).webp({ quality: 88, alphaQuality: 95 }).toFile(out);
  console.log(`${out}: ${res.width}x${res.height}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
