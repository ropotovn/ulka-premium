type Mail = { to: string; subject: string; text: string; replyTo?: string };

const FROM = "ULKA <ropotovnr@gmail.com>";

async function accessToken(): Promise<string> {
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

function rawMessage({ to, subject, text, replyTo }: Mail): string {
  const headers = [
    `From: ${FROM}`,
    `To: ${to}`,
    ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    `Subject: =?UTF-8?B?${Buffer.from(subject).toString("base64")}?=`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
  ];
  const body = Buffer.from(text, "utf8").toString("base64").replace(/.{1,76}/g, "$&\r\n");
  const raw = `${headers.join("\r\n")}\r\n\r\n${body}`;
  return Buffer.from(raw, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function sendMail(mail: Mail): Promise<void> {
  const token = await accessToken();
  const resp = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: rawMessage(mail) }),
    signal: AbortSignal.timeout(9000),
  });
  if (!resp.ok) throw new Error(`Gmail ${resp.status}: ${(await resp.text()).slice(0, 200)}`);
}
