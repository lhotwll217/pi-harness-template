import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const app = fileURLToPath(new URL("..", import.meta.url));
const components = join(app, "src", "components");
const notices = readFileSync(join(app, "THIRD_PARTY_NOTICES"), "utf8");

describe("THIRD_PARTY_NOTICES", () => {
  it("names every file derived from AI Elements, which states that it was changed (Apache-2.0 §4b), with the license text", () => {
    expect(readdirSync(join(components, "ai-elements"))).toEqual(["prompt-input.tsx"]);
    for (const file of ["message-response.tsx", "ai-elements/prompt-input.tsx"]) {
      expect(notices).toContain(`src/components/${file}`);
      expect(readFileSync(join(components, file), "utf8")).toContain(
        "Modified from Vercel AI Elements (Apache-2.0); see apps/web/THIRD_PARTY_NOTICES.",
      );
    }
    expect(notices).toContain("Copyright 2023 Vercel, Inc.");
    expect(notices).toContain("TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION");
  });

  it("carries the MIT notices for the shadcn/ui components and the Create Next App favicon", () => {
    expect(notices).toContain("src/components/ui/");
    expect(notices).toContain("Copyright (c) 2023 shadcn");
    expect(notices).toContain("src/app/favicon.ico");
    expect(notices).toContain("Copyright (c) 2025 Vercel, Inc.");
    expect(notices).toContain("The above copyright notice and this permission notice shall be included in all");
  });
});
