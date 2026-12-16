import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleArt, Star } from "@/components/graphics";
import { ARTICLES, AUDIENCE_LABEL, getArticle, related } from "@/content/articles";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const pair = getArticle(a.pair);
  const more = related(a, 3);

  return (
    <article>
      <header className={a.tone === "blue" ? "on-blue" : "on-ink"} style={{ paddingBlock: "clamp(24px,4vw,56px) clamp(32px,5vw,72px)" }}>
        <div className="wrap">
          <nav aria-label="Хлебные крошки" className="small" style={{ fontWeight: 700 }}>
            <Link href="/journal" className="link">← Журнал</Link>
            <span aria-hidden="true"> / </span>
            <Link href={`/journal?aud=${a.audience}`} className="link">{AUDIENCE_LABEL[a.audience]}</Link>
          </nav>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="h1">{a.title}</h1>
              <p className="lead" style={{ marginTop: 20 }}>{a.lead}</p>
              <p className="small" style={{ marginTop: 16, opacity: 0.85 }}>{AUDIENCE_LABEL[a.audience]} · {a.minutes} мин чтения</p>
            </div>
            <div className="panel panel--hard" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ aspectRatio: "4 / 3" }}><ArticleArt kind={a.art} tone={a.tone === "white" ? "blue" : a.tone === "pink" ? "ink" : "pink"} /></div>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-12 lg:grid-cols-[1fr_340px]" style={{ paddingBlock: "clamp(40px,6vw,88px)" }}>
        <div>
          <div className="prose">
            {a.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p, i) => <p key={i}>{p}</p>)}
              </section>
            ))}
          </div>

          <section className="on-blue" aria-labelledby="practice" style={{ borderRadius: "var(--radius)", border: "2px solid var(--ink)", padding: "clamp(20px,3vw,36px)", marginTop: 40, maxWidth: 680 }}>
            <p className="h2" id="practice">{a.practice.title}</p>
            <ol className="mt-5 grid gap-4">
              {a.practice.steps.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="accent" style={{ fontSize: "1.8rem", lineHeight: 1.1 }}>{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </section>

          {a.sources && (
            <aside style={{ marginTop: 32, maxWidth: 680 }} aria-label="Источники">
              <p className="small" style={{ fontWeight: 700 }}>Источники</p>
              <ul className="small muted" style={{ marginTop: 8, display: "grid", gap: 6 }}>
                {a.sources.map((s) => (
                  <li key={s.label}>{s.url ? <a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : s.label}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        <aside className="grid content-start gap-6 lg:sticky lg:top-24 lg:self-start">
          {pair && (
            <Link href={`/journal/${pair.slug}`} className="panel lift block">
              <p className="muted small">Та же тема — {pair.audience === "teens" ? "для подростков" : "для родителей"}</p>
              <p className="h3" style={{ marginTop: 6 }}>{pair.title}</p>
              <p className="font-extrabold" style={{ marginTop: 10 }}>Прочитать →</p>
            </Link>
          )}
          <div className="panel panel--hard" style={{ boxShadow: "8px 8px 0 var(--pink)", padding: 22 }}>
            <Star className="h-8 w-8" fill="var(--pink)" />
            <p className="h3" style={{ marginTop: 8 }}>Хотите увидеть это в действии?</p>
            <p className="small" style={{ marginTop: 6 }}>За пять коротких игровых ситуаций можно заметить, как ребёнок решает задачи и работает в команде.</p>
            <Link href="/mission" className="btn btn--ink btn--sm mt-4">Первая миссия</Link>
          </div>
        </aside>
      </div>

      <section className="on-white" style={{ borderTop: "2px solid var(--ink)", paddingBlock: "clamp(40px,6vw,80px)" }}>
        <div className="wrap">
          <h2 className="h2">Читайте дальше</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((r) => (
              <li key={r.slug}>
                <Link href={`/journal/${r.slug}`} className="block h-full">
                  <div className="panel lift h-full" style={{ padding: 0, overflow: "hidden" }}>
                    <div style={{ aspectRatio: "16 / 9", borderBottom: "2px solid var(--ink)" }}><ArticleArt kind={r.art} tone={r.tone} /></div>
                    <div style={{ padding: 18 }}>
                      <p className="h3">{r.title}</p>
                      <p className="muted small" style={{ marginTop: 6 }}>{AUDIENCE_LABEL[r.audience]} · {r.minutes} мин</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/journal" className="btn btn--ink mt-10">← Вернуться в журнал</Link>
        </div>
      </section>
    </article>
  );
}
