"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Star } from "./graphics";

const VOICES = [
  {
    text: "Думала, будет очередной кружок. А дочка пришла и говорит: „мама, я сегодня договорилась“. Это для меня было важнее любой пятёрки. Было интересно увидеть, как ребёнок взаимодействует с другими ребятами и проявляет себя в команде.",
    name: "Анна",
    role: "мама Софии, 11 лет",
  },
  {
    text: "Сложно заставить что-то делать „для будущего“. А тут формат песочницы — зашло на ура. Понравился персональный отчёт под ребёнка. Самое крутое — анализ реальных действий ребёнка „под капотом“ и развитие чего-то предметного, что в любом случае пригодится в жизни.",
    name: "Игорь",
    role: "папа Кирилла, 13 лет",
  },
  {
    text: "Сын стеснительный, я переживал. После двух миссий начал сам собирать рюкзак и предлагать идеи на семейном совете. Не магия — но очень похоже.",
    name: "Дмитрий",
    role: "папа Артёма, 9 лет",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const n = VOICES.length;
  const go = useCallback((next: number) => setI((next + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(i - 1);
      if (e.key === "ArrowRight") go(i + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);

  return (
    <div
      role="group"
      aria-roledescription="карусель"
      aria-label="Отзывы родителей"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
    >
      <div className="slider">
        <div className="slider__track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {VOICES.map((v, idx) => (
            <figure
              key={v.name}
              className="slider__slide"
              role="group"
              aria-roledescription="слайд"
              aria-label={`Отзыв ${idx + 1} из ${n}`}
              aria-hidden={idx !== i}
            >
              <div className="panel panel--hard" style={{ boxShadow: "10px 10px 0 var(--ink)", padding: "clamp(22px,3.4vw,44px)" }}>
                <div className="flex items-center gap-3">
                  <Star className="h-7 w-7" fill="var(--pink)" />
                  <span className="muted small">{v.role}</span>
                </div>
                <blockquote style={{ marginTop: 18, fontSize: "clamp(1.2rem,2.1vw,1.6rem)", lineHeight: 1.45, fontWeight: 500, maxWidth: "48ch" }}>
                  «{v.text}»
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-full font-extrabold" style={{ background: "var(--ink)", color: "#fff", fontSize: "1.2rem" }}>
                    {v.name[0]}
                  </span>
                  <span style={{ fontWeight: 750, fontSize: "1.1rem" }}>{v.name}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex items-center" role="tablist" aria-label="Выбор отзыва">
          {VOICES.map((v, idx) => (
            <button key={v.name} type="button" className="dot" role="tab" aria-current={idx === i} aria-label={`Отзыв ${idx + 1}: ${v.name}`} onClick={() => go(idx)}>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className="btn btn--line btn--sm" aria-label="Предыдущий отзыв" onClick={() => go(i - 1)}>
            <span aria-hidden="true">←</span>
          </button>
          <span className="small muted" aria-live="polite" style={{ minWidth: 52, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>
            {i + 1} / {n}
          </span>
          <button type="button" className="btn btn--line btn--sm" aria-label="Следующий отзыв" onClick={() => go(i + 1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
