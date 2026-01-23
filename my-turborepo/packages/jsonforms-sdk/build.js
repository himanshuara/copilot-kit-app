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
  platform: "neutral", // Works for both browser and node
  target: "es2020",
  logLevel: "info",
  define: {
    "process.env.NODE_ENV": JSON.stringify(isWatch ? "development" : "production"),
  },
  // External dependencies - these should be provided by the consumer
  external: [
    "react",
    "react-dom",
    "react-native",
    "@jsonforms/core",
    "@jsonforms/react",
    "@jsonforms/material-renderers",
    "@react-native-community/datetimepicker",
  ],
};

// Build ESM module
async function buildESM(entryPoint, outfile, banner) {
  await esbuild.build({
    ...baseOptions,
    entryPoints: [entryPoint],
    outfile,
    format: "esm",
    banner: {
      js: banner || `// JSONForms SDK - ESM Module\n// Version: ${pkg.version}\n`,
    },
  });
}

// Build CJS module
async function buildCJS(entryPoint, outfile, banner) {
  await esbuild.build({
    ...baseOptions,
    entryPoints: [entryPoint],
    outfile,
    format: "cjs",
    banner: {
      js: banner || `// JSONForms SDK - CommonJS Module\n// Version: ${pkg.version}\n`,
    },
  });
}

// Build TypeScript declarations
async function buildTypes() {
  const { execSync } = await import("child_process");
  const { copyFileSync, existsSync, rmSync } = await import("fs");
  const { join } = await import("path");
  
  try {
    // Build declarations for all entry points
    execSync("tsc --project tsconfig.build.json", {
      stdio: "inherit",
      cwd: __dirname,
    });
    
    const distDir = join(__dirname, "dist");
    
    // TypeScript generates declarations matching source structure
    // We need to copy them to match our build output structure
    
    // Copy web entry declarations
    const webDeclSrc = join(distDir, "web", "index.d.ts");
    const webDeclDest = join(distDir, "web.d.ts");
    if (existsSync(webDeclSrc)) {
      copyFileSync(webDeclSrc, webDeclDest);
      // Keep the directory structure for internal types
    }
    
    // Copy react-native entry declarations
    const rnDeclSrc = join(distDir, "react-native", "index.d.ts");
    const rnDeclDest = join(distDir, "react-native.d.ts");
    if (existsSync(rnDeclSrc)) {
      copyFileSync(rnDeclSrc, rnDeclDest);
      // Keep the directory structure for internal types
    }
    
    // Main index.d.ts should already be at dist/index.d.ts
    console.log("✓ Declaration files organized");
  } catch (error) {
    console.error("TypeScript declaration build failed:", error.message);
    throw error;
  }
}

// Build all entry points
async function buildEntryPoint(name, entryPoint) {
  const basePath = `dist/${name}`;
  
  console.log(`Building ${name} (ESM)...`);
  await buildESM(
    entryPoint,
    `${basePath}.mjs`,
    `// JSONForms SDK - ${name} - ESM Module\n// Version: ${pkg.version}\n`
  );
  
  console.log(`Building ${name} (CJS)...`);
  await buildCJS(
    entryPoint,
    `${basePath}.cjs`,
    `// JSONForms SDK - ${name} - CommonJS Module\n// Version: ${pkg.version}\n`
  );
}

// Main build function
async function build() {
  console.log("Building JSONForms SDK package...\n");

  try {
    // Build main entry point
    console.log("Building main entry point...");
    await buildEntryPoint("index", "src/index.ts");
    console.log("✓ Main entry point built\n");

    // Build web entry point
    console.log("Building web entry point...");
    await buildEntryPoint("web", "src/web/index.tsx");
    console.log("✓ Web entry point built\n");

    // Build react-native entry point
    console.log("Building react-native entry point...");
    await buildEntryPoint("react-native", "src/react-native/index.tsx");
    console.log("✓ React Native entry point built\n");

    // Build TypeScript declarations
    console.log("Building TypeScript declarations...");
    await buildTypes();
    console.log("✓ Type declarations built\n");

    console.log("✅ Build completed successfully!");
    console.log("\nOutput files:");
    console.log("  - dist/index.mjs (ESM)");
    console.log("  - dist/index.cjs (CJS)");
    console.log("  - dist/web.mjs (ESM)");
    console.log("  - dist/web.cjs (CJS)");
    console.log("  - dist/react-native.mjs (ESM)");
    console.log("  - dist/react-native.cjs (CJS)");
    console.log("  - dist/**/*.d.ts (TypeScript declarations)");
  } catch (error) {
    console.error("❌ Build failed:", error);
    process.exit(1);
  }
}

// Watch mode
if (isWatch) {
  const ctx = await esbuild.context({
    ...baseOptions,
    entryPoints: [
      "src/index.ts",
      "src/web/index.tsx",
      "src/react-native/index.tsx",
    ],
    outdir: "dist",
    format: "esm",
    outExtension: { ".js": ".mjs" },
  });

  await ctx.watch();
  console.log("👀 Watching for changes...");
} else {
  build();
}
