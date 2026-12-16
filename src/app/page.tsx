import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { ApplyForm } from "@/components/ApplyForm";
import { Marquee } from "@/components/Marquee";
import { Testimonials } from "@/components/Testimonials";
import { ArticleArt, Radar, Scribble, SkillGlyph, Sign, StepArt } from "@/components/graphics";
import { SKILLS } from "@/content/mission";

const STEPS = [
  { n: 1 as const, t: "Отмечаете интересы", p: "Мир соберётся под ребёнка" },
  { n: 2 as const, t: "Доступ сразу", p: "Миссия открывается на сайте, без регистрации" },
  { n: 3 as const, t: "Ребёнок играет и растёт", p: "Ситуации, выбор и последствия. В демо — пять коротких эпизодов" },
  { n: 4 as const, t: "Вы видите карту сил", p: "Что уже сильно и что развивать" },
];

const FUTURE = [
  { when: "Сейчас", line: "Пробует новое без страха ошибки", sit: "Новый кружок, новый класс, контрольная", kind: "path" as const, tone: "blue" as const },
  { when: "18 лет", line: "Выбирает, опираясь на себя", sit: "Выбор вуза и первая самостоятельность", kind: "fork" as const, tone: "pink" as const },
  { when: "25 лет", line: "Договаривается и берёт ответственность", sit: "Первая работа и команда", kind: "duo" as const, tone: "ink" as const },
  { when: "35 лет", line: "Перестраивается и учится новому", sit: "Профессия меняется или исчезает", kind: "stairs" as const, tone: "blue" as const },
];

const TIMELINE = ["Английский, шахматы, спорт", "Интересы меняются", "Профессии, которых сегодня ещё нет"];

const POWERS = [
  ["Чем мы отличаемся?", "Объединяем опыт психологов, педагогов, нейроучёных и игровых дизайнеров — в одном цифровом сервисе."],
  ["Развитие вдолгую", "Помогаем исследовать интересы, сильные стороны и способы действия — без спешки и давления."],
  ["Готовим к будущему", "Не ставим оценки и не учим готовым профессиям. Развиваем метанавыки — фундамент для разных сценариев жизни."],
  ["Это научно?", "Опираемся на современные исследования в психологии, педагогике и развитии универсальных навыков."],
] as const;

