// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { ChatComposer } from "./chat-composer";

afterEach(cleanup);

const editor = () => screen.getByRole("textbox", { name: "Message the agent" });

function renderComposer(props: Partial<ComponentProps<typeof ChatComposer>> = {}) {
  const onSend = vi.fn((_text: string) => true);
  const onStop = vi.fn();
  render(<ChatComposer onSend={onSend} onStop={onStop} placeholder="Ask the agent…" status="ready" {...props} />);
  return { onSend, onStop };
}

describe("ChatComposer", () => {
  it("sends the draft on Enter and empties the field", async () => {
    const user = userEvent.setup();
    const { onSend } = renderComposer();

    await user.type(editor(), "say hi{Enter}");

    expect(onSend.mock.calls).toEqual([["say hi"]]);
    expect(editor().textContent).toBe("");
    expect(editor().getAttribute("aria-disabled")).toBeNull();
  });

  it("starts a new line on Shift+Enter without sending", async () => {
    const user = userEvent.setup();
    const { onSend } = renderComposer();

    await user.type(editor(), "one{Shift>}{Enter}{/Shift}two");

    expect(onSend).not.toHaveBeenCalled();
    await user.keyboard("{Enter}");
    expect(onSend.mock.calls).toEqual([["one\ntwo"]]);
  });

  it("sends from the Send button", async () => {
    const user = userEvent.setup();
    const { onSend, onStop } = renderComposer();

    await user.type(editor(), "from the button");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(onSend.mock.calls).toEqual([["from the button"]]);
    expect(onStop).not.toHaveBeenCalled();
    expect(editor().textContent).toBe("");
  });

  it("keeps the draft when the turn is refused, as while a reply runs", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn((_text: string) => false);
    renderComposer({ onSend, status: "streaming" });

    await user.type(editor(), "next question{Enter}");

    expect(onSend.mock.calls).toEqual([["next question"]]);
    expect(editor().textContent).toBe("next question");
  });

  it.each(["submitted", "streaming"] as const)("turns the button into Stop while the reply is %s", async (status) => {
    const user = userEvent.setup();
    const { onSend, onStop } = renderComposer({ status });

    expect(screen.queryByRole("button", { name: "Send message" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Stop reply" }));

    expect(onStop).toHaveBeenCalledTimes(1);
    expect(onSend).not.toHaveBeenCalled();
  });

  it("closes typing but keeps Stop open while another client's reply runs", async () => {
    const user = userEvent.setup();
    const { onStop } = renderComposer({ locked: true, status: "streaming" });

    expect(editor().getAttribute("aria-disabled")).toBe("true");
    const stop = screen.getByRole("button", { name: "Stop reply" }) as HTMLButtonElement;
    expect(stop.disabled).toBe(false);
    await user.click(stop);
    expect(onStop).toHaveBeenCalledTimes(1);
  });

  it("closes typing and the button while the chat loads", () => {
    renderComposer({ disabled: true });

    expect(editor().getAttribute("aria-disabled")).toBe("true");
    expect((screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement).disabled).toBe(true);
  });
});
