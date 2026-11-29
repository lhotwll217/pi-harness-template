<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Components

- **UI SDK for new components.** Build a component the app lacks on a
  `@ui-sdk/react/<component>` entry, following
  `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md` (resolved from the repository
  root). Style it with Tailwind classes on the theme tokens in
  `src/app/globals.css`; the app leaves `@ui-sdk/core/web.css` unimported.
- **shadcn registry for the chat thread.** `message-scroller` and the other chat
  items come from `npx shadcn add <item>` into `src/components/ui/`.
