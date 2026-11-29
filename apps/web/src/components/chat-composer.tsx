"use client";

import { Button } from "@ui-sdk/react/button";
import {
  createTokenInputController,
  TokenInput,
  TokenInputEditor,
  toText,
  type TokenInputValue,
} from "@ui-sdk/react/token-input";
import type { ChatStatus } from "ai";
import { CornerDownLeftIcon, SquareIcon } from "lucide-react";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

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
  const [draft] = useState(createTokenInputController);
  const replying = status === "submitted" || status === "streaming";

  const send = (value: TokenInputValue) => {
    if (onSend(toText(value))) draft.clear();
  };

  return (
    <TokenInput controller={draft} disabled={disabled || locked} onSubmit={send}>
      <div
        className="flex flex-col rounded-3xl border border-input bg-card shadow-lg shadow-black/5 transition-colors has-[[data-slot=token-input-editor]:focus-visible]:border-ring has-[[data-slot=token-input-editor]:focus-visible]:ring-3 has-[[data-slot=token-input-editor]:focus-visible]:ring-ring/50"
        data-slot="chat-composer"
      >
        <TokenInputEditor
          aria-label="Message the agent"
          className="max-h-48 min-h-16 w-full overflow-y-auto px-4 pt-3 pb-1 text-sm leading-6 wrap-break-word outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-empty:before:pointer-events-none data-empty:before:text-muted-foreground data-empty:before:content-[attr(aria-placeholder)]"
          placeholder={placeholder}
        />
        <div className="flex items-center justify-end px-3 pb-3">
          <Button
            aria-label={replying ? "Stop reply" : "Send message"}
            className={cn(buttonVariants({ size: "icon-sm" }))}
            disabled={disabled}
            onClick={() => (replying ? onStop() : send(draft.getValue()))}
          >
            {status === "submitted" ? <Spinner /> : replying ? <SquareIcon /> : <CornerDownLeftIcon />}
          </Button>
        </div>
      </div>
    </TokenInput>
  );
}
