import { expect, it, vi } from "vitest";
import { deliver } from "../src/server/mail.server";
const sendMail = vi.fn();
vi.mock("nodemailer", () => ({
  default: { createTransport: () => ({ sendMail }) },
}));
vi.mock("@tanstack/react-start/server", () => ({
  getRequestIP: () => "127.0.0.1",
}));
it("requires provider acceptance and limits repeated messages", async () => {
  vi.stubEnv("GMAIL_USER", "test@gmail.com");
  vi.stubEnv("GMAIL_APP_PASSWORD", "test-app-password");
  sendMail.mockReset().mockResolvedValue({ accepted: ["test@gmail.com"] });
  const draft = {
    name: "Test",
    email: "test@example.org",
    subject: "Test",
    message: "Only a test",
  };
  expect(await deliver(draft)).toBe(true);
  expect(sendMail).toHaveBeenCalledWith(
    expect.objectContaining({
      from: "test@gmail.com",
      to: "test@gmail.com",
      replyTo: draft.email,
    }),
  );
  await deliver(draft);
  await deliver(draft);
  expect(await deliver(draft)).toBe(false);
  expect(sendMail).toHaveBeenCalledTimes(3);
  vi.unstubAllEnvs();
});
