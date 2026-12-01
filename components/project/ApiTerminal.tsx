export function ApiTerminal({ request, response }: { request: string; response: string }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-[#05080c] font-mono text-[0.85rem]">
      <div className="border-b border-line px-4 py-2.5 text-muted">terminal</div>
      <pre className="overflow-x-auto p-5 leading-relaxed text-text/90">
        <span className="text-accent">$ </span>
        {request}
        {"\n\n"}
        <span className="text-muted">{response}</span>
      </pre>
    </div>
  );
}
