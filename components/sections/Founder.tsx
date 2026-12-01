import Image from "next/image";
import { founder } from "@/content/founder";
import { site } from "@/content/site";
import { parseBold } from "@/lib/rich";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcon";

export function FounderAside() {
  return (
    <aside className="lg:sticky lg:top-24">
      <div className="relative w-full max-w-[320px] overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface">
        <Image
          src={founder.photo}
          alt={founder.name}
          width={301}
          height={404}
          sizes="320px"
          className="h-auto w-full"
        />
      </div>
      <p className="mt-5 text-lg font-semibold">{founder.name}</p>
      <p className="text-muted">{founder.role}</p>

      <h3 className="mt-9 text-[0.95rem] font-semibold">Trajetória</h3>
      <ol className="mt-4 space-y-3 border-l border-line pl-5">
        {founder.timeline.map((t, i) => (
          <li key={t.period} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[1.6rem] top-[0.45rem] size-2 rounded-full ${
                i === founder.timeline.length - 1 ? "bg-accent" : "bg-muted/50"
              }`}
            />
            <span className="block text-[0.85rem] text-muted">{t.period}</span>
            <span className="block text-[0.95rem]">{t.label}</span>
          </li>
        ))}
      </ol>

      <h3 className="mt-9 text-[0.95rem] font-semibold">Certificações</h3>
      <ul className="mt-3 space-y-2">
        {founder.certifications.map((c) => (
          <li key={c.name} className="flex items-baseline justify-between gap-4 text-[0.95rem]">
            <span>{c.name}</span>
            <span className={`shrink-0 text-[0.82rem] ${c.status === "em andamento" ? "text-accent" : "text-muted"}`}>{c.status}</span>
          </li>
        ))}
      </ul>

      <h3 className="mt-9 text-[0.95rem] font-semibold">Formação</h3>
      <p className="mt-2 text-[0.95rem] text-muted">{founder.education}</p>
    </aside>
  );
}

export function FounderStory() {
  return (
    <div className="max-w-[40rem]">
      <div className="space-y-5 text-[1.0625rem] leading-[1.75] text-text/85">
        {founder.pas.map((p) => (
          <p key={p.slice(0, 24)} className="text-pretty">
            {parseBold(p).map((part, i) =>
              part.bold ? (
                <strong key={i} className="font-semibold text-text">
                  {part.text}
                </strong>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </p>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button href={site.links.linkedin} variant="ghost" aria-label="LinkedIn">
          <BrandIcon brand="linkedin" className="size-[18px]" />
          <span aria-hidden>LinkedIn</span>
        </Button>
        <Button href={site.links.github} variant="ghost" aria-label="GitHub">
          <BrandIcon brand="github" className="size-[18px]" />
          <span aria-hidden>GitHub</span>
        </Button>
        <Button href={whatsappLink("Olá, João! Quero agendar um diagnóstico técnico.")}>
          <BrandIcon brand="whatsapp" className="size-[18px]" />
          Agendar diagnóstico técnico
        </Button>
      </div>
    </div>
  );
}
