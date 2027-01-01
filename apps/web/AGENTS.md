<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Components

**UI SDK first.** Before adding or changing an interactive control, read the
[UI SDK skill](../../node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md). Use the
matching `@ui-sdk/react/<component>` entry. When no entry fits, compose the
control from `@ui-sdk/core` behaviors. Style with the app's Tailwind theme,
following [ChatComposer](src/components/chat-composer.tsx).

**Native semantics.** Use HTML and ARIA for structure and announcements, such
as `role="status"` for progress updates and `role="alert"` for errors.

**Chat thread.** Use the shadcn registry for thread primitives such as
`message` and `bubble`. Install them with `npx shadcn add <item>` into
`src/components/ui/`. Migrate existing Radix controls outside the thread to
UI SDK when changing their interaction behavior.
