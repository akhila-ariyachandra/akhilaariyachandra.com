import { defineConfig } from "oxfmt";

export default defineConfig({
  sortImports: true,
  sortTailwindcss: {
    stylesheet: "./app/(site)/globals.css",
    functions: ["cn", "cva"],
    attributes: ["tw"],
  },
  ignorePatterns: [
    "next-env.d.ts",
    ".next",
    ".vercel",
    ".eslint.json",
    ".vscode",
    "pnpm-lock.yaml",
    "env.d.ts",
    "sanity/generated/schema.json",
    "public",
    ".agents/skills",
    ".claude/skills",
  ],
});
