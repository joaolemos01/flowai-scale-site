import { siGithub, siInstagram, siWhatsapp } from "simple-icons";

type Brand = "github" | "instagram" | "whatsapp" | "linkedin";
const PATHS: Record<Exclude<Brand, "linkedin">, string> = {
  github: siGithub.path,
  instagram: siInstagram.path,
  whatsapp: siWhatsapp.path,
};

export function BrandIcon({ brand, className = "size-4" }: { brand: Brand; className?: string }) {
  if (brand === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="6.5" y="10" width="2.5" height="7.5" />
        <circle cx="7.75" cy="7.1" r="1.45" />
        <path d="M11 10h2.4v1.1c.4-.7 1.3-1.3 2.6-1.3 2.2 0 2.9 1.4 2.9 3.4v4.3h-2.5v-3.8c0-1-.3-1.7-1.3-1.7s-1.6.7-1.6 1.8v3.7H11z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d={PATHS[brand]} />
    </svg>
  );
}
