"use client";

import { useState } from "react";
import { Star } from "./graphics";

const PHRASES = ["договаривается с другими", "ведёт за собой", "пробует снова", "пробует новое", "ошибается без страха", "принимает решения"];

function Group({ hidden }: { hidden?: boolean }) {
  // две копии фразы в группе — чтобы строка точно перекрывала широкие экраны; стык бесшовный
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {[0, 1].flatMap((k) =>
        PHRASES.map((p) => (
          <span key={`${k}-${p}`} style={{ display: "contents" }}>
            <span className="marquee__item">{p}</span>
            <Star className="marquee__star" fill="#FF2E93" />
          </span>
        )),
      )}
    </div>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={`marquee${paused ? " is-paused" : ""}`} aria-label="Что развивает ребёнок: договаривается с другими, ведёт за собой, пробует снова, пробует новое, ошибается без страха, принимает решения">
      <div className="marquee__viewport">
        <div className="marquee__track">
          <Group />
          <Group hidden />
        </div>
      </div>
      <button type="button" className="marquee__btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
        <span className="sr-only">{paused ? "Запустить бегущую строку" : "Остановить бегущую строку"}</span>
      </button>
    </section>
  );
}
