import { expect, it, vi } from "vitest";
import { deliver } from "../src/server/mail.server";
vi.mock("@tanstack/react-start/server", () => ({
  getRequestIP: () => "127.0.0.1",
}));
it("requires provider acceptance and limits repeated messages", async () => {
  vi.stubEnv("RESEND_API_KEY", "test");
  vi.stubEnv("CONTACT_FROM", "test@example.org");
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 500 }))
    .mockImplementation(async () => Response.json({ id: "message-id" }));
  vi.stubGlobal("fetch", fetch);
  const draft = {
    name: "Test",
    email: "test@example.org",
    subject: "Test",
    message: "Only a test",
  };
  expect(await deliver(draft)).toBe(false);
  expect(await deliver(draft)).toBe(true);
  await deliver(draft);
  expect(await deliver(draft)).toBe(false);
  expect(fetch).toHaveBeenCalledTimes(3);
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
