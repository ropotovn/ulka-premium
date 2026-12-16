import Link from "next/link";
import { Sign } from "@/components/graphics";

export default function NotFound() {
  return (
    <section className="on-white section">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="display">Эту страницу мы <span className="accent pink-text">не нашли</span></h1>
          <p className="lead muted" style={{ marginTop: 16 }}>Ошибка 404. Ошибка — это ход. Вернитесь на главную или сразу пройдите первую миссию.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/" className="btn btn--ink">На главную</Link>
            <Link href="/mission" className="btn btn--pink">Первая миссия</Link>
            <Link href="/journal" className="btn btn--line">Журнал</Link>
          </div>
        </div>
        <Sign className="float w-[min(50vw,240px)]" fill="#3B64FF" />
      </div>
    </section>
  );
}
