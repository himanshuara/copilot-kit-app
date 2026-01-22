import { config } from "@repo/eslint-config/react-internal";
import { fileURLToPath } from "url";
import { join } from "path";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        project: [join(__dirname, "tsconfig.json")],
        tsconfigRootDir: __dirname,
      },
    },
  },
];
