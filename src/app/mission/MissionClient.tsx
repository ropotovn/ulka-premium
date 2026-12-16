"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArticleArt, Radar, SkillGlyph, type ArtKind, type Tone } from "@/components/graphics";
import {
  INTERESTS, LEVEL_LABEL, SCENES, SKILLS, ageLabel, fill, interestById, levelOf, pickPractices, ranking, skillById, worldFor,
} from "@/content/mission";
import { finishMission, patchDraft, restartKeepingParams, useUlka } from "@/lib/store";

const AGES = [10, 11, 12, 13, 14];
const MAX_INTERESTS = 3;
const SCENE_ART: Record<string, [ArtKind, Tone]> = {
  team: ["orbit", "blue"],
  fail: ["bridge", "pink"],
  dispute: ["duo", "ink"],
  tool: ["gamepad", "blue"],
  boring: ["stairs", "pink"],
};

function Progress({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div>
      <p className="muted small" id="mission-progress-label" style={{ fontWeight: 600 }}>{label}</p>
      <div role="progressbar" aria-labelledby="mission-progress-label" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="mt-2 flex gap-2">
        {Array.from({ length: max }, (_, i) => (
          <i key={i} style={{ flex: 1, height: 10, borderRadius: 6, border: "2px solid var(--ink)", background: i < value ? "var(--pink)" : "#fff", transition: "background-color .3s" }} />
        ))}
      </div>
    </div>
  );
}

