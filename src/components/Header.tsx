"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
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

  // Если пришли с другой страницы по /#apply — сразу оказываемся у формы, без плавного скролла.
  useEffect(() => {
    if (pathname !== "/" || window.location.hash !== "#apply") return;
    const t = window.setTimeout(() => {
      document.getElementById("apply")?.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
    }, 0);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const onApplyClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpenFor(null);
    if (pathname !== "/") return; // с других страниц — обычный переход на /#apply
    e.preventDefault();
    const el = document.getElementById("apply");
    if (!el) return;
    history.replaceState(null, "", "#apply");
    el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
  };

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
              <a key={l.href} href={l.href} className="btn btn--pink btn--sm" onClick={onApplyClick}>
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
              <a key={l.href} href={l.href} className="btn btn--pink" onClick={onApplyClick}>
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
