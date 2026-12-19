// @ts-check
import eslintReact from "@eslint-react/eslint-plugin";
import eslint from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import playwright from "eslint-plugin-playwright";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "env.d.ts",
      "sanity/generated/**",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  eslint.configs.recommended,
  {
    rules: {
      curly: ["error", "all"],
      "no-console": "error",
    },
  },
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          fixStyle: "inline-type-imports",
          prefer: "type-imports",
        },
      ],
      "@typescript-eslint/require-await": "off",
    },
  },
  {
    plugins: {
      "@stylistic": stylistic,
    },
    rules: {
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: "return" }, // Before `return` statements
        { blankLine: "always", prev: "directive", next: "*" }, // After directives (like `"use client"`)
        { blankLine: "never", prev: "directive", next: "directive" }, // No blank lines between directives
        { blankLine: "always", prev: "import", next: "*" }, // After import statements
        { blankLine: "any", prev: "import", next: "import" }, // No blank lines between import statements
      ],
      "@stylistic/spaced-comment": "error",
      "@stylistic/jsx-self-closing-comp": "error",
    },
  },
  nextVitals,
  eslintReact.configs["strict-type-checked"],
  eslintReact.configs["disable-conflict-eslint-plugin-react"],
  eslintReact.configs["disable-conflict-eslint-plugin-react-hooks"],
  {
    files: ["**/*.{js,cjs,mjs}"],
    extends: [tseslint.configs.disableTypeChecked, eslintReact.configs["disable-type-checked"]],
  },
  {
    files: ["e2e/**"],
    extends: [playwright.configs["flat/recommended"]],
  },
);
