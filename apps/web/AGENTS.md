<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Components

**UI SDK first.** An interactive control, or anything you would give a `role=`,
is a `@ui-sdk/react/<component>` entry. Read
`node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md` (from the repository root)
before writing one, and copy the shape of `src/components/chat-composer.tsx`.
The app styles with its own theme tokens and leaves `@ui-sdk/core/web.css`
unimported.

**shadcn registry for the chat thread only.** Chat-thread items such as
`message` and `bubble` come from `npx shadcn add <item>` into
`src/components/ui/`. The Radix-based files already there stay until their
behavior changes, which moves them to UI SDK.
