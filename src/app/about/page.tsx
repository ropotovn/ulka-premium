import type { Metadata } from "next";
import Link from "next/link";
import { Scribble, Sign } from "@/components/graphics";

export const metadata: Metadata = {
  title: "О нас",
  description: "ULKA — платформа метанавыков для детей 10–14 лет: суть, принципы, ценности и научная база. Не для оценок — для жизни.",
};

const PRINCIPLE = [
  ["Привычная среда", "Игра или творческий проект по интересам."],
  ["Один на один", "Индивидуальная миссия в любое удобное время."],
  ["Здоровый стресс", "Умеренная нагрузка, в которой видно, как ребёнок действует."],
];

const ROLE = [
  ["Исследуем", "Игра и творческие проекты, где ребёнок сам выбирает путь."],
  ["Наблюдаем", "Индивидуально, в ситуациях с умеренным стрессом. Замечаем качественные изменения, а не считаем очки."],
  ["Направляем", "Показываем ребёнку и родителю следующий шаг роста."],
];

const VALUES = [
  ["Привычная среда", "Ребёнок раскрывается в игре и творчестве, а не в тесте."],
  ["Свобода выбора", "Ребёнок сам выбирает миры, стратегии и путь."],
  ["Право на ошибку", "Неудача — это «попробуй иначе», а не минус балл."],
  ["Наблюдение, не оценка", "Никаких цифр и рейтингов — только изменения."],
  ["Сила команды", "Несколько специалистов смотрят на ребёнка вместе."],
  ["Наука под капотом", "Механики опираются на исследования, ребёнок видит игру."],
  ["Здоровая игра", "Ради развития и интереса, без зависимости."],
  ["Мир, который помнит", "Персонажи помнят игрока, отношения важны."],
];

const WITH: [string, string[]][] = [
  ["С ребёнком", ["Даём выбор и не торопим", "Хвалим усилие и стратегию", "Ошибку называем ходом", "Не сравниваем с другими"]],
  ["С родителем", ["Говорим наблюдениями и примерами", "Не пугаем и не давим на вину", "Даём одно действие на неделю", "Данные о ребёнке — только у вас"]],
  ["С коммьюнити и партнёрами", ["Безопасная среда и модерация", "Открыто показываем методологию", "Специалистов называем по именам"]],
];

const LAYERS = [
  ["Самоконтроль", "Исполнительные функции (Harvard Center, А. Даймонд)", "«Пауза перед выбором», мини-игры на память и смену правил"],
  ["Эмоции", "Геймифицированный SEL (CASEL)", "Эмоции в диалогах с персонажами, выбор уверенного ответа, рефлексия"],
  ["Упорство", "Мышление роста и grit (Дуэк, Дакворт)", "«Попробуй иначе» после неудачи, очки за усилие и стратегию"],
  ["Мотивация", "Теория самодетерминации (Райан и Деси)", "Выбор миров, сбалансированная сложность, персонажи помнят игрока"],
  ["Идентичность", "Нарративная идентичность, смена перспективы", "Смена ролей: жертва, агрессор, свидетель, медиатор; «дневник героя»"],
];

const SAFETY = [
  ["Демо без регистрации", "Миссию можно пройти без входа. Мы не просим имя, фамилию или фото ребёнка."],
  ["Результаты — только у вас", "Ответы, карта сил и отметки практик хранятся в вашем браузере и не отправляются на сервер."],
  ["Контакт — только по вашему желанию", "Если вы заполните анкету, контакт попадёт к команде ULKA, чтобы написать вам о миссиях."],
  ["Без диагнозов и рейтингов", "Мы не сравниваем детей между собой и не делаем медицинских или психологических заключений."],
];

const CARD = { borderRadius: "var(--radius)", border: "2px solid var(--ink)", background: "#fff", color: "var(--ink)", padding: "clamp(20px,2.6vw,30px)" } as const;

