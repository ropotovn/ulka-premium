"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArticleArt } from "@/components/graphics";
import { ARTICLES, AUDIENCE_LABEL, CATEGORIES, getArticle, type Article, type Audience } from "@/content/articles";

type Aud = "all" | Audience;
const FEATURED = "kem-byt-esli-interesno-vsyo";

const norm = (s: string) => s.toLowerCase().replace(/ё/g, "е");
const matches = (a: Article, q: string) => {
  const words = norm(q).split(/[^a-zа-я0-9]+/).filter(Boolean);
  if (!words.length) return true;
  const hay = norm([a.title, a.excerpt, a.category, a.tags.join(" ")].join(" "));
  // простая «основа слова»: отбрасываем окончание, чтобы «откладывает» находило «откладывать»
  return words.every((w) => hay.includes(w.length > 5 ? w.slice(0, w.length - 2) : w));
};

function Card({ a, i }: { a: Article; i: number }) {
  return (
    <li className={i % 3 === 1 ? "md:mt-8" : ""}>
      <Link href={`/journal/${a.slug}`} className="block h-full">
        <article className="panel lift flex h-full flex-col" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ aspectRatio: "4 / 3", borderBottom: "2px solid var(--ink)" }}><ArticleArt kind={a.art} tone={a.tone} /></div>
          <div className="flex flex-1 flex-col" style={{ padding: 20 }}>
            <p className="muted small">{AUDIENCE_LABEL[a.audience]} · {a.minutes} мин</p>
            <h3 className="h3" style={{ marginTop: 8 }}>{a.title}</h3>
            <p className="muted small" style={{ marginTop: 8, flex: 1 }}>{a.excerpt}</p>
            <p className="font-extrabold" style={{ marginTop: 14 }}>Читать · {a.minutes} мин <span aria-hidden="true">→</span></p>
          </div>
        </article>
      </Link>
    </li>
  );
}

export function JournalClient() {
  const sp = useSearchParams();
  const initAud = sp.get("aud");
  const initCat = sp.get("cat");
  const [aud, setAud] = useState<Aud>(initAud === "teens" || initAud === "parents" ? initAud : "all");
  const [cat, setCat] = useState<string>(initCat && CATEGORIES.includes(initCat) ? initCat : "");
  const [q, setQ] = useState(sp.get("q") ?? "");

  const sync = (next: { aud?: Aud; cat?: string; q?: string }) => {
    const A = next.aud ?? aud, C = next.cat ?? cat, Q = next.q ?? q;
    const p = new URLSearchParams();
    if (A !== "all") p.set("aud", A);
    if (C) p.set("cat", C);
    if (Q.trim()) p.set("q", Q.trim());
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  };

  const filtered = ARTICLES.filter((a) => (aud === "all" || a.audience === aud) && (!cat || a.category === cat) && matches(a, q));
  const isDefault = aud === "all" && !cat && !q.trim();
  const list = isDefault ? filtered.filter((a) => a.slug !== FEATURED) : filtered;
  const featured = getArticle(FEATURED)!;
  const reset = () => { setAud("all"); setCat(""); setQ(""); sync({ aud: "all", cat: "", q: "" }); };

  return (
    <>
      <section className="on-blue" style={{ paddingBlock: "clamp(36px,6vw,80px)" }}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="display" style={{ marginTop: 14 }}>Взрослеть <span className="accent">интересно</span></h1>
            <p className="lead" style={{ marginTop: 20 }}>О себе, других и мире, который постоянно меняется. Живые материалы для подростков и для их родителей — с конкретными шагами, которые можно попробовать сегодня.</p>
          </div>
          <Link href={`/journal/${featured.slug}`} className="block" aria-label={`Главный материал: ${featured.title}`}>
            <article className="panel panel--hard lift" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ aspectRatio: "16 / 9", borderBottom: "2px solid var(--ink)" }}><ArticleArt kind={featured.art} tone="ink" /></div>
              <div style={{ padding: 22 }}>
                <p className="muted small">Главный материал · {AUDIENCE_LABEL[featured.audience]}</p>
                <h2 className="h2" style={{ marginTop: 8 }}>{featured.title}</h2>
                <p className="muted" style={{ marginTop: 8 }}>{featured.excerpt}</p>
                <p className="font-extrabold" style={{ marginTop: 12 }}>Читать · {featured.minutes} мин →</p>
              </div>
            </article>
          </Link>
        </div>
      </section>

      <section className="on-white" style={{ paddingBlock: "clamp(36px,5vw,64px) clamp(56px,7vw,100px)" }}>
        <div className="wrap">
          <div role="search" className="grid gap-5">
            <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Для кого материал">
              {([["all", "Все материалы"], ["teens", "Подросткам"], ["parents", "Родителям"]] as const).map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={aud === v} className="chip" onClick={() => { setAud(v); sync({ aud: v }); }}>{l}</button>
              ))}
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-end">
              <div className="field">
                <label htmlFor="j-q">Поиск по темам</label>
                <div className="relative">
                  <input id="j-q" type="search" className="input" placeholder="Например: игры, друзья, откладывает" value={q} onChange={(e) => { setQ(e.target.value); sync({ q: e.target.value }); }} style={{ paddingRight: 52 }} autoComplete="off" />
                  {q && (
                    <button type="button" aria-label="Очистить поиск" onClick={() => { setQ(""); sync({ q: "" }); }} className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-lg font-extrabold" style={{ fontSize: 22 }}>×</button>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Темы">
                {CATEGORIES.map((c) => (
                  <button key={c} type="button" className="chip" style={{ minHeight: 44, fontSize: "1rem" }} aria-pressed={cat === c} onClick={() => { const n = cat === c ? "" : c; setCat(n); sync({ cat: n }); }}>{c}</button>
                ))}
              </div>
            </div>
            <p className="muted small" role="status" aria-live="polite">
              Найдено: {filtered.length}
              {!isDefault && <button type="button" className="link" style={{ marginLeft: 14 }} onClick={reset}>Сбросить</button>}
            </p>
          </div>

          <div style={{ minHeight: 520, marginTop: 28 }}>
            {list.length ? (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" key={`${aud}-${cat}-${q}`}>
                {list.map((a, i) => <Card key={a.slug} a={a} i={i} />)}
              </ul>
            ) : (
              <div className="panel pop" style={{ maxWidth: 640 }}>
                <p className="h3">Ничего не нашлось по запросу «{q}»</p>
                <p className="muted" style={{ marginTop: 8 }}>Попробуйте другое слово или выберите тему. Например: «ошибки», «друзья», «игры», «самостоятельность».</p>
                <button type="button" className="btn btn--ink btn--sm mt-4" onClick={reset}>Показать все материалы</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
