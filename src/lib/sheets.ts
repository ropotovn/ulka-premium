const SPREADSHEET_ID = "1h_ipoVZxknQCd19sFnpbnLMIGrsL-1-4b0CvXxTiRVk";

async function googleAccessToken(): Promise<string> {
  const hex = process.env.GMAIL_OAUTH_HEX;
  if (!hex) throw new Error("GMAIL_OAUTH_HEX is not configured");
  const creds = JSON.parse(Buffer.from(hex, "hex").toString("utf8")) as {
    client_id: string;
    client_secret: string;
    refresh_token: string;
  };
  const resp = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: creds.client_id,
      client_secret: creds.client_secret,
      refresh_token: creds.refresh_token,
      grant_type: "refresh_token",
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!resp.ok) throw new Error(`OAuth ${resp.status}: ${(await resp.text()).slice(0, 160)}`);
  const data = (await resp.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("OAuth response has no access_token");
  return data.access_token;
}

function moscowTimestamp(): string {
  return new Date()
    .toLocaleString("ru-RU", {
      timeZone: "Europe/Moscow",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    .replace(",", "");
}

/** Append a lead to the «Данные ulka» spreadsheet. Columns match the old ULKA form:
 *  A — дата и время, B — интересы, C — возраст, D — цели, E — контакт. */
export async function appendLeadToSheet(input: {
  contact: string;
  childAge: string;
  interests: string;
  goals: string;
}): Promise<void> {
  const n = Number.parseInt(input.childAge, 10);
  const ageLabel = Number.isFinite(n) ? (n <= 11 ? "9–11 лет" : "12–14 лет") : input.childAge;
  const row = [
    moscowTimestamp(),
    input.interests,
    ageLabel,
    input.goals,
    input.contact,
  ];
  const token = await googleAccessToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
  const resp = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [row] }),
    signal: AbortSignal.timeout(9000),
  });
  if (!resp.ok) throw new Error(`Sheets ${resp.status}: ${(await resp.text()).slice(0, 220)}`);
}