export default function AboutPage() {
  return (
    <>
      {/* Суть бренда */}
      <section className="on-blue" style={{ paddingBlock: "clamp(44px,7vw,96px)", overflow: "hidden" }}>
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="display" style={{ fontSize: "clamp(2.4rem,5.6vw,4.6rem)", maxWidth: "16ch" }} data-reveal>
              ULKA объединяет <Scribble now><span className="accent">специалистов</span></Scribble> и методологии в одной платформе
            </h1>
            <p className="lead" style={{ marginTop: 26, maxWidth: "40ch" }} data-reveal data-delay="1">
              Ребёнок 10–14 лет раскрывается в привычной ему среде — игре или творческом проекте по интересам. А мы наблюдаем, направляем и исследуем, в чём его сила.
            </p>
          </div>
          <div className="panel panel--hard justify-self-start" style={{ maxWidth: 460 }} data-reveal="scale">
            <div className="flex items-center gap-4">
              <Sign className="w-[72px] flex-none" fill="var(--pink)" />
              <p style={{ fontWeight: 800, fontSize: "2.2rem", letterSpacing: "-0.06em", lineHeight: 1 }}>ulka</p>
            </div>
            <p style={{ marginTop: 18, fontSize: "1.3rem", fontWeight: 700, lineHeight: 1.35 }}>
              Ребёнок раскрывается в любимом деле, а мы помогаем увидеть его силу и сделать её устойчивой.
            </p>
          </div>
        </div>
      </section>

      {/* Главный принцип */}
      <section className="section on-white">
        <div className="wrap">
          <h2 className="h1" style={{ maxWidth: 820 }} data-reveal>Ребёнок раскрывается там, где ему интересно</h2>
          <p className="lead muted" style={{ marginTop: 18, maxWidth: "44ch" }} data-reveal data-delay="1">
            Не в кабинете и не в тесте. Мы изучаем ребёнка там, где он ведёт себя по-настоящему.
          </p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {PRINCIPLE.map(([t, p], i) => (
              <li key={t} className="panel lift" data-reveal data-delay={i}>
                <p className="accent pink-text" style={{ fontSize: "2rem" }}>0{i + 1}</p>
                <p className="h3" style={{ marginTop: 10 }}>{t}</p>
                <p className="muted" style={{ marginTop: 8 }}>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Роль бренда */}
      <section className="section on-ink">
        <div className="wrap">
          <h2 className="h1" data-reveal>Мы не учим. Мы делаем три вещи</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {ROLE.map(([t, p], i) => (
              <li key={t} style={{ borderTop: "2px solid #fff", paddingTop: 22 }} data-reveal data-delay={i}>
                <p className="h2" style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>{t}</p>
                <p className="muted" style={{ marginTop: 12, fontSize: "1.125rem" }}>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Миссия и видение */}
      <section className="section on-blue">
        <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div data-reveal>
            <p className="h3" style={{ marginBottom: 14 }}>Миссия</p>
            <p className="h2" style={{ fontSize: "clamp(1.8rem,3.6vw,2.8rem)", lineHeight: 1.15 }}>
              Помочь ребёнку найти свою силу и устойчивость через собственный опыт, а родителю — по-новому увидеть своего ребёнка и найти с ним контакт.
            </p>
          </div>
          <div data-reveal data-delay="1" style={{ alignSelf: "end" }}>
            <p className="h3" style={{ marginBottom: 14 }}>Видение</p>
            <p style={{ fontSize: "1.2rem", lineHeight: 1.5 }}>
              Платформа, которая сопровождает человека с 10 до 17 лет: от первой миссии до уверенного понимания себя, своих сильных сторон и своей роли среди других.
            </p>
          </div>
        </div>
      </section>

      {/* Два подарка */}
      <section className="section on-white">
        <div className="wrap">
          <h2 className="h1" data-reveal>Два подарка — ребёнку и родителю</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="on-blue lift" style={{ ...CARD, background: "var(--blue)", color: "#fff", borderColor: "var(--ink)" }} data-reveal>
              <p className="font-bold" style={{ fontSize: "1.1rem" }}>Ребёнку</p>
              <p className="h2" style={{ marginTop: 10, color: "#fff" }}>Устойчивость</p>
              <p style={{ marginTop: 14, fontSize: "1.125rem" }}>Навыки, которые остаются с ним и работают в реальной жизни, а не только в игре.</p>
            </div>
            <div className="lift" style={{ ...CARD, background: "var(--pink)", color: "#fff" }} data-reveal data-delay="1">
              <p className="font-bold" style={{ fontSize: "1.1rem" }}>Родителю</p>
              <p className="h2" style={{ marginTop: 10, color: "#fff" }}>Контакт</p>
              <p style={{ marginTop: 14, fontSize: "1.125rem" }}>Понять ребёнка лучше, узнать, как с ним взаимодействовать и как помочь развить устойчивые навыки.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ценности */}
      <section className="section on-blue">
        <div className="wrap">
          <h2 className="h1" data-reveal>Во что мы верим</h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([t, p], i) => (
              <li key={t} className="panel" data-reveal data-delay={i % 4}>
                <p className="h3" style={{ fontSize: "1.2rem" }}>{t}</p>
                <p className="muted" style={{ marginTop: 8, fontSize: "1.0625rem" }}>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Принципы взаимодействия */}
      <section id="principles" className="section on-ink">
        <div className="wrap">
          <h2 className="h1" data-reveal>Поддерживаем, а не давим</h2>
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {WITH.map(([t, items], i) => (
              <li key={t} className="panel" data-reveal data-delay={i}>
                <p className="h3">{t}</p>
                <ul className="mt-4 grid gap-3">
                  {items.map((it) => (
                    <li key={it} style={{ paddingLeft: 22, position: "relative", fontSize: "1.0625rem" }}>
                      <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 10, width: 10, height: 10, borderRadius: "50%", background: "var(--pink)" }} />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Научная база */}
      <section className="section on-white">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="h1" data-reveal>Почему нам верить</h2>
            <p className="lead muted" style={{ marginTop: 18 }} data-reveal data-delay="1">
              Пять научных слоёв, на которых построены механики игры.
            </p>
            <p className="small muted" style={{ marginTop: 18 }} data-reveal data-delay="2">
              Собственная научная апробация методики ещё не завершена — мы говорим об этом прямо.
            </p>
          </div>
          <div className="overflow-x-auto" data-reveal data-delay="1">
            <table className="w-full" style={{ borderCollapse: "collapse", minWidth: 560, fontSize: "1.0625rem" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--ink)", textAlign: "left" }}>
                  <th scope="col" style={{ padding: "12px 12px 12px 0", fontWeight: 800 }}>Слой</th>
                  <th scope="col" style={{ padding: "12px", fontWeight: 800 }}>Теория</th>
                  <th scope="col" style={{ padding: "12px 0 12px 12px", fontWeight: 800 }}>Как это выглядит в игре</th>
                </tr>
              </thead>
              <tbody>
                {LAYERS.map(([a, b, c]) => (
                  <tr key={a} style={{ borderBottom: "2px solid var(--ink-12)" }}>
                    <td style={{ padding: "14px 12px 14px 0", fontWeight: 800, verticalAlign: "top" }}>{a}</td>
                    <td style={{ padding: 14, verticalAlign: "top", color: "var(--ink-70)" }}>{b}</td>
                    <td style={{ padding: "14px 0 14px 12px", verticalAlign: "top" }}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Границы и развитие */}
      <section className="section on-blue">
        <div className="wrap">
          <h2 className="h1" style={{ maxWidth: 880 }} data-reveal>Мы не угадываем будущее ребёнка</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="on-ink" style={{ ...CARD, background: "var(--ink)", color: "#fff", borderColor: "#fff" }} data-reveal>
              <p className="h3">ULKA точно не</p>
              <ul className="mt-4 grid gap-3" style={{ fontSize: "1.0625rem" }}>
                {["ставит диагнозы", "составляет и сравнивает детей", "выбирает ребёнку профессию", "учит по программе и ставит оценки", "передаёт данные о ребёнке третьим лицам"].map((t) => (
                  <li key={t} style={{ paddingLeft: 22, position: "relative" }}>
                    <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 10, width: 10, height: 10, borderRadius: "50%", background: "var(--pink)" }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div style={CARD} data-reveal data-delay="1">
              <p className="h3">Неизменно</p>
              <ul className="mt-4 grid gap-3" style={{ fontSize: "1.0625rem" }}>
                {["«Не для оценок. Для жизни»", "Исследуем, наблюдаем, направляем", "Карта сил без цифр и рейтингов", "Знак, вордмарк и палитра"].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div style={{ ...CARD, borderColor: "var(--blue)", color: "var(--ink)" }} data-reveal data-delay="2">
              <p className="h3" style={{ color: "var(--blue)" }}>Может расти</p>
              <ul className="mt-4 grid gap-3" style={{ fontSize: "1.0625rem" }}>
                {["Возраст — до 17 лет", "Групповые форматы", "Новые миры, миссии и силы"].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Безопасность данных */}
      <section id="safety" className="section on-ink">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="h1" data-reveal>Минимум данных — максимум ясности</h2>
          </div>
          <ul className="grid gap-0">
            {SAFETY.map(([a, b], i) => (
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
          <Link href="/mission" className="btn btn--pink">Выбрать миссию <span className="arrow" aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
