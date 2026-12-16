import { NextResponse } from "next/server";
import { db, hasDatabase } from "@/db";
import { leads } from "@/db/schema";

export const dynamic = "force-dynamic";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Не удалось прочитать форму. Попробуйте ещё раз." } }, { status: 400 });
  }
  // скрытое поле-ловушка для ботов: отвечаем «успехом», но ничего не сохраняем
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const contact = clean(body.contact, 160);
  const childAge = clean(body.childAge, 16);
  const interests = clean(body.interests, 300);
  const goals = clean(body.goals, 300);
  const source = clean(body.source, 64) || "quiz";
  const role = body.role === "organization" ? "organization" : "parent";
  const email = clean(body.email, 254).toLowerCase() || null;

  if (!contact) return NextResponse.json({ ok: false, errors: { contact: "Напишите имя и телефон, телеграм или e-mail — иначе мы не сможем ответить." } }, { status: 422 });
  if (contact.length < 5 || !/[0-9@]/.test(contact))
    return NextResponse.json({ ok: false, errors: { contact: "Добавьте телефон, телеграм или e-mail. Например: Анна, +7 900 000-00-00" } }, { status: 422 });
  if (!childAge) return NextResponse.json({ ok: false, errors: { childAge: "Выберите возраст ребёнка." } }, { status: 422 });
  if (!interests) return NextResponse.json({ ok: false, errors: { interests: "Отметьте хотя бы один интерес." } }, { status: 422 });

  // If no database is attached (preview deployment), deliver the lead by e-mail via FormSubmit.
  if (!hasDatabase) {
    try {
      const resp = await fetch("https://formsubmit.co/ajax/ropotovnr@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `ULKA — новая заявка (${source})`,
          contact,
          email: email ?? "",
          role,
          child_age: childAge,
          interests,
          goals,
          source,
        }),
      });
      if (!resp.ok) throw new Error(`FormSubmit ${resp.status}`);
      return NextResponse.json({ ok: true });
    } catch (e) {
      console.error("lead email failed", e);
      return NextResponse.json({ ok: false, errors: { form: "Сервер временно недоступен. Попробуйте через минуту." } }, { status: 500 });
    }
  }

  try {
    await db.insert(leads).values({ contact, email, role, childAge, interests, goals, source });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("lead insert failed", e);
    return NextResponse.json({ ok: false, errors: { form: "Сервер временно недоступен. Попробуйте через минуту." } }, { status: 500 });
  }
}