export default function HomePage() {
  return (
    <>
      {/* Первый экран */}
      <section className="on-white overflow-hidden" style={{ paddingBlock: "clamp(32px,5vw,72px) clamp(56px,7vw,104px)" }}>
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="muted" data-reveal style={{ fontWeight: 600 }}>
              Игровая платформа метанавыков · дети 10–14 лет
            </p>
            <h1 className="display" style={{ marginTop: 14 }}>
              Вы знаете оценки ребёнка. Узнайте его{" "}
              <Scribble now>
                <span className="accent pink-text">силу</span>
              </Scribble>
              .
            </h1>
            <p className="lead" style={{ marginTop: 24 }} data-reveal data-delay="1">
              Игра-диагностика по интересам ребёнка: за одну миссию видно, как он справляется с реальными ситуациями и какую роль занимает в команде.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal data-delay="2">
              <Link href="/mission" className="btn btn--pink">
                Попробовать первую миссию <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <a href="#how" className="btn btn--line">
                Как это работает
              </a>
            </div>
            <p className="muted small" style={{ marginTop: 16 }}>
              30 минут · без оценок · демо открывается сразу, без регистрации
            </p>
          </div>

          <div className="on-blue relative" style={{ borderRadius: 28, padding: "clamp(20px,3.5vw,40px)", border: "2px solid var(--ink)" }} data-reveal="scale">
            {/* маскот: вырезан из иллюстрации бренд-платформы, декоративный */}
            <img
              src="/swan.png"
              alt=""
              aria-hidden="true"
              width={780}
              height={420}
              className="float mx-auto mb-3 block h-auto w-[210px] lg:absolute lg:-top-[92px] lg:right-[-18px] lg:mb-0 lg:w-[230px]"
              style={{ zIndex: 2 }}
            />
            <div className="panel panel--hard relative" style={{ padding: "clamp(18px,2.6vw,26px)" }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="muted small">Пример карты сил</p>
                  <p className="h2" style={{ marginTop: 4 }}>Мария, 11 лет</p>
                </div>
                <Sign className="float w-[76px] flex-none" fill="var(--pink)" />
              </div>
              <div className="mt-3 grid items-center gap-4 sm:grid-cols-[170px_1fr]">
                <Radar className="mx-auto w-full max-w-[200px]" values={[0.5, 0.9, 0.45, 0.5, 0.6, 0.95, 0.55]} />
                <ul className="small" style={{ display: "grid", gap: 8 }}>
                  <li><b>Сотрудничество</b> — сильная сторона</li>
                  <li><b>Решение проблем</b> — сильная сторона</li>
                  <li><b>Гибкость</b> — растёт</li>
                </ul>
              </div>
              <p className="small" style={{ marginTop: 14, borderTop: "2px solid var(--ink)", paddingTop: 12 }}>
                <b>Шаг на неделю:</b> пусть Мария сама распределит роли в семейном деле.
              </p>
            </div>
            <p className="small" style={{ marginTop: 12, color: "#fff" }}>Пример: имя и ситуации придуманы.</p>
          </div>
        </div>
      </section>

      {/* Проблема */}
      <section className="section on-ink">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="h1" data-reveal>
              Вы вкладываете в ребёнка всё. Но мир меняется{" "}
              <Scribble>
                <span className="accent">быстрее</span>
              </Scribble>
              .
            </h2>
            <p className="lead muted" style={{ marginTop: 22, maxWidth: "38ch" }} data-reveal data-delay="1">
              Сегодня — ветеринар. Завтра — кто-то ещё. Менять увлечения не слабость: так ребёнок исследует мир.
            </p>
          </div>
          <ol data-reveal data-delay="1">
            {TIMELINE.map((what, i) => (
              <li key={what} style={{ borderTop: i ? "2px solid rgba(255,255,255,.3)" : "2px solid #fff", padding: "22px 0", fontSize: i === 2 ? "1.45rem" : "1.25rem", fontWeight: i === 2 ? 800 : 600, lineHeight: 1.3 }}>
                {what}
              </li>
            ))}
            <li style={{ borderTop: "2px solid rgba(255,255,255,.3)" }} aria-hidden="true" />
          </ol>
        </div>
        <div className="wrap" style={{ marginTop: "clamp(36px,5vw,64px)" }}>
          <p className="h2" data-reveal style={{ maxWidth: "24ch" }}>
            Остаётся одно: <span className="accent">решать, договариваться, не сдаваться.</span>
          </p>
        </div>
      </section>

      {/* Метанавыки */}
      <section className="on-blue" style={{ paddingBlock: "clamp(32px,3.5vw,48px)" }}>
        <div className="wrap">
          <div className="grid items-end gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div data-reveal>
              <p className="display" style={{ fontSize: "clamp(4rem,9vw,6.5rem)", lineHeight: 0.9 }}>
                <CountUp to={39} suffix="%" />
              </p>
              <p className="h3" style={{ marginTop: 14, maxWidth: "22ch" }}>ключевых навыков работников изменится к 2030 году</p>
              <p className="small" style={{ marginTop: 8 }}>
                Источник:{" "}
                <a className="link" href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/" target="_blank" rel="noopener noreferrer">
                  World Economic Forum, The Future of Jobs Report 2025
                </a>
              </p>
            </div>
            <div data-reveal data-delay="1">
              <h2 className="h1" style={{ fontSize: "clamp(2.2rem,4.4vw,3.4rem)" }}>
                Пригодится фундамент:{" "}
                <Scribble>
                  <span className="accent">метанавыки</span>
                </Scribble>
              </h2>
              <p className="lead" style={{ marginTop: 18, maxWidth: "42ch" }}>
                Понимать себя, не бояться ошибаться, пробовать новое. Семь сил переносятся на любой интерес и любую профессию.
              </p>
            </div>
          </div>

          <ul className="skills-grid mt-6">
            {SKILLS.map((s, i) => (
              <li key={s.id} className="panel lift" data-reveal data-delay={i % 4} style={{ padding: "clamp(16px,2vw,20px)" }}>
                <div className="flex items-center gap-4">
                  <SkillGlyph id={s.id} className="h-11 w-11 flex-none" />
                  <h3 className="h3" style={{ fontSize: "1.15rem" }}>{s.name}</h3>
                </div>
                <p className="muted" style={{ marginTop: 10, fontSize: "1rem" }}>{s.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Marquee />

      {/* Как работает */}
      <section id="how" className="section on-blue">
        <div className="wrap">
          <h2 className="h1" style={{ maxWidth: 860 }} data-reveal>
            Одна миссия: увидеть силу и{" "}
            <Scribble>
              <span className="accent">потренировать</span>
            </Scribble>{" "}
            её
          </h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.n} className={`panel lift ${i % 2 ? "lg:mt-10" : ""}`} data-reveal data-delay={i}>
                <StepArt n={s.n} />
                <p className="accent pink-text" style={{ fontSize: "2.1rem", marginTop: 12 }}>{s.n}</p>
                <h3 className="h3">{s.t}</h3>
                <p className="muted small" style={{ marginTop: 6 }}>{s.p}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-4" data-reveal>
            <Link href="/mission" className="btn btn--pink">
              Попробовать первую миссию <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <p className="small" style={{ maxWidth: "40ch" }}>Демо — пять коротких эпизодов. Полная миссия занимает до 30 минут.</p>
          </div>
        </div>
      </section>

      {/* Что это даст */}
      <section className="section on-white">
        <div className="wrap">
          <h2 className="h1" style={{ maxWidth: 900 }} data-reveal>
            Каждая миссия — кирпич в фундамент его <span className="accent pink-text">будущего</span>
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FUTURE.map((f, i) => (
              <li key={f.when} className={i % 2 ? "lg:mt-8" : ""} data-reveal data-delay={i}>
                <article className="panel lift flex h-full flex-col" style={{ padding: 0, overflow: "hidden" }}>
                  <div style={{ aspectRatio: "4 / 3", borderBottom: "2px solid var(--ink)" }}>
                    <ArticleArt kind={f.kind} tone={f.tone} />
                  </div>
                  <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                    <p className="h2" style={{ fontSize: "clamp(1.7rem,2.6vw,2.2rem)" }}>{f.when}</p>
                    <p className="font-bold" style={{ marginTop: 8, fontSize: "1.1rem" }}>{f.line}</p>
                    <p className="muted small" style={{ marginTop: 6 }}>{f.sit}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="muted" style={{ marginTop: 24, maxWidth: "62ch" }}>
            Первая миссия — начало маршрута. Дальше фундамент складывается из регулярной практики, а карта сил показывает, куда расти.
          </p>
        </div>
      </section>

      {/* Суперсилы: пункты открываются вниз */}
      <section id="superpowers" className="section on-white" style={{ borderTop: "2px solid var(--ink)" }}>
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="display" style={{ fontSize: "clamp(2.4rem,5.4vw,4.4rem)" }} data-reveal>
              Найдём и поддержим <Scribble><span className="accent pink-text">суперсилы</span></Scribble>
            </h2>
            <p className="lead" style={{ marginTop: 28, maxWidth: "34ch" }} data-reveal data-delay="1">
              Помогаем понять ребёнка глубже и развивать его потенциал — в его темпе.
            </p>
            <p className="h3" style={{ marginTop: 18, maxWidth: "30ch" }} data-reveal data-delay="2">
              Заботимся об устойчивом будущем ребёнка.
            </p>
          </div>
          <div data-reveal data-delay="1">
            {POWERS.map(([q, a], i) => (
              <details key={q} className="acc" open={i === 0}>
                <summary>
                  <span><span className="num">0{i + 1}</span>{q}</span>
                  <svg className="plus" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3v16M3 11h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Отзывы */}
      <section className="section on-white" style={{ borderTop: "2px solid var(--ink)" }}>
        <div className="wrap">
          <h2 className="h1" style={{ maxWidth: 760 }} data-reveal>
            Важнее любой <span className="accent pink-text">пятёрки</span>
          </h2>
          <div className="mt-10" data-reveal data-delay="1">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Анкета */}
      <section id="apply" className="section on-blue">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="display" style={{ fontSize: "clamp(2.6rem,5.4vw,4.4rem)" }} data-reveal>
              <Scribble now>
                <span>Попробуем?</span>
              </Scribble>
            </h2>
            <p className="lead" style={{ marginTop: 28, maxWidth: "32ch" }} data-reveal data-delay="1">
              Четыре коротких вопроса — и мы подберём миссию под возраст и интересы ребёнка.
            </p>
            <p className="small" style={{ marginTop: 16, maxWidth: "36ch" }} data-reveal data-delay="2">
              Не любите формы? Пройдите демо-миссию сразу — она открывается без регистрации.
            </p>
          </div>
          <div data-reveal data-delay="1">
            <ApplyForm />
          </div>
        </div>
      </section>
    </>
  );
}
