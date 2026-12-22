import Image from "next/image";
import { office } from "@/content/office";

/**
 * Capa do escritório 3D. O 3D só carrega depois do clique, em página própria.
 * É <a> comum, e não <Link>, porque /escritorio é um site estático fora do Next.
 */
export function Office() {
  return (
    <div data-reveal="" className="group relative overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface shadow-[0_40px_120px_-40px_rgb(25_67_211/0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden md:aspect-[2/1]">
        <Image
          src={office.image.src}
          alt={office.image.alt}
          fill
          sizes="(min-width: 1200px) 1136px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-col gap-4 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-6">
        <p className="text-[0.95rem] text-muted">{office.note}</p>
        <a
          href={office.href}
          className="inline-flex h-12 items-center justify-center rounded-[var(--radius-btn)] bg-accent px-5 text-[0.98rem] font-semibold text-accent-ink transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-accent-hover"
        >
          {office.cta}
        </a>
      </div>
    </div>
  );
}
