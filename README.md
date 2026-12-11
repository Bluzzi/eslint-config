# @bluzzi/eslint-config
A ready-to-use ESLint config preset that's highly opinionated and strict on best practices, allowing you to both lint and [format](https://eslint.style/guide/why) your JavaScript and TypeScript files.

- 📖 formatting (Prettier alternative) with only basic configurations (semi, quotes, indent)
- ⚒️ very strict rules for JS and TS, which encourages best practices
- 🌏 designed to work with TS, JSX and React
- ✅ automatically enables specific rules based on your dependencies
- 🧲 uses the recommended shared configs (ESLint, TSLint, Stylistic...)

If you're looking for a less opinionated configuration with more customization possibilities, I recommend you the [Antfu preset](https://github.com/antfu/eslint-config).

## Installation
Installing the config preset in your project.

### Packages
```
npm install -D eslint @bluzzi/eslint-config
```
```
yarn add --dev eslint @bluzzi/eslint-config
```
```
pnpm install -D eslint @bluzzi/eslint-config
```

### Configuration file
Create the `eslint.config.mjs` file at the root of the project and add the minimum configuration:
```js
import { eslintConfig } from "@bluzzi/eslint-config";

export default eslintConfig();
```

### Scripts
In your package.json file, you can optionally add the following scripts to easily run ESLint in your project:
```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix"
  }
}
```

## VS Code support
Installation and configuration of the VS Code plugin to take advantage of an automatic correction when saving a file, as well as a display of problems.

Install [VS Code ESLint extension](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) and add the following settings to your `.vscode/settings.json`:
```jsonc
{
  // Disable the default formatter, use eslint instead:
  "prettier.enable": false,
  "editor.formatOnSave": false,

  // Auto fix:
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "never"
  },

  // Silent the stylistic rules in you IDE, but still auto fix them:
  "eslint.rules.customizations": [
    { "rule": "style/*", "severity": "off", "fixable": true },
    { "rule": "format/*", "severity": "off", "fixable": true },
    { "rule": "*-indent", "severity": "off", "fixable": true },
    { "rule": "*-spacing", "severity": "off", "fixable": true },
    { "rule": "*-spaces", "severity": "off", "fixable": true },
    { "rule": "*-order", "severity": "off", "fixable": true },
    { "rule": "*-dangle", "severity": "off", "fixable": true },
    { "rule": "*-newline", "severity": "off", "fixable": true },
    { "rule": "*quotes", "severity": "off", "fixable": true },
    { "rule": "*semi", "severity": "off", "fixable": true }
  ],

  // Enable eslint for all supported languages:
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ]
}
```

## Customization
You can adjust some formatting options for your code, but we recommend sticking to [Stylistic](https://eslint.style/guide/config-presets)'s default rules for consistency within the JS community:
```js
export default eslintConfig({
  stylistic: {
    indent: 2,
    quotes: "single",
    semi: false,
  },
});
```

Files listed in your project's `.gitignore` are ignored automatically (via [eslint-config-flat-gitignore](https://github.com/antfu/eslint-config-flat-gitignore)), and no error is thrown if there is no `.gitignore`. You can disable it, or pass [options](https://github.com/antfu/eslint-config-flat-gitignore#options) to customize it:
```js
export default eslintConfig({
  gitignore: false,
  // or:
  gitignore: {
    root: true, // don't search for `.gitignore` in parent directories
    files: [".gitignore", ".eslintignore"],
  },
});
```

You can make full use of the power of [ESLint's flat configs](https://eslint.org/docs/latest/use/configure/configuration-files) to extend the configuration as much as you like:
```js
export default eslintConfig(
  {
    // The configuration options offered by our package
  },

  // From the second arguments they are ESLint Flat Configs
  // you can have multiple configs:
  {
    files: ["**/*.ts"],
    rules: {},
  },
  {
    rules: {},
  },
);
```

## Thanks
- [Anthony Fu](https://github.com/antfu), for his [config preset](https://github.com/antfu/eslint-config) and its work on [Stylistic](https://eslint.style/)
- [ESLint team](https://eslint.org/team/), for this [amazing project](https://eslint.org/) that pushes the whole JS ecosystem forward

## License
This package is MIT licensed.