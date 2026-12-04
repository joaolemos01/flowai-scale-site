import { site } from "@/content/site";
import { heroContent } from "@/content/hero";
import { jsonLdHtml } from "@/lib/security";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/brand/flowai-mark.svg`,
        description: heroContent.subtitle,
        areaServed: "BR",
        address: { "@type": "PostalAddress", addressLocality: "Campina Grande", addressRegion: "PB", addressCountry: "BR" },
        contactPoint: { "@type": "ContactPoint", telephone: `+${site.whatsapp.number}`, contactType: "sales", availableLanguage: "Portuguese" },
        founder: { "@id": `${site.url}/#founder` },
        sameAs: [site.links.instagram],
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#founder`,
        name: site.founder,
        jobTitle: "Fundador & Engenheiro",
        worksFor: { "@id": `${site.url}/#organization` },
        image: `${site.url}/foto-joao-lemos.jpg`,
        sameAs: [site.links.linkedin, site.links.github],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // conteúdo estático gerado a partir de content/site.ts
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
