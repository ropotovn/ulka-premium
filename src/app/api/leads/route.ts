import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mail";
import { appendLeadToSheet } from "@/lib/sheets";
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

  const lines = [
    "Новая заявка с сайта ULKA",
    "",
    `Контакт: ${contact}`,
    email ? `E-mail: ${email}` : "E-mail: не указан",
    `Кто: ${role === "organization" ? "школа или центр" : "родитель"}`,
    `Возраст ребёнка: ${childAge}`,
    `Интересы: ${interests}`,
    `Цели: ${goals || "не выбраны"}`,
    `Источник: ${source}`,
    `Время: ${new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })} (МСК)`,
  ];

  // 1. The team's Google Sheet («Данные ulka») — same 5 columns as the old ULKA site.
  let sheetOk = false;
  try {
    await appendLeadToSheet({ contact, childAge, interests, goals });
    sheetOk = true;
  } catch (e) {
    console.error("lead sheet failed", e);
  }

  // 2. PostgreSQL if DATABASE_URL is configured.
  let dbOk = false;
  if (hasDatabase) {
    try {
      await db.insert(leads).values({ contact, email, role, childAge, interests, goals, source });
      dbOk = true;
    } catch (e) {
      console.error("lead insert failed", e);
    }
  }

  // 3. E-mail notification + confirmation to the parent.
  let emailOk = false;
  try {
    await sendMail({
      to: "ropotovnr@gmail.com",
      subject: `ULKA — новая заявка: ${contact}`.slice(0, 120),
      text: lines.join("\n"),
      replyTo: email ?? undefined,
    });
    emailOk = true;
    if (email) {
      try {
        await sendMail({
          to: email,
          subject: "ULKA — заявка получена",
          text: [
            "Здравствуйте!",
            "",
            "Спасибо, ваша заявка на первую миссию ULKA получена. Мы свяжемся с вами, чтобы подобрать миссию под возраст и интересы ребёнка.",
            "",
            "А пока можно пройти демо-миссию прямо на сайте: https://ulka-platform.ru/mission",
            "",
            "Команда ULKA",
          ].join("\n"),
        });
      } catch (e) {
        console.error("auto-reply failed", e);
      }
    }
  } catch (e) {
    console.error("lead email failed", e);
  }

  if (sheetOk || dbOk || emailOk) return NextResponse.json({ ok: true });

  // 4. Backup channel: Telegram team chat.
  try {
    const token = process.env.TELEGRAM_BOT_TOKEN_B64
      ? Buffer.from(process.env.TELEGRAM_BOT_TOKEN_B64, "base64").toString("utf8")
      : process.env.TELEGRAM_BOT_TOKEN;
    if (!token) throw new Error("Telegram token is not configured");
    const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: 476641608, text: lines.join("\n"), disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) throw new Error(`Telegram ${resp.status}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("lead telegram failed", e);
    return NextResponse.json({ ok: false, errors: { form: "Сервер временно недоступен. Попробуйте через минуту." } }, { status: 500 });
  }
}
