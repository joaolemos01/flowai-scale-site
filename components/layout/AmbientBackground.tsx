/**
 * Fundo vivo do site: malha de pontos de um canvas de fluxo que desliza devagar
 * e duas luzes difusas (azul da marca e um toque do verde de destaque) que flutuam.
 * Só CSS (transform/background-position), sem JS; parado com prefers-reduced-motion.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden className="ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-glow ambient-glow--blue" />
      <div className="ambient-glow ambient-glow--lime" />
      <div className="ambient-grid" />
    </div>
  );
}
