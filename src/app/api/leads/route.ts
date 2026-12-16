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

  // No database attached: deliver the lead straight to Telegram (ULKA team chat).
  if (!hasDatabase) {
    try {
      const token = process.env.TELEGRAM_BOT_TOKEN_B64
        ? Buffer.from(process.env.TELEGRAM_BOT_TOKEN_B64, "base64").toString("utf8")
        : process.env.TELEGRAM_BOT_TOKEN;
      if (!token) throw new Error("Telegram token is not configured");
      const lines = [
        "ULKA — новая заявка",
        `Контакт: ${contact}`,
        email ? `E-mail: ${email}` : "",
        `Роль: ${role === "organization" ? "организация" : "родитель"}`,
        `Возраст ребёнка: ${childAge}`,
        `Интересы: ${interests}`,
        goals ? `Цели: ${goals}` : "",
        `Источник: ${source}`,
      ].filter(Boolean);
      const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: 476641608, text: lines.join("\n"), disable_web_page_preview: true }),
        signal: AbortSignal.timeout(8000),
      });
      if (!resp.ok) throw new Error(`Telegram ${resp.status}: ${(await resp.text()).slice(0, 200)}`);
      return NextResponse.json({ ok: true });
    } catch (e) {
      console.error("lead telegram failed", e);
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
