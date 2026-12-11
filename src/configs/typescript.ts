import type { TypedFlatConfigItem } from "#/types/type";
import { typescriptParser, typescriptPlugin } from "#/utils/extension";

export const typescript = (): TypedFlatConfigItem => {
  const recommendedRules = typescriptPlugin.configs["strict-type-checked"]?.rules ?? [];
  const stylisticRules = typescriptPlugin.configs["stylistic-type-checked"]?.rules;

  return {
    name: "bluzzi/typescript",
    plugins: {
      "@typescript-eslint": typescriptPlugin,
    },
    languageOptions: {
      parser: typescriptParser,
      parserOptions: { projectService: true },
    },
    files: ["**/*.?([cm])[jt]s?(x)"],
    rules: {
      ...recommendedRules as Record<string, string>,

      ...stylisticRules,
      "@typescript-eslint/ban-ts-comment": ["error", { "ts-expect-error": "allow-with-description" }],
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/consistent-type-imports": ["error", { disallowTypeAnnotations: false, prefer: "type-imports", fixStyle: "separate-type-imports" }],
      "@typescript-eslint/consistent-type-exports": ["error", { fixMixedExportsWithInlineTypeSpecifier: false }],
      "@typescript-eslint/no-import-type-side-effects": "error",
      "@typescript-eslint/method-signature-style": ["error", "property"],
      "@typescript-eslint/no-require-imports": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }],
      "no-use-before-define": "off",
      "@typescript-eslint/no-use-before-define": ["error", { classes: false, functions: false, variables: true }],
      "@typescript-eslint/explicit-member-accessibility": "error",
      "@typescript-eslint/prefer-enum-initializers": "error",
      "@typescript-eslint/prefer-find": "error",
      "@typescript-eslint/prefer-readonly": "error",
      "@typescript-eslint/prefer-regexp-exec": "error",
      "@typescript-eslint/promise-function-async": "error",
      "@typescript-eslint/require-array-sort-compare": "error",
      "no-return-await": "off",
      "@typescript-eslint/return-await": "error",
      // React Router `redirect()` returns a `Response` that must be thrown, it is declared in `lib.dom` or in `@types/node` / `undici-types` when the DOM lib is not enabled
      "@typescript-eslint/only-throw-error": ["error", {
        allow: [
          { from: "lib", name: "Response" },
          { from: "package", name: "Response", package: "@types/node" },
          { from: "package", name: "Response", package: "undici-types" },
        ],
      }],
      "@typescript-eslint/no-floating-promises": ["error", { checkThenables: true }], // Also check thenables that are not native promises, such as Fastify `register()`: https://github.com/fastify/fastify-rate-limit/issues/292
      "@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: { attributes: false } }], // https://github.com/orgs/react-hook-form/discussions/8622
      "@typescript-eslint/no-non-null-assertion": "off", // Not relevant: non-null assertions are often necessary with `noUncheckedIndexedAccess`, redundant ones are already caught by `no-unnecessary-type-assertion`
      "@typescript-eslint/no-confusing-void-expression": "off", // Not relevant: arrow shorthand returning `void` calls is ubiquitous in React event handlers (e.g. `onClick={() => setState(x)}`)
      "@typescript-eslint/no-inferrable-types": "off", // Not relevant: explicit type annotations on initialized declarations improve readability and guard against type drift on refactoring
      "@typescript-eslint/prefer-nullish-coalescing": ["error", { ignorePrimitives: { boolean: true, number: true, string: true } }],
      "@typescript-eslint/no-unnecessary-boolean-literal-compare": "error",

      /**
       * These rules raise the error:
       * "This value can be trivially inferred for this type parameter, so it can be omitted"
       *
       * We disable them intentionally. Explicitly providing generic types here improves
       * readability (as code documentation) and reduces the risk of subtle issues when
       * refactoring, where inferred types might change unexpectedly.
       */
      "@typescript-eslint/no-unnecessary-type-parameters": "off",
      "@typescript-eslint/no-unnecessary-type-arguments": "off",
    },
  };
};
