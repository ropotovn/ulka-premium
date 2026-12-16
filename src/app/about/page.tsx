import type { Metadata } from "next";
import Link from "next/link";
import { Scribble, SkillGlyph, Sign, Star } from "@/components/graphics";
import { SKILLS } from "@/content/mission";

export const metadata: Metadata = {
  title: "Кто мы такие",
  description: "ULKA — игровая платформа метанавыков для детей 10–14 лет. Миссия, принципы, методика, роль искусственного интеллекта и работа с данными.",
};

const PROBLEMS = [
  "Родители не всегда понимают интересы и внутренний мир ребёнка.",
  "Школьные оценки не отражают весь потенциал.",
  "Непонятно, какие навыки на самом деле развивают дополнительные занятия.",
  "Дети боятся ошибок и сомневаются в своих решениях.",
];

const PRINCIPLES = [
  ["Игра по интересам, а не тест", "Мир собирается вокруг того, что ребёнку действительно нравится."],
  ["Своя миссия в своё время", "Не сравнение с классом и не рейтинг — только его собственный маршрут."],
  ["Ошибка — это ход", "В игре можно попробовать иначе. Здесь не ставят минус балл."],
  ["Без оценок и рейтингов", "Сравниваем только с ним самим: что уже сильно, что подрастает."],
  ["Данные только у вас", "В демо ответы и результаты остаются в вашем браузере."],
  ["Понятный язык", "Отчёт читается без психологического словаря и не требует расшифровки."],
];

const METHOD = [
  ["Психология и педагогика", "Ситуации строятся вокруг реальных поведенческих задач: договориться, перестроить план, взять инициативу. Мы смотрим на действия, а не на «правильные ответы»."],
  ["Нейропсихология", "Учитываем, что саморегуляция, концентрация и завершение дел — навыки, которые развиваются с практикой, и у подростков они ещё формируются."],
  ["Игровое обучение", "Игра создаёт безопасную среду: ошибка там — ход, а не минус балл. Поэтому ребёнок проявляет себя естественнее, чем на тесте."],
  ["Наблюдение за поведением", "Мы фиксируем, какие решения ребёнок принимает и что происходит дальше. Из этих наблюдений складывается карта сил."],
  ["Как используется искусственный интеллект", "В перспективе ИИ поможет систематизировать игровые наблюдения и персонализировать игру. В демо он не подключён: карта сил считается по простым правилам на ваших ответах."],
];

