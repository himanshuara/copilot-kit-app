import * as esbuild from "esbuild";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pkg = JSON.parse(readFileSync(join(__dirname, "package.json"), "utf8"));

const isWatch = process.argv.includes("--watch");

// Common esbuild options
const baseOptions = {
  bundle: true,
  platform: "browser",
  target: "es2020",
  logLevel: "info",
  define: {
    "process.env.NODE_ENV": JSON.stringify(isWatch ? "development" : "production"),
  },
  external: ["react", "react-dom"], // Keep React as external for peer deps
};

// Build ESM module
async function buildESM() {
  await esbuild.build({
    ...baseOptions,
    entryPoints: ["src/index.tsx"],
    outfile: "dist/index.js",
    format: "esm",
    banner: {
      js: `// Copilot Kit Chat - ESM Module\n// Version: ${pkg.version}\n`,
    },
  });
}

// Build CJS module
async function buildCJS() {
  await esbuild.build({
    ...baseOptions,
    entryPoints: ["src/index.tsx"],
    outfile: "dist/index.cjs",
    format: "cjs",
    banner: {
      js: `// Copilot Kit Chat - CommonJS Module\n// Version: ${pkg.version}\n`,
    },
  });
}

// Build TypeScript declarations
async function buildTypes() {
  const { execSync } = await import("child_process");
  try {
    execSync("tsc --emitDeclarationOnly --declaration --outDir dist", { 
      stdio: "inherit",
      cwd: __dirname,
    });
  } catch (error) {
    console.error("TypeScript declaration build failed:", error.message);
    throw error;
  }
}

// Build standalone IIFE bundle for script injection
async function buildStandalone() {
  await esbuild.build({
    ...baseOptions,
    entryPoints: ["src/standalone.tsx"],
    outfile: "dist/standalone.js",
    format: "iife",
    globalName: "CopilotKitChat",
    bundle: true,
    // Bundle React and ReactDOM for standalone version
    external: [],
    define: {
      ...baseOptions.define,
      "global": "window",
    },
    banner: {
      js: `/*!
 * Copilot Kit Chat - Standalone Bundle
 * Version: ${pkg.version}
 * 
 * Usage:
 * <script src="path/to/standalone.js"></script>
 * <script>
 *   CopilotKitChat.init({
 *     publicApiKey: 'your-api-key',
 *     // ... other options
 *   });
 * </script>
 */`,
    },
  });

  // Build minified version
  await esbuild.build({
    ...baseOptions,
    entryPoints: ["src/standalone.tsx"],
    outfile: "dist/standalone.min.js",
    format: "iife",
    globalName: "CopilotKitChat",
    bundle: true,
    external: [],
    define: {
      ...baseOptions.define,
      "global": "window",
    },
    minify: true,
    banner: {
      js: `/*! Copilot Kit Chat v${pkg.version} */`,
    },
  });
}

// Main build function
async function build() {
  console.log("Building Copilot Kit Chat package...\n");

  try {
    // Build module formats
    console.log("Building ESM module...");
    await buildESM();
    console.log("✓ ESM module built\n");

    console.log("Building CJS module...");
    await buildCJS();
    console.log("✓ CJS module built\n");

    console.log("Building TypeScript declarations...");
    await buildTypes();
    console.log("✓ Type declarations built\n");

    console.log("Building standalone bundle...");
    await buildStandalone();
    console.log("✓ Standalone bundle built\n");

    console.log("✅ Build completed successfully!");
  } catch (error) {
    console.error("❌ Build failed:", error);
    process.exit(1);
  }
}

// Watch mode
if (isWatch) {
  const ctx = await esbuild.context({
    ...baseOptions,
    entryPoints: ["src/index.tsx", "src/standalone.tsx"],
    outdir: "dist",
    format: "esm",
  });

  await ctx.watch();
  console.log("👀 Watching for changes...");
} else {
  build();
}
