"use client";

import { Button } from "@ui-sdk/react/button";
import { TokenInput, TokenInputEditor, type TokenCodec } from "@ui-sdk/react/token-input";
import type { ChatStatus } from "ai";
import { CornerDownLeftIcon, SquareIcon } from "lucide-react";
import { useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

const plainTextCodec: TokenCodec = {
  parse: (text) => [text],
  format: (token) => token.label,
};

export interface ChatComposerProps {
  readonly placeholder: string;
  readonly status: ChatStatus;
  /** Nothing can be typed or pressed, as while the chat loads. */
  readonly disabled?: boolean;
  /** Typing is closed while Stop stays open, as while another client's reply runs. */
  readonly locked?: boolean;
  /** Answers whether the turn was taken. A refused turn keeps the draft. */
  readonly onSend: (text: string) => boolean;
  readonly onStop: () => void;
}

export function ChatComposer({ placeholder, status, disabled = false, locked = false, onSend, onStop }: ChatComposerProps) {
  const [draft, setDraft] = useState({ id: 0, focusEditor: false });
  const editor = useRef<HTMLDivElement>(null);
  const replying = status === "submitted" || status === "streaming";

  useLayoutEffect(() => {
    if (draft.focusEditor) editor.current?.focus();
  }, [draft]);

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = new FormData(form).get("message");
    if (typeof text !== "string" || !onSend(text)) return;

    // Remount the input so the next draft starts with an empty undo history.
    const focusEditor = form.ownerDocument.activeElement === editor.current;
    setDraft(({ id }) => ({ id: id + 1, focusEditor }));
  };

  return (
    <form
      className="flex flex-col rounded-3xl border border-input bg-card shadow-lg shadow-black/5 transition-colors has-[[data-slot=token-input-editor]:focus-visible]:border-ring has-[[data-slot=token-input-editor]:focus-visible]:ring-3 has-[[data-slot=token-input-editor]:focus-visible]:ring-ring/50"
      data-slot="chat-composer"
      onSubmit={send}
    >
      <TokenInput key={draft.id} codec={plainTextCodec} disabled={disabled || locked} name="message">
        <TokenInputEditor
          aria-label="Message the agent"
          className="max-h-48 min-h-16 w-full overflow-y-auto px-4 pt-3 pb-1 text-sm leading-6 wrap-break-word outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-empty:before:pointer-events-none data-empty:before:text-muted-foreground data-empty:before:content-[attr(aria-placeholder)]"
          placeholder={placeholder}
          ref={editor}
        />
      </TokenInput>
      <div className="flex items-center justify-end px-3 pb-3">
        <Button
          aria-label={replying ? "Stop reply" : "Send message"}
          className={cn(buttonVariants({ size: "icon-sm" }))}
          disabled={disabled}
          onClick={replying ? onStop : undefined}
          type={replying ? "button" : "submit"}
        >
          {status === "submitted" ? <Spinner /> : replying ? <SquareIcon /> : <CornerDownLeftIcon />}
        </Button>
      </div>
    </form>
  );
}
