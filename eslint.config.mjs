import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // workspace local do processo de execução (não versionado)
    ".superpowers/**",
    "test-results/**",
    // build pronto do escritório 3D
    "public/escritorio/**",
  ]),
]);

export default eslintConfig;
