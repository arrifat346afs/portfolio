import { getRequestIP } from "@tanstack/react-start/server";
import nodemailer from "nodemailer";
const requests = new Map<string, number[]>();
export async function deliver(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const { GMAIL_USER: user, GMAIL_APP_PASSWORD: password } = process.env;
  if (!user || !password) return false;
  const ip = getRequestIP({ xForwardedFor: !!process.env.VERCEL }) || "unknown";
  const now = Date.now();
  for (const [id, times] of requests)
    if (times.at(-1)! < now - 600000) requests.delete(id);
  const recent = (requests.get(ip) || []).filter((time) => time > now - 600000);
  if (recent.length >= 3 || requests.size > 5000) return false;
  requests.set(ip, [...recent, now]);
  try {
    const result = await nodemailer
      .createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user, pass: password },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      })
      .sendMail({
        from: user,
        to: user,
        replyTo: data.email,
        subject: data.subject,
        text: data.name + " <" + data.email + ">\n\n" + data.message,
      });
    return result.accepted.length > 0;
  } catch {
    return false;
  }
}
