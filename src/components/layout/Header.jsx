"use client";

import { useEffect, useState } from "react";
import { Headset, Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { navigation } from "@/data/site";

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );

    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onDesktop = () => setOpen(false);

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);
  const linkColor = (href) => (active === href ? "text-brand" : "text-slate-600 hover:text-brand");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden xl:block">
          <ul className="flex gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "location" : undefined}
                  className={`py-2 text-sm font-medium transition-colors ${linkColor(item.href)}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button href="#kontak" size="sm" className="shrink-0 max-md:hidden">
            <Headset className="size-4" aria-hidden="true" />
            Konsultasi Gratis
          </Button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 xl:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>

      <div
        id="menu-mobile"
        inert={!open}
        className={`absolute inset-x-0 top-full border-b border-slate-200 bg-white shadow-xl transition duration-200 xl:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <Container className="max-h-[calc(100dvh-5rem)] overflow-y-auto py-4">
          <nav aria-label="Navigasi mobile">
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={close}
                    className={`block rounded-lg px-3 py-3 font-medium transition-colors hover:bg-slate-50 ${linkColor(item.href)}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button href="#kontak" size="sm" onClick={close} className="mt-3 w-full py-3.5 md:hidden">
            <Headset className="size-4" aria-hidden="true" />
            Konsultasi Gratis
          </Button>
        </Container>
      </div>
    </header>
  );
}
