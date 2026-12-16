"use client";

import Link from "next/link";
import { useState } from "react";
import { Radar, SkillGlyph, Star } from "@/components/graphics";
import {
  LEVEL_LABEL, SAMPLE, SCENES, SKILLS, ageLabel, interestById, levelOf, pickPractices, ranking, skillById, type MissionRecord,
} from "@/content/mission";
import { clearAll, togglePractice, useUlka } from "@/lib/store";

const fmt = (iso: string) => new Date(iso).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
const interestsOf = (m: MissionRecord) => m.interests.map((i) => interestById(i)?.label).filter(Boolean).join(", ");

export function CabinetClient() {
  const { state, ready } = useUlka();
  const [picked, setPicked] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);

  if (!ready) return <div className="wrap" style={{ minHeight: 480, paddingBlock: 40 }} aria-busy="true" aria-label="Загружаем кабинет" />;

  const isSample = state.missions.length === 0;
  const list = isSample ? [SAMPLE] : state.missions;
  const idx = Math.max(0, list.findIndex((m) => m.id === picked));
  const m = list[idx];
  const prev = list[idx + 1];
  const { strong, grow } = ranking(m.values);
  const practices = pickPractices(m.values, m.interests);
  const doneCount = practices.filter((p) => state.practices[`${m.id}:${p.id}`]).length;
  const nextUndone = practices.find((p) => !state.practices[`${m.id}:${p.id}`]);

  const next = isSample
    ? { t: "Пройдите свою первую миссию", p: "Тогда здесь появится ваша собственная карта сил вместо примера.", href: "/mission", cta: "Начать миссию" }
    : nextUndone
      ? { t: `Попробуйте практику «${nextUndone.title}»`, p: `Это займёт около ${nextUndone.minutes} минут. После — отметьте её выполненной ниже.`, href: "#practices", cta: "К практикам" }
      : state.missions.length < 2
        ? { t: "Пройдите ещё одну миссию с другими интересами", p: "Так вы увидите, что меняется, а что остаётся стабильным. Параметры предыдущей миссии сохранены.", href: "/mission", cta: "Новая миссия" }
        : { t: "Новые миссии ULKA готовятся", p: "Оставьте e-mail внизу страницы — мы напишем, когда они появятся. А пока можно вернуться к журналу.", href: "/journal?aud=parents", cta: "Журнал для родителей" };

  return (
    <>
      <section className="on-white" style={{ paddingBlock: "clamp(28px,4.5vw,64px) 28px" }}>
        <div className="wrap">
          <h1 className="display" style={{ marginTop: 12, fontSize: "clamp(2.2rem,6vw,4.4rem)" }}>
            Карта сил — <span className="accent pink-text">без оценок</span>
          </h1>
          {isSample ? (
            <div className="panel mt-6" style={{ borderColor: "var(--pink)", background: "var(--ink)", color: "#fff", maxWidth: 820 }}>
              <p className="font-extrabold">Это пример отчёта: имя и ситуации придуманы.</p>
              <p className="small" style={{ marginTop: 4 }}>Своих миссий пока нет. Пройдите первую миссию — и здесь появится ваш демонстрационный результат. Практики в примере можно отмечать, чтобы попробовать кабинет.</p>
              <Link href="/mission" className="btn btn--pink btn--sm mt-4">Пройти первую миссию</Link>
            </div>
          ) : (
            <p className="muted" style={{ marginTop: 12 }}>Результаты хранятся только в этом браузере.</p>
          )}
        </div>
      </section>

      <div className="wrap grid gap-8 pb-24 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-8">
          {/* История / выбор миссии */}
          <section aria-label="Выбор миссии" className="flex flex-wrap items-center gap-3">
            {list.map((x, i) => (
              <button key={x.id} type="button" className="chip" aria-pressed={i === idx} onClick={() => setPicked(x.id)} style={{ minHeight: 46, fontSize: "1rem" }}>
                {isSample ? "Пример" : `Миссия ${list.length - i}`}
              </button>
            ))}
            <p className="muted small">{isSample ? "условные данные" : `${fmt(m.date)} · ${interestsOf(m)}`}</p>
          </section>

          {/* Карта сил */}
          <section aria-labelledby="h-map" className="panel panel--hard">
            <h2 id="h-map" className="h2">Карта сил</h2>
            <p className="muted" style={{ marginTop: 6 }}>
              {isSample ? "Мария" : "Ребёнок"}, {ageLabel(m.age)} · {interestsOf(m)}
            </p>
            <div className="mt-6 grid items-start gap-8 md:grid-cols-[300px_1fr]">
              <div>
                <Radar className="mx-auto w-full max-w-[300px]" values={SKILLS.map((s) => m.values[s.id])} compare={prev ? SKILLS.map((s) => prev.values[s.id]) : undefined} />
                {prev && <p className="muted small" style={{ marginTop: 8 }}>Пунктир — предыдущая миссия.</p>}
              </div>
              <ul className="grid gap-4">
                {SKILLS.map((s, i) => {
                  const v = m.values[s.id];
                  const lv = levelOf(v);
                  const delta = prev ? v - prev.values[s.id] : 0;
                  return (
                    <li key={s.id}>
                      <p className="flex items-center gap-2 font-extrabold"><SkillGlyph id={s.id} className="h-6 w-6" />{i + 1}. {s.name}</p>
                      <div className={`bar mt-2 ${lv === "strong" ? "pink" : ""}`}><i style={{ "--v": Math.max(0.06, v) } as React.CSSProperties} /></div>
                      <p className="muted small" style={{ marginTop: 4 }}>
                        {LEVEL_LABEL[lv]}
                        {prev && Math.abs(delta) >= 0.2 ? (delta > 0 ? " · заметнее, чем в прошлой миссии" : " · в этой миссии проявлялась меньше") : ""}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* Объяснение наблюдений */}
          <section aria-labelledby="h-obs">
            <h2 id="h-obs" className="h2">Что мы увидели в игре</h2>
            <div className="mt-5">
              {SCENES.map((sc, i) => {
                const ch = sc.choices.find((c) => c.id === m.answers[sc.id]);
                return (
                  <details key={sc.id} className="faq" style={{ borderTop: "2px solid var(--ink)" }} open={i === 0}>
                    <summary>
                      <span>{i + 1}. {sc.title}</span>
                      <svg className="plus" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3v16M3 11h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                    </summary>
                    <div style={{ paddingBottom: 18 }}>
                      <p className="muted small">Выбранное действие: {ch?.text}</p>
                      <p style={{ marginTop: 6 }}>{ch?.observation}</p>
                      <p className="small" style={{ marginTop: 6 }}><b>В игре:</b> {ch?.consequence}</p>
                    </div>
                  </details>
                );
              })}
              <div style={{ borderTop: "2px solid var(--ink)" }} />
            </div>
          </section>

          {/* Направления */}
          <section aria-labelledby="h-grow" className="on-blue" style={{ borderRadius: "var(--radius)", border: "2px solid var(--ink)", padding: "clamp(20px,3vw,36px)" }}>
            <h2 id="h-grow" className="h2">Направления дальнейшего развития</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {grow.map((id) => {
                const s = skillById(id);
                return (
                  <div key={id} className="panel">
                    <p className="flex items-center gap-2 font-extrabold"><SkillGlyph id={id} className="h-7 w-7" />{s.name}</p>
                    <p className="muted small" style={{ marginTop: 6 }}>{s.what}</p>
                    <p className="small" style={{ marginTop: 10 }}><b>Вопрос для разговора:</b> «{s.ask}»</p>
                  </div>
                );
              })}
            </div>
            <p className="small" style={{ marginTop: 16 }}>
              Сильные стороны в этой миссии: {strong.map((s) => skillById(s).name.toLowerCase()).join(" и ")}. Их стоит замечать вслух — например: «Я видел, как ты…».
            </p>
          </section>

          {/* Практики */}
          <section id="practices" aria-labelledby="h-prac">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="h-prac" className="h2">Семейные практики</h2>
              <p className="muted small" aria-live="polite">Выполнено {doneCount} из {practices.length}</p>
            </div>
            <ul className="mt-5 grid gap-4">
              {practices.map((p) => {
                const key = `${m.id}:${p.id}`;
                const doneAt = state.practices[key];
                return (
                  <li key={p.id} className="panel lift" style={{ background: doneAt ? "var(--ink)" : "#fff", color: doneAt ? "#fff" : "var(--ink)" }}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div style={{ flex: "1 1 320px" }}>
                        <p className="small" style={{ fontWeight: 600, opacity: doneAt ? 0.85 : 0.7 }}>{skillById(p.skill).name} · ~{p.minutes} мин</p>
                        <h3 className="h3" style={{ marginTop: 4 }}>{p.title}</h3>
                        <p style={{ marginTop: 8, color: doneAt ? "#fff" : "var(--ink-70)" }}>{p.how}</p>
                        {doneAt && <p className="small" style={{ marginTop: 8 }}>Отмечено {fmt(doneAt)}</p>}
                      </div>
                      <button type="button" className={doneAt ? "btn btn--white btn--sm" : "btn btn--pink btn--sm"} aria-pressed={!!doneAt} onClick={() => togglePractice(key)}>
                        {doneAt ? "✓ Выполнено · отменить" : "Отметить выполненной"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        {/* Боковая колонка */}
        <aside className="grid content-start gap-6 lg:sticky lg:top-24 lg:self-start" aria-label="Следующий шаг и управление данными">
          <div className="panel panel--hard" style={{ boxShadow: "8px 8px 0 var(--pink)", padding: 24 }}>
            <Star className="h-8 w-8" fill="var(--pink)" />
            <p className="eyebrow" style={{ marginTop: 10 }}>Следующий шаг</p>
            <p className="h3" style={{ marginTop: 6 }}>{next.t}</p>
            <p style={{ marginTop: 8 }}>{next.p}</p>
            <Link href={next.href} className="btn btn--ink btn--sm mt-4">{next.cta}</Link>
          </div>
          <div className="panel">
            <p className="h3">Данные в этом браузере</p>
            <p className="muted small" style={{ marginTop: 6 }}>Миссий: {state.missions.length} · практик: {Object.keys(state.practices).length}. Данные не покидают устройство.</p>
            {!confirm ? (
              <button type="button" className="btn btn--line btn--sm mt-4" onClick={() => setConfirm(true)} disabled={!state.missions.length && !Object.keys(state.practices).length && state.draft.phase === "setup" && !state.draft.age}>
                Очистить локальные данные
              </button>
            ) : (
              <div role="alertdialog" aria-label="Подтверждение удаления" className="mt-4 pop">
                <p className="font-extrabold">Удалить все миссии, практики и выбранные параметры?</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button type="button" className="btn btn--ink btn--sm" onClick={() => { clearAll(); setConfirm(false); setPicked(null); }}>Да, удалить</button>
                  <button type="button" className="btn btn--line btn--sm" onClick={() => setConfirm(false)}>Отмена</button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
