/**
 * @typedef {import("@ianvs/prettier-plugin-sort-imports").PluginConfig} SortImportsConfig
 * @typedef {import("prettier").Config} PrettierConfig
 */

/**
 * @type {PrettierConfig & SortImportsConfig & SvelteConfig}
 */
const config = {
  plugins: ["@ianvs/prettier-plugin-sort-imports"],
  importOrder: [
    "<TYPES>",
    "^node:(.*)$",
    "<THIRD_PARTY_MODULES>",
    "",
    "<TYPES>^@repo",
    "^@repo/(.*)$",
    "",
    "<TYPES>^[.|..|~]",
    "^~/",
    "^[../]",
    "^[./]",
  ],
  importOrderParserPlugins: ["typescript", "jsx"],
  importOrderTypeScriptVersion: "5.9.2",
  semi: true,
  useTabs: false,
  tabWidth: 2,
  trailingComma: "all",
};

export default config;
