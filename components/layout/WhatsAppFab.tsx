"use client";

import { useEffect, useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) {
      // páginas sem hero (ex.: projetos): mostra o botão desde o início
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-ink shadow-[0_10px_30px_-8px_rgb(185_252_1/0.45)] transition-[opacity,transform,visibility,background-color] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:bg-accent-hover motion-reduce:transition-none md:bottom-7 md:right-7 ${
        visible ? "visible scale-100 opacity-100" : "invisible scale-75 opacity-0"
      }`}
    >
      <BrandIcon brand="whatsapp" className="size-6" />
    </a>
  );
}
