"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { navItems } from "@/content/nav";
import { whatsappLink } from "@/lib/whatsapp";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    // foco entra no menu e fica preso entre o botão de fechar e os itens do diálogo
    const focusables = () => {
      const dialog = document.getElementById("menu-mobile");
      const items = dialog ? Array.from(dialog.querySelectorAll<HTMLElement>("a[href], button")) : [];
      return menuButton.current ? [menuButton.current, ...items] : items;
    };
    const raf = requestAnimationFrame(() => focusables()[1]?.focus());
    const outside = [document.getElementById("conteudo"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => !!el,
    );
    outside.forEach((el) => el.setAttribute("inert", ""));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (!list.length) return;
      const i = list.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : i === list.length - 1 || i === -1 ? 0 : i + 1;
      e.preventDefault();
      list[next].focus();
    };
    // a partir de md o menu some: fecha para não deixar a página inerte e sem rolagem
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", onWide);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      outside.forEach((el) => el.removeAttribute("inert"));
      wide.removeEventListener("change", onWide);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        open ? "border-line bg-bg" : scrolled ? "border-line bg-bg/70 backdrop-blur-xl backdrop-saturate-150" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className="shrink-0 rounded-md" aria-label="FlowAI Scale, início">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative rounded-md px-3.5 py-2 text-[0.95rem] transition-colors ${
                    active === item.id ? "text-text" : "text-muted hover:text-text"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3.5 -bottom-[1px] h-px origin-center bg-accent transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      active === item.id ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href={whatsappLink()} size="sm">
              Agendar diagnóstico
            </Button>
          </span>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-[var(--radius-btn)] border border-line text-text md:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

    </header>

      {/* Fora do <header> de propósito: o backdrop-filter dele viraria a referência do position: fixed
          e o painel ficaria com altura zero quando a página está rolada. */}
      {open ? (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="menu-in fixed inset-x-0 bottom-0 top-16 z-[45] overflow-y-auto overscroll-contain bg-bg md:hidden"
        >
          <nav aria-label="Principal" className="px-5 pb-10 pt-4">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <Link
                    href={`/#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className="block py-4 font-display text-2xl transition-colors hover:text-accent aria-[current=true]:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href={whatsappLink()} className="mt-8 w-full">
              Agendar diagnóstico
            </Button>
          </nav>
        </div>
      ) : null}
    </>
  );
}
