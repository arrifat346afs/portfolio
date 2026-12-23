import { getRequestIP } from "@tanstack/react-start/server";
import { email } from "../data/profile";
const requests = new Map<string, number[]>();
export async function deliver(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const { RESEND_API_KEY: key, CONTACT_FROM: from } = process.env;
  if (!key || !from) return false;
  const ip = getRequestIP({ xForwardedFor: !!process.env.VERCEL }) || "unknown";
  const now = Date.now();
  for (const [id, times] of requests)
    if (times.at(-1)! < now - 600000) requests.delete(id);
  const recent = (requests.get(ip) || []).filter((time) => time > now - 600000);
  if (recent.length >= 3 || requests.size > 5000) return false;
  requests.set(ip, [...recent, now]);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: email,
      subject: data.subject,
      reply_to: data.email,
      text: data.name + " <" + data.email + ">\n\n" + data.message,
    }),
    signal: AbortSignal.timeout(8000),
  });
  return response.ok && Boolean((await response.json()).id);
}
