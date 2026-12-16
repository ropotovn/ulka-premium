import type { Metadata } from "next";
import { MissionClient } from "./MissionClient";
import { Scribble } from "@/components/graphics";

export const metadata: Metadata = {
  title: "Первая миссия",
  description: "Интерактивная демо-миссия ULKA: выберите возраст и интересы ребёнка, пройдите пять игровых ситуаций и получите карту сил. Без регистрации.",
};

export default function MissionPage() {
  return (
    <section className="on-blue" style={{ paddingBlock: "clamp(28px,5vw,64px) clamp(56px,7vw,96px)" }}>
      <div className="wrap">
        <p className="h2" style={{ marginTop: 8, maxWidth: 780, marginBottom: 28 }} aria-hidden="true">
          Одна миссия: увидеть <Scribble now><span className="accent">силу</span></Scribble> и потренировать её
        </p>
        <MissionClient />
      </div>
    </section>
  );
}