export function MissionClient() {
  const { state, ready } = useUlka();
  const d = state.draft;
  const [errors, setErrors] = useState<{ age?: string; interests?: string }>({});
  const head = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  const rec = d.phase === "result" ? (state.missions.find((m) => m.id === d.resultId) ?? null) : null;
  const phase = d.phase === "result" && !rec ? "setup" : d.phase;
  const sceneIdx = Math.min(d.scene, SCENES.length - 1);

  // при смене шага — фокус на заголовок и мягкий возврат к началу блока
  useEffect(() => {
    if (!ready) return;
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    head.current?.focus({ preventScroll: true });
    const top = head.current ? head.current.getBoundingClientRect().top : 0;
    if (top < 80) window.scrollTo({ top: window.scrollY + top - 110, behavior: "smooth" });
  }, [phase, sceneIdx, ready]);

  if (!ready) return <div className="panel" style={{ minHeight: 420 }} aria-busy="true" aria-label="Загружаем миссию" />;

  /* ---------- 1. Параметры ---------- */
  if (phase === "setup") {
    const toggle = (id: string) => {
      const has = d.interests.includes(id);
      if (!has && d.interests.length >= MAX_INTERESTS) {
        setErrors({ interests: `Можно выбрать до ${MAX_INTERESTS} интересов. Снимите один, чтобы выбрать другой.` });
        return;
      }
      setErrors({});
      patchDraft({ interests: has ? d.interests.filter((x) => x !== id) : [...d.interests, id] });
    };
    const start = () => {
      const e: typeof errors = {};
      if (d.age == null) e.age = "Выберите возраст ребёнка — от него зависит подача миссии.";
      if (!d.interests.length) e.interests = "Выберите хотя бы один интерес — мир миссии соберётся под него.";
      setErrors(e);
      if (e.age || e.interests) return;
      patchDraft({ phase: "play", scene: 0, answers: {} });
    };
    return (
      <div className="panel panel--hard" style={{ boxShadow: "10px 10px 0 var(--pink)" }}>
        <Progress label="Шаг 1: параметры" value={0} max={SCENES.length} />
        <h1 ref={head} tabIndex={-1} className="h1" style={{ marginTop: 22, outline: "none" }}>Соберём миссию под вашего ребёнка</h1>
        <p className="muted" style={{ marginTop: 10 }}>Два вопроса. Имя ребёнка и почта не нужны.</p>

        <fieldset style={{ border: 0, padding: 0, marginTop: 28 }}>
          <legend className="h3" style={{ marginBottom: 12 }}>Сколько лет ребёнку?</legend>
          <div role="radiogroup" aria-describedby={errors.age ? "err-age" : undefined} className="flex flex-wrap gap-3">
            {AGES.map((a) => (
              <button key={a} type="button" role="radio" aria-checked={d.age === a} className="chip" style={{ minWidth: 72, justifyContent: "center" }} onClick={() => { setErrors((x) => ({ ...x, age: undefined })); patchDraft({ age: a }); }}>
                {a}
              </button>
            ))}
          </div>
          {errors.age && <p id="err-age" role="alert" className="field-error">{errors.age}</p>}
        </fieldset>

        <fieldset style={{ border: 0, padding: 0, marginTop: 30 }}>
          <legend className="h3" style={{ marginBottom: 4 }}>Что сейчас интересно ребёнку?</legend>
          <p className="muted small" style={{ marginBottom: 12 }}>Можно выбрать до трёх. Выбрано: {d.interests.length} из {MAX_INTERESTS}.</p>
          <div className="flex flex-wrap gap-3" aria-describedby={errors.interests ? "err-int" : undefined}>
            {INTERESTS.map((it) => (
              <button key={it.id} type="button" className="chip" aria-pressed={d.interests.includes(it.id)} onClick={() => toggle(it.id)}>
                <span className="tick" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12"><path d="m2 6 3 3 5-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                {it.label}
              </button>
            ))}
          </div>
          {errors.interests && <p id="err-int" role="alert" className="field-error">{errors.interests}</p>}
        </fieldset>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <button type="button" className="btn btn--pink" onClick={start}>Начать миссию <span className="arrow" aria-hidden="true">→</span></button>
          {state.missions.length > 0 && <Link className="link" href="/cabinet">Мои результаты в кабинете</Link>}
        </div>
        <p className="muted small" style={{ marginTop: 16 }}>Миссия займёт около 5 минут. Ответы и результат сохраняются только в этом браузере.</p>
      </div>
    );
  }

  /* ---------- 2. Игра ---------- */
  if (phase === "play") {
    const scene = SCENES[sceneIdx];
    const world = worldFor(d.interests, sceneIdx);
    const chosen = d.answers[scene.id];
    const choice = scene.choices.find((c) => c.id === chosen);
    const [kind, tone] = SCENE_ART[scene.id];
    const last = sceneIdx === SCENES.length - 1;
    return (
      <div className="panel panel--hard" style={{ boxShadow: "10px 10px 0 var(--blue)", padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "clamp(18px,3vw,28px)", borderBottom: "2px solid var(--ink)" }} className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
          <button type="button" className="btn btn--line btn--sm" onClick={() => (sceneIdx === 0 ? patchDraft({ phase: "setup" }) : patchDraft({ scene: sceneIdx - 1 }))}>
            <span aria-hidden="true">←</span> {sceneIdx === 0 ? "К параметрам" : "Назад"}
          </button>
          <Progress label={`Ситуация ${sceneIdx + 1} из ${SCENES.length}`} value={sceneIdx + (chosen ? 1 : 0)} max={SCENES.length} />
        </div>
        <div className="grid md:grid-cols-[0.75fr_1.25fr]">
          <div style={{ borderBottom: "2px solid var(--ink)", minHeight: 160 }} className="md:border-b-0 md:border-r-2 md:border-[var(--ink)]">
            <div style={{ height: "100%", minHeight: 160, maxHeight: 320 }}><ArticleArt kind={kind} tone={tone} /></div>
          </div>
          <div style={{ padding: "clamp(18px,3vw,32px)" }} key={scene.id} className="pop">
            <p className="muted small" style={{ fontWeight: 600 }}>Мир «{world.world}»</p>
            <h1 ref={head} tabIndex={-1} className="h2" style={{ marginTop: 8, outline: "none" }}>{scene.title}</h1>
            <p style={{ marginTop: 12 }}>{fill(scene.prompt, world)}</p>

            <div role="radiogroup" aria-label="Что вы делаете?" className="mt-6 grid gap-3">
              {scene.choices.map((c, i) => (
                <button key={c.id} type="button" role="radio" aria-checked={chosen === c.id} className="chip" style={{ justifyContent: "flex-start", textAlign: "left", width: "100%" }} onClick={() => patchDraft({ answers: { ...d.answers, [scene.id]: c.id } })}>
                  <span aria-hidden="true" style={{ width: 28, height: 28, borderRadius: 8, border: "2px solid currentColor", display: "grid", placeItems: "center", flex: "none", fontWeight: 800 }}>{"АБВ"[i]}</span>
                  {c.text}
                </button>
              ))}
            </div>

            <div aria-live="polite" style={{ minHeight: 96, marginTop: 20 }}>
              {choice ? (
                <div key={choice.id} className="pop" style={{ borderLeft: "6px solid var(--pink)", paddingLeft: 16 }}>
                  <p className="small" style={{ fontWeight: 700 }}>Что произошло</p>
                  <p style={{ marginTop: 4 }}>{choice.consequence}</p>
                </div>
              ) : (
                <p className="muted">Выберите действие — и увидите, что произойдёт в мире.</p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <button type="button" className="btn btn--pink" disabled={!choice} onClick={() => (last ? finishMission() : patchDraft({ scene: sceneIdx + 1 }))}>
                {last ? "Завершить миссию" : "Дальше"} <span className="arrow" aria-hidden="true">→</span>
              </button>
              {!choice && <span className="muted small">Кнопка включится после выбора</span>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- 3. Результат ---------- */
  const r = rec!;
  const values = SKILLS.map((s) => r.values[s.id]);
  const { strong, grow } = ranking(r.values);
  const top = skillById(strong[0]);
  const step = pickPractices(r.values, r.interests)[0];
  return (
    <div className="panel panel--hard" style={{ boxShadow: "10px 10px 0 var(--pink)", padding: "clamp(20px,3.5vw,40px)" }}>
      <Progress label="Миссия завершена" value={SCENES.length} max={SCENES.length} />
      <p className="muted" style={{ marginTop: 24, fontWeight: 600 }}>Демо-результат · {ageLabel(r.age)} · {r.interests.map((i) => interestById(i)?.label).join(", ")}</p>
      <h1 ref={head} tabIndex={-1} className="h1" style={{ marginTop: 8, outline: "none" }}>
        Карта сил: сегодня ярче всего — <span className="accent pink-text">{top.name.toLowerCase()}</span>
      </h1>
      <p className="muted" style={{ marginTop: 10, maxWidth: 680 }}>
        Это наблюдения по одной короткой миссии, а не оценка личности и не диагноз. Расчёт идёт по локальным правилам на ваших ответах, искусственный интеллект не используется.
      </p>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[320px_1fr]">
        <Radar className="mx-auto w-full max-w-[320px]" values={values} />
        <ul className="grid gap-4">
          {SKILLS.map((s, i) => {
            const lv = levelOf(r.values[s.id]);
            return (
              <li key={s.id}>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-extrabold"><SkillGlyph id={s.id} className="h-6 w-6" />{i + 1}. {s.name}</span>
                </div>
                <div className={`bar mt-2 ${lv === "strong" ? "pink" : ""}`}><i style={{ "--v": Math.max(0.06, r.values[s.id]) } as React.CSSProperties} /></div>
                <p className="muted small" style={{ marginTop: 4 }}>{LEVEL_LABEL[lv]}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <h2 className="h2" style={{ marginTop: 44 }}>Как это проявилось по эпизодам</h2>
      <ol className="mt-5 grid gap-0">
        {SCENES.map((sc, i) => {
          const ch = sc.choices.find((c) => c.id === r.answers[sc.id]);
          return (
            <li key={sc.id} className="grid gap-1 sm:grid-cols-[220px_1fr] sm:gap-6" style={{ borderTop: "2px solid var(--ink)", padding: "16px 0" }}>
              <p className="font-extrabold">{i + 1}. {sc.title}</p>
              <div>
                <p className="muted small">Выбрано: {ch?.text}</p>
                <p style={{ marginTop: 4 }}>{ch?.observation}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="on-blue mt-10" style={{ borderRadius: "var(--radius)", padding: "clamp(18px,3vw,30px)", border: "2px solid var(--ink)" }}>
        <p className="small" style={{ fontWeight: 700 }}>Шаг на неделю</p>
        <p className="h3" style={{ marginTop: 6 }}>{step.title}</p>
        <p style={{ marginTop: 8 }}>{step.how}</p>
        <p className="small" style={{ marginTop: 10 }}>Растущие направления сейчас: {grow.map((g) => skillById(g).name.toLowerCase()).join(" и ")}. Вопрос для разговора: «{skillById(grow[0]).ask}»</p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href="/cabinet" className="btn btn--pink">Открыть в личном кабинете <span className="arrow" aria-hidden="true">→</span></Link>
        <button type="button" className="btn btn--line" onClick={() => restartKeepingParams()}>Пройти ещё раз с другими интересами</button>
      </div>
      <p className="muted small" style={{ marginTop: 14 }}>Результат уже сохранён в этом браузере — после обновления страницы он останется в кабинете.</p>
    </div>
  );
}