export default function AboutPage() {
  return (
    <>
      <section className="on-blue" style={{ paddingBlock: "clamp(40px,7vw,96px)", overflow: "hidden" }}>
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h1 className="display" style={{ maxWidth: "18ch" }} data-reveal>
              Мы не выбираем профессию за ребёнка. Мы помогаем ему лучше{" "}
              <Scribble now>
                <span className="accent">понимать себя</span>
              </Scribble>
              .
            </h1>
          </div>
          <div className="panel panel--hard justify-self-start" data-reveal="scale">
            <div className="flex items-center gap-4">
              <Sign className="w-[86px] flex-none" fill="var(--pink)" />
              <p style={{ fontWeight: 800, fontSize: "2.4rem", letterSpacing: "-0.06em", lineHeight: 1 }}>ulka</p>
            </div>
            <p style={{ marginTop: 16, fontSize: "1.15rem" }}>
              ULKA — игровая платформа метанавыков для детей 10–14 лет. Помогаем ребёнку исследовать свои интересы, а родителям — видеть его сильные стороны.
            </p>
          </div>
        </div>
      </section>

      <section className="section on-white">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="h1" data-reveal>Оценки показывают не всё</h2>
            <p className="lead muted" style={{ marginTop: 16 }} data-reveal data-delay="1">
              Мы начали с разговоров: 11 глубинных интервью с родителями, опросы и анализ рынка дополнительного образования. Вот что повторялось чаще всего.
            </p>
          </div>
          <ol>
            {PROBLEMS.map((p, i) => (
              <li key={p} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3" style={{ borderTop: "2px solid var(--ink)", padding: "18px 0" }} data-reveal data-delay={i % 3}>
                <span className="accent pink-text" style={{ fontSize: "1.7rem" }}>{i + 1}</span>
                <p className="font-bold" style={{ fontSize: "1.15rem" }}>{p}</p>
              </li>
            ))}
            <li style={{ borderTop: "2px solid var(--ink)" }} aria-hidden="true" />
          </ol>
        </div>
      </section>

      <section className="section on-ink">
        <div className="wrap grid gap-6 lg:grid-cols-3">
          <div className="panel" data-reveal>
            <p className="eyebrow">Для кого</p>
            <p className="h2" style={{ marginTop: 10 }}>Для родителей нового поколения</p>
            <p className="muted" style={{ marginTop: 12 }}>Тех, кто понимает, что хороших оценок недостаточно, и хочет лучше узнать своего ребёнка. Пользователь платформы — ребёнок, родитель получает обратную связь.</p>
          </div>
          <div className="panel" data-reveal data-delay="1" style={{ boxShadow: "8px 8px 0 var(--blue)" }}>
            <p className="eyebrow">Почему 10–14 лет</p>
            <p className="h2" style={{ marginTop: 10 }}>Время, когда формируется самостоятельность</p>
            <p className="muted" style={{ marginTop: 12 }}>Ребёнок уже способен принимать решения, но привычки и представления о себе ещё складываются. Хорошее время, чтобы заметить сильные стороны.</p>
          </div>
          <div className="on-blue" style={{ borderRadius: "var(--radius)", padding: 28, border: "2px solid #fff" }} data-reveal data-delay="2">
            <p className="eyebrow" style={{ color: "rgba(255,255,255,.82)" }}>Почему игра</p>
            <p className="h2" style={{ marginTop: 10 }}>В игре можно пробовать и ошибаться</p>
            <p style={{ marginTop: 12 }}>Игровой мир безопасен: решения имеют последствия, но не оценку. Так видно, как ребёнок действует на самом деле.</p>
          </div>
        </div>
      </section>

      <section className="section on-blue">
        <div className="wrap">
          <h2 className="h1" style={{ maxWidth: 900 }} data-reveal>Навыки, которые переносятся на любой интерес</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((s, i) => (
              <li key={s.id} className="panel" data-reveal data-delay={i % 4}>
                <SkillGlyph id={s.id} className="h-11 w-11" />
                <p className="font-extrabold" style={{ marginTop: 10, fontSize: "1.1rem" }}>{s.name}</p>
                <p className="muted small" style={{ marginTop: 4 }}>{s.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Принципы: сюда перенесены «Мы поддержим суперсилы» и заголовки про отчёт и диагнозы */}
      <section id="principles" className="section on-white">
        <div className="wrap">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="display" style={{ fontSize: "clamp(2.4rem,6vw,4.4rem)" }} data-reveal>
                Мы поддержим{" "}
                <Scribble>
                  <span className="accent pink-text">суперсилы</span>
                </Scribble>
              </h2>
              <figure className="on-ink" style={{ borderRadius: "var(--radius)", padding: "clamp(20px,2.6vw,30px)", marginTop: 28 }} data-reveal data-delay="1">
                <blockquote className="accent" style={{ fontSize: "clamp(1.25rem,2.2vw,1.6rem)", lineHeight: 1.35 }}>
                  «Когда мне интересно и меня никто не оценивает, я могу быть собой»
                </blockquote>
                <figcaption className="small" style={{ marginTop: 12, color: "rgba(255,255,255,.8)" }}>Инсайт ребёнка из наших интервью</figcaption>
              </figure>
            </div>
            <ol>
              {PRINCIPLES.map(([a, b], i) => (
                <li key={a} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3" style={{ borderTop: "2px solid var(--ink)", padding: "16px 0" }} data-reveal data-delay={i % 3}>
                  <span className="accent pink-text" style={{ fontSize: "1.6rem" }}>{i + 1}</span>
                  <div>
                    <p className="font-bold" style={{ fontSize: "1.15rem" }}>{a}</p>
                    <p className="muted small" style={{ marginTop: 2 }}>{b}</p>
                  </div>
                </li>
              ))}
              <li style={{ borderTop: "2px solid var(--ink)" }} aria-hidden="true" />
            </ol>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="panel panel--hard" data-reveal>
              <Star className="h-8 w-8" fill="var(--pink)" />
              <h3 className="h2" style={{ marginTop: 12, fontSize: "clamp(1.6rem,2.6vw,2.2rem)" }}>Отчёт о ребёнке — без оценок</h3>
              <p className="muted" style={{ marginTop: 10 }}>
                После миссии в кабинете появляется карта сил: что ребёнок реально делал в игре, какие навыки отработали, что растёт от миссии к миссии и что попробовать дома.
              </p>
              <Link href="/cabinet" className="btn btn--ink btn--sm mt-5">Открыть пример отчёта <span className="arrow" aria-hidden="true">→</span></Link>
            </div>
            <div className="panel panel--hard" data-reveal data-delay="1" style={{ boxShadow: "8px 8px 0 var(--blue)" }}>
              <Star className="h-8 w-8" fill="var(--blue)" />
              <h3 className="h2" style={{ marginTop: 12, fontSize: "clamp(1.6rem,2.6vw,2.2rem)" }}>Мы не ставим диагнозы и не выдаём оценки</h3>
              <p className="muted" style={{ marginTop: 10 }}>
                ULKA — не замена психологу. Мы наблюдаем за действиями в игре и объясняем их простым языком. Собственная научная апробация методики ещё не завершена — мы говорим об этом прямо.
              </p>
              <a href="#method" className="btn btn--ink btn--sm mt-5">Как мы работаем <span className="arrow" aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="method" className="section on-blue">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="h1" data-reveal>Как мы работаем</h2>
            <p className="lead" style={{ marginTop: 16 }} data-reveal data-delay="1">Откройте любой пункт, чтобы узнать, на чём он основан.</p>
          </div>
          <div className="panel">
            {METHOD.map(([h, p], i) => (
              <details key={h} className="faq" style={{ borderTop: i ? "2px solid var(--ink)" : "none" }} open={i === 0}>
                <summary>
                  <span>{h}</span>
                  <svg className="plus" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3v16M3 11h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                </summary>
                <p className="muted" style={{ paddingBottom: 18 }}>{p}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-white">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div className="panel panel--hard" data-reveal>
            <p className="eyebrow">Что получает ребёнок</p>
            <ul className="mt-4 grid gap-3">
              {["Игру по интересам вместо теста", "Место, где можно ошибаться", "Опыт решений, команды и самостоятельности"].map((t) => (
                <li key={t} className="flex gap-3"><Star className="mt-1 h-5 w-5 flex-none" fill="var(--pink)" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="panel panel--hard" data-reveal data-delay="1" style={{ boxShadow: "8px 8px 0 var(--blue)" }}>
            <p className="eyebrow">Что получает родитель</p>
            <ul className="mt-4 grid gap-3">
              {["Карту сил и динамику от миссии к миссии", "Практики для семьи и вопросы для разговора", "Повод провести время вместе и лучше узнать ребёнка"].map((t) => (
                <li key={t} className="flex gap-3"><Star className="mt-1 h-5 w-5 flex-none" fill="var(--blue)" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="safety" className="section on-ink">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="h1" data-reveal>Минимум данных — максимум ясности</h2>
          </div>
          <ul className="grid gap-0">
            {[
              ["Демо без регистрации", "Миссию можно пройти без входа. Мы не просим имя, фамилию или фото ребёнка."],
              ["Результаты — только у вас", "Ответы, карта сил и отметки практик хранятся в вашем браузере и не отправляются на сервер."],
              ["Контакт — только по вашему желанию", "Если вы заполните анкету, контакт попадёт к команде ULKA, чтобы написать вам о миссиях."],
              ["Без диагнозов и рейтингов", "Мы не сравниваем детей между собой и не делаем медицинских или психологических заключений."],
            ].map(([a, b], i) => (
              <li key={a} style={{ borderTop: "2px solid rgba(255,255,255,.45)", padding: "20px 0" }} data-reveal data-delay={i % 3}>
                <p className="h3">{a}</p>
                <p className="muted" style={{ marginTop: 6 }}>{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="section on-white">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="h2" style={{ maxWidth: 760 }}>Методику собирает команда психологов и нейропрактиков</h2>
            <p className="muted" style={{ marginTop: 10, maxWidth: 680 }}>Имена и фотографии специалистов опубликуем здесь после согласования с ними — выдуманных людей на сайте не будет.</p>
          </div>
          <Link href="/mission" className="btn btn--pink">Попробовать первую миссию <span className="arrow" aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
