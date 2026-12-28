import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { LegalDoc } from "@/content/legal";
import { site } from "@/content/site";
import { parseLinks } from "@/lib/richLinks";
import { whatsappLink } from "@/lib/whatsapp";

const linkCls = "text-text underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent";

function Text({ children }: { children: string }) {
  return parseLinks(children).map((p, i) => {
    if (!p.href) return <span key={i}>{p.text}</span>;
    const own = `https://${site.domain}`;
    return p.href.startsWith(`${own}/`) ? (
      <Link key={i} href={p.href.slice(own.length)} className={linkCls}>
        {p.text}
      </Link>
    ) : (
      <a key={i} href={p.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
        {p.text}
      </a>
    );
  });
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main id="conteudo" className="pt-28 pb-24 md:pt-32">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[0.95rem] text-muted transition-colors hover:text-accent">
          <ArrowLeft aria-hidden className="size-4" />
          Voltar para o início
        </Link>

        <article className="mt-8 max-w-[44rem]">
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.375rem)] text-balance">{doc.title}</h1>
          <p className="mt-4 text-[0.95rem] text-muted">Atualizado em {doc.updated}</p>
          <p className="mt-6 text-lg text-pretty">{doc.intro}</p>

          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-titulo`} className="mt-12">
              <h2 id={`${s.id}-titulo`} className="font-display text-xl text-balance">
                {s.title}
              </h2>
              {s.body.map((b, i) =>
                typeof b === "string" ? (
                  <p key={i} className="mt-4 text-muted text-pretty">
                    <Text>{b}</Text>
                  </p>
                ) : (
                  <ul key={i} className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">
                    {b.map((item) => (
                      <li key={item}>
                        <Text>{item}</Text>
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}

          <section id="fale-com-a-gente" aria-labelledby="fale-titulo" className="mt-12 border-t border-line pt-10">
            <h2 id="fale-titulo" className="font-display text-xl">
              Fale com a gente
            </h2>
            <p className="mt-4 text-muted">
              WhatsApp{" "}
              <a href={whatsappLink("Olá! Tenho uma dúvida sobre privacidade ou termos.")} target="_blank" rel="noopener noreferrer" className={linkCls}>
                {site.whatsapp.display}
              </a>{" "}
              ou Instagram{" "}
              <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className={linkCls}>
                {site.links.instagramHandle}
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
