import { Logo } from "@/components/brand/Logo";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

const linkCls = "inline-flex items-center gap-2.5 text-muted transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-muted">
            Automação inteligente, agentes de IA e engenharia de software sob medida para empresas que querem escalar sem travar.
          </p>
        </div>
        <div>
          <h2 className="text-[0.95rem] font-semibold text-text">Fale com a FlowAI Scale</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <BrandIcon brand="whatsapp" /> {site.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <BrandIcon brand="instagram" /> {site.links.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-[0.95rem] font-semibold text-text">{site.founder}, fundador</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label="LinkedIn">
                <BrandIcon brand="linkedin" /> <span aria-hidden>LinkedIn</span>
              </a>
            </li>
            <li>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label="GitHub">
                <BrandIcon brand="github" /> <span aria-hidden>GitHub</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-5 py-6 text-[0.875rem] text-muted sm:flex-row sm:justify-between md:px-8">
          <span>© {site.copyrightYear} FlowAI Scale</span>
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  );
}
