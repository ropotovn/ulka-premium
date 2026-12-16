"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ARTICLES, type Audience } from "@/content/articles";

type Aud = "all" | Audience;

// Белый треугольник-курсор: появляется при наведении на статью и указывает на «Читать».
function Cursor() {
  return (
    <svg className="blog-cursor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 2.5 L20.5 11.2 L12.6 13 L9.6 21 Z" fill="#fff" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function JournalClient() {
  const sp = useSearchParams();
  const initAud = sp.get("aud");
  const [aud, setAud] = useState<Aud>(initAud === "teens" || initAud === "parents" ? initAud : "all");

  const list = ARTICLES.filter((a) => aud === "all" || a.audience === aud);

  const pick = (v: Aud) => {
    setAud(v);
    const p = new URLSearchParams();
    if (v !== "all") p.set("aud", v);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  };

  return (
    <section className="on-blue" style={{ paddingBlock: "clamp(44px,7vw,96px) clamp(56px,7vw,104px)" }}>
      <div className="wrap">
        <h1 className="display">Блог</h1>
        <p className="lead" style={{ marginTop: 20, maxWidth: "38ch" }}>
          Взрослеть интересно: короткие материалы для подростков и родителей — с шагом, который можно попробовать сегодня.
        </p>

        <div className="mt-8 flex flex-wrap gap-3" role="radiogroup" aria-label="Для кого материал">
          {([["all", "Все"], ["teens", "Подросткам"], ["parents", "Родителям"]] as const).map(([v, l]) => (
            <button key={v} type="button" role="radio" aria-checked={aud === v} className="chip" onClick={() => pick(v)}>
              {l}
            </button>
          ))}
        </div>

        <ul className="blog-list mt-12" aria-live="polite">
          {list.map((a) => (
            <li key={a.slug}>
              <Link href={`/journal/${a.slug}`} className="blog-link">
                <span className="blog-title">{a.title}</span>
                <span className="blog-excerpt">{a.excerpt}</span>
                <span className="blog-read">
                  <Cursor />
                  <span className="accent">Читать</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
