/**
 * @see https://prettier.io/docs/en/configuration.html
 * @type {import("prettier").Config}
 */
const prettierConfig = {
  $schema: 'http://json.schemastore.org/prettierrc',
  useTabs: false,
  semi: true,
  trailingComma: 'all',
  singleQuote: true,
  tabWidth: 2,
  printWidth: 120,
  bracketSpacing: true,
  arrowParens: 'avoid',
  htmlWhitespaceSensitivity: 'css',
  insertPragma: false,
  bracketSameLine: false,
  jsxSingleQuote: false,
  endOfLine: 'lf',
  plugins: ['prettier-plugin-packagejson'],
};

module.exports = prettierConfig;
