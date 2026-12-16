"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { INTERESTS } from "@/content/mission";

const AGES = [10, 11, 12, 13, 14];
const GOALS = ["Самостоятельность", "Уверенность в себе", "Умение общаться", "Критическое мышление", "Креативность", "Лидерство"];
const STEPS = ["Интересы", "Возраст", "Цели", "Контакт"];

type Err = { interests?: string; age?: string; goals?: string; contact?: string; form?: string };

export function ApplyForm() {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState<string[]>([]);
  const [age, setAge] = useState<number | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [contact, setContact] = useState("");
  const [role, setRole] = useState<"parent" | "organization">("parent");
  const [honey, setHoney] = useState("");
  const [errors, setErrors] = useState<Err>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(false);

  const focusHead = () => {
    if (!first.current) {
      first.current = true;
      return;
    }
    head.current?.focus({ preventScroll: true });
  };

  const toggle = (list: string[], val: string, set: (v: string[]) => void, max = 3) => {
    const has = list.includes(val);
    if (!has && list.length >= max) return set([...list.slice(1), val]);
    set(has ? list.filter((x) => x !== val) : [...list, val]);
  };

  const next = () => {
    const e: Err = {};
    if (step === 0 && !interests.length) e.interests = "Отметьте хотя бы один интерес — под него мы соберём миссию.";
    if (step === 1 && age == null) e.age = "Выберите возраст ребёнка.";
    if (step === 2 && !goals.length) e.goals = "Выберите, что хотите развить. Можно несколько.";
    setErrors(e);
    if (Object.keys(e).length) return;
    focusHead();
    setStep((s) => s + 1);
  };

  const back = () => {
    setErrors({});
    focusHead();
    setStep((s) => Math.max(0, s - 1));
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Err = {};
    if (contact.trim().length < 5 || !/[0-9@]/.test(contact)) e.contact = "Напишите имя и телефон, телеграм или e-mail. Например: Анна, +7 900 000-00-00";
    setErrors(e);
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact,
          email: /@/.test(contact) ? (contact.match(/[\w.+-]+@[\w.-]+\.\w{2,}/)?.[0] ?? "") : "",
          role,
          childAge: String(age),
          interests: interests.join(", "),
          goals: goals.join(", "),
          source: "quiz",
          website: honey,
        }),
      });
      const data = (await res.json()) as { ok: boolean; errors?: Err };
      if (data.ok) {
        setState("done");
        return;
      }
      setState("idle");
      setErrors(data.errors ?? { form: "Не получилось отправить. Попробуйте ещё раз." });
    } catch {
      setState("idle");
      setErrors({ form: "Нет соединения. Проверьте интернет и попробуйте ещё раз." });
    }
  }

  if (state === "done") {
    return (
      <div className="panel panel--hard pop" style={{ boxShadow: "10px 10px 0 var(--ink)", padding: "clamp(22px,3.4vw,40px)" }} role="status">
        <h3 className="h2">Заявка у нас. Спасибо!</h3>
        <p className="muted" style={{ marginTop: 12, maxWidth: "52ch" }}>
          Мы напишем или позвоним, чтобы подобрать миссию под {age != null ? `${age} лет` : "возраст ребёнка"} и его интересы: {interests.join(", ").toLowerCase()}.
        </p>
        <p className="muted" style={{ marginTop: 8, maxWidth: "52ch" }}>А пока можно пройти демо-миссию — она открывается сразу, без регистрации.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/mission" className="btn btn--pink">Пройти демо-миссию <span className="arrow" aria-hidden="true">→</span></Link>
          <a href="/journal?aud=parents" className="btn btn--line">Почитать журнал</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="panel panel--hard" style={{ boxShadow: "10px 10px 0 var(--ink)", padding: "clamp(20px,3.2vw,40px)" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="small muted" style={{ fontWeight: 600 }}>Шаг {step + 1} из {STEPS.length} · {STEPS[step]}</p>
        <div className="flex gap-2" role="progressbar" aria-label="Заполнение анкеты" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
          {STEPS.map((s, idx) => (
            <i key={s} style={{ width: 34, height: 8, borderRadius: 5, border: "2px solid var(--ink)", background: idx <= step ? "var(--pink)" : "#fff", transition: "background-color .25s" }} />
          ))}
        </div>
      </div>

      <div key={step} className="pop" style={{ marginTop: 22 }}>
        {step === 0 && (
          <fieldset style={{ border: 0, padding: 0 }}>
            <legend>
              <h3 ref={head} tabIndex={-1} className="h2" style={{ outline: "none" }}>Что сейчас интересно ребёнку?</h3>
              <p className="muted small" style={{ marginTop: 8 }}>Можно выбрать до трёх — мир миссии соберётся под них.</p>
            </legend>
            <div className="mt-5 flex flex-wrap gap-3">
              {INTERESTS.map((it) => (
                <button key={it.id} type="button" className="chip" aria-pressed={interests.includes(it.id)} onClick={() => { setErrors({}); toggle(interests, it.id, setInterests); }}>
                  {it.label}
                </button>
              ))}
            </div>
            {errors.interests && <p role="alert" className="field-error">{errors.interests}</p>}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset style={{ border: 0, padding: 0 }}>
            <legend>
              <h3 ref={head} tabIndex={-1} className="h2" style={{ outline: "none" }}>Сколько лет ребёнку?</h3>
              <p className="muted small" style={{ marginTop: 8 }}>Мы подберём миссии под возраст.</p>
            </legend>
            <div role="radiogroup" className="mt-5 flex flex-wrap gap-3">
              {AGES.map((a) => (
                <button key={a} type="button" role="radio" aria-checked={age === a} className="chip" style={{ minWidth: 72, justifyContent: "center" }} onClick={() => { setErrors({}); setAge(a); }}>
                  {a}
                </button>
              ))}
            </div>
            {errors.age && <p role="alert" className="field-error">{errors.age}</p>}
          </fieldset>
        )}

        {step === 2 && (
          <fieldset style={{ border: 0, padding: 0 }}>
            <legend>
              <h3 ref={head} tabIndex={-1} className="h2" style={{ outline: "none" }}>Что вы хотите развить?</h3>
              <p className="muted small" style={{ marginTop: 8 }}>Это не тест: вы выбираете, на что смотреть в первую очередь.</p>
            </legend>
            <div className="mt-5 flex flex-wrap gap-3">
              {GOALS.map((g) => (
                <button key={g} type="button" className="chip" aria-pressed={goals.includes(g)} onClick={() => { setErrors({}); toggle(goals, g, setGoals); }}>
                  {g}
                </button>
              ))}
            </div>
            {errors.goals && <p role="alert" className="field-error">{errors.goals}</p>}
          </fieldset>
        )}

        {step === 3 && (
          <fieldset style={{ border: 0, padding: 0 }}>
            <legend>
              <h3 ref={head} tabIndex={-1} className="h2" style={{ outline: "none" }}>Как с вами связаться?</h3>
              <p className="muted small" style={{ marginTop: 8 }}>Имя и телефон, телеграм или e-mail — как вам удобнее.</p>
            </legend>
            <div className="field mt-5">
              <label htmlFor={`${uid}-contact`}>Контакт для связи</label>
              <input
                id={`${uid}-contact`}
                name="contact"
                className="input"
                autoComplete="name"
                placeholder="Анна, +7 900 000-00-00"
                value={contact}
                onChange={(e) => { setContact(e.target.value); setErrors((x) => ({ ...x, contact: undefined })); }}
                aria-invalid={errors.contact ? true : undefined}
                aria-describedby={errors.contact ? `${uid}-err` : undefined}
              />
              {errors.contact && <p id={`${uid}-err`} role="alert" className="field-error">{errors.contact}</p>}
            </div>
            <div className="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="Кто вы">
              {([["parent", "Я родитель"], ["organization", "Я из школы или центра"]] as const).map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={role === v} className="chip" style={{ minHeight: 44, fontSize: "1rem" }} onClick={() => setRole(v)}>
                  {l}
                </button>
              ))}
            </div>
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
              <input tabIndex={-1} autoComplete="off" name="website" value={honey} onChange={(e) => setHoney(e.target.value)} />
            </div>
          </fieldset>
        )}
      </div>

      {errors.form && <p role="alert" className="field-error" style={{ marginTop: 16 }}>{errors.form}</p>}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        {step === 3 ? (
          <button type="submit" className="btn btn--pink" disabled={state === "sending"}>
            {state === "sending" ? "Отправляем…" : "Отправить заявку"} <span className="arrow" aria-hidden="true">→</span>
          </button>
        ) : (
          <button type="button" className="btn btn--pink" onClick={next}>
            Дальше <span className="arrow" aria-hidden="true">→</span>
          </button>
        )}
        {step > 0 && (
          <button type="button" className="btn btn--line btn--sm" onClick={back}>
            <span aria-hidden="true">←</span> Назад
          </button>
        )}
      </div>
    </form>
  );
}
