import type { TypedFlatConfigItem } from "#/types/type";
import type { FlatGitignoreOptions } from "eslint-config-flat-gitignore";
import { flatGitignore } from "#/utils/extension";

export type ParamsGitignore = Omit<FlatGitignoreOptions, "name">;

/**
 * Ignore the files listed in the project's `.gitignore` (and `.gitmodules`).
 * `strict: false` by default: no error is thrown when no `.gitignore` is found.
 */
export const gitignore = (options: ParamsGitignore = {}): TypedFlatConfigItem => {
  return {
    ...flatGitignore({ strict: false, ...options }),
    name: "bluzzi/gitignore",
  };
};
