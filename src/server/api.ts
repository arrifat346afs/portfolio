import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
export const fields: Record<
  "name" | "email" | "subject" | "message",
  z.ZodType<string, string>
> = {
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.email("Enter a valid email").max(254),
  subject: z
    .string()
    .trim()
    .min(2, "Enter a subject")
    .max(150)
    .regex(/^[^\r\n]+$/),
  message: z.string().trim().min(10, "Write at least 10 characters").max(5000),
};
export const schema = z.object({ ...fields, website: z.string().max(0) });
export const send = createServerFn({ method: "POST" })
  .validator(schema)
  .handler(async ({ data }) => (await import("./mail.server")).deliver(data));
export const enabled = createServerFn({ method: "GET" }).handler(async () =>
  Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD),
);
