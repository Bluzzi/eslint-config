import type { TypedFlatConfigItem } from "#/types/type";

export const ignore = (): TypedFlatConfigItem => {
  return {
    name: "bluzzi/ignore",
    ignores: [
      "**/node_modules",
      "**/dist",
      "**/build",
      "**/package-lock.json",
      "**/yarn.lock",
      "**/pnpm-lock.yaml",
      "**/bun.lockb",

      "**/output",
      "**/coverage",
      "**/playwright-report",
      "**/test-results",
      "**/blob-report",
      "**/temp",
      "**/.temp",
      "**/tmp",
      "**/.tmp",
      "**/.history",
      "**/.vitepress/cache",
      "**/.nuxt",
      "**/.next",
      "**/.expo",
      "**/.react-router",
      "**/.vercel",
      "**/.changeset",
      "**/.idea",
      "**/.cache",
      "**/.output",
      "**/.vite-inspect",
      "**/.yarn",
      "**/.eslint-config-inspector",

      "**/CHANGELOG*.md",
      "**/*.min.*",
      "**/LICENSE*",
      "**/__snapshots__",
      "**/auto-import?(s).d.ts",
      "**/components.d.ts",
      "**/expo-env.d.ts",
    ],
  };
};
