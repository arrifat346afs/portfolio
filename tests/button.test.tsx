// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Button } from "../src/components/ui/button";

it("keeps ordinary actions from submitting and prevents duplicate submits while loading", () => {
  const submit = vi.fn((event) => event.preventDefault());
  const hierarchy = (loading: boolean) => (
    <form onSubmit={submit}>
      <Button variant="outline">Copy address</Button>
      <Button type="submit" loading={loading}>
        {loading ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
  const { rerender } = render(hierarchy(false));
  fireEvent.click(screen.getByRole("button", { name: "Copy address" }));
  expect(submit).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
  expect(submit).toHaveBeenCalledTimes(1);

  rerender(hierarchy(true));
  const pending = screen.getByRole("button", { name: "Sending…", busy: true });
  fireEvent.click(pending);
  expect(submit).toHaveBeenCalledTimes(1);
});
