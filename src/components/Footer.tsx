import Link from "next/link";
import { Sign } from "./graphics";

const LINKS = [
  { href: "/about", label: "Кто мы такие" },
  { href: "/journal", label: "Журнал" },
  { href: "/about#principles", label: "О нас" },
  { href: "/cabinet", label: "Личный кабинет" },
];

export function Footer() {
  return (
    <footer className="on-ink" style={{ paddingBlock: "clamp(44px,6vw,76px) 32px" }}>
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-start">
          <div>
            <Link href="/" className="logo" style={{ color: "#fff" }} aria-label="ULKA — на главную">
              <Sign className="sign" fill="#FF2E93" />
              <span aria-hidden="true">ulka</span>
            </Link>
            <p className="h2" style={{ marginTop: 24, maxWidth: 620 }}>
              Не для оценок. <span className="accent">Для жизни.</span>
            </p>
            <p className="muted" style={{ marginTop: 14, maxWidth: 520 }}>
              Игровая платформа метанавыков для детей 10–14 лет. Помогаем ребёнку понимать себя, а родителям — видеть его сильные стороны.
            </p>
          </div>
          <nav aria-label="Разделы сайта" className="grid gap-3 md:justify-items-end">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="link" style={{ fontSize: "1.15rem" }}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between" style={{ borderTop: "2px solid rgba(255,255,255,.25)", paddingTop: 24 }}>
          <Link href="/mission" className="btn btn--pink btn--sm" style={{ justifySelf: "start" }}>
            Попробовать первую миссию <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <p className="muted small">© {new Date().getFullYear()} ULKA. Демо-версия: результаты миссий хранятся только в вашем браузере.</p>
        </div>
      </div>
    </footer>
  );
}
