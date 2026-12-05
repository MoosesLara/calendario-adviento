import { readdirSync } from "node:fs";

import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

const featuresDir = new URL("./src/features/", import.meta.url);
const features = readdirSync(featuresDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const shared = ["components", "config", "hooks", "lib", "styles", "testing", "types"];

// Dependencias en una sola dirección: compartido -> features -> app.
const zones = [
  // Una feature no importa de otra.
  ...features.map((feature) => ({
    target: `./src/features/${feature}`,
    from: "./src/features",
    except: [`./${feature}`],
    message: "Una feature no puede importar de otra; combínalas en src/app.",
  })),
  {
    target: "./src/features",
    from: "./src/app",
    message: "Una feature no puede importar de app.",
  },
  ...shared.map((dir) => ({
    target: `./src/${dir}`,
    from: ["./src/features", "./src/app"],
    message: "El código compartido no puede importar de features ni de app.",
  })),
];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    settings: { "import/resolver": { typescript: true } },
    rules: {
      "import/no-restricted-paths": ["error", { zones }],
      "no-restricted-syntax": [
        "error",
        {
          selector: "ExportAllDeclaration",
          message: "No uses archivos que reexporten todo; importa directo con @/.",
        },
      ],
    },
  },
  prettier,
  globalIgnores([
    ".next/**",
    "out/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
  ]),
]);
