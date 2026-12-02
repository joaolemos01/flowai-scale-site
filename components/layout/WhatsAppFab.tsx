"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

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
    <AnimatePresence>
      {visible ? (
        <motion.a
          key="fab"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-ink shadow-[0_10px_30px_-8px_rgb(185_252_1/0.45)] transition-colors hover:bg-accent-hover md:bottom-7 md:right-7"
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.6 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
        >
          <BrandIcon brand="whatsapp" className="size-6" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
