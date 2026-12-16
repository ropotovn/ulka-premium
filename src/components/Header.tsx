"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Sign } from "./graphics";

// Три пункта меню. «Записаться» ведёт к форме из 4 шагов на главной — розовая кнопка.
const LINKS = [
  { href: "/#apply", label: "Записаться", cta: true },
  { href: "/about", label: "О нас", cta: false },
  { href: "/journal", label: "Блог", cta: false },
];

export function Header() {
  const pathname = usePathname();
  // меню считается открытым только для страницы, на которой его открыли — закрывается при переходе
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenFor(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <Link href="/" className="logo" aria-label="ULKA — на главную">
          <Sign className="sign" fill="var(--pink)" />
          <span aria-hidden="true">ulka</span>
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          {LINKS.map((l) =>
            l.cta ? (
              <a key={l.href} href={l.href} className="btn btn--pink btn--sm" onClick={() => setOpenFor(null)}>
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setOpenFor(null)}
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenFor(open ? null : pathname)}
        >
          <span className="bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Меню
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Мобильная навигация">
          {LINKS.map((l) =>
            l.cta ? (
              <a key={l.href} href={l.href} className="btn btn--pink" onClick={() => setOpenFor(null)}>
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setOpenFor(null)}
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
