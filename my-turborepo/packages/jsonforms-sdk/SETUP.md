# JSONForms SDK Setup Guide

## Module Resolution Fix

The package is configured to work with Next.js in the Turborepo monorepo. Here's what's been set up:

### 1. Package Configuration (`package.json`)

The exports are configured as:
```json
{
  "exports": {
    ".": "./src/index.ts",
    "./web": "./src/web/index.tsx",
    "./react-native": "./src/react-native/index.tsx"
  }
}
```

### 2. Next.js Configuration

The `apps/web/next.config.js` includes:
- `transpilePackages: ['@repo/jsonforms-sdk']` - This tells Next.js to transpile the package
- Webpack configuration for TypeScript file resolution

### 3. Import Options

You can import in two ways:

**Option 1: Main export (Recommended)**
```tsx
import { JsonFormsWeb } from '@repo/jsonforms-sdk';
```

**Option 2: Subpath export**
```tsx
import { JsonFormsWeb } from '@repo/jsonforms-sdk/web';
```

Both should work, but if you encounter issues, try Option 1 first.

### 4. Troubleshooting

If you still get module resolution errors:

1. **Restart the dev server:**
   ```bash
   # Stop the current server (Ctrl+C)
   # Then restart
   pnpm dev
   ```

2. **Clear Next.js cache:**
   ```bash
   rm -rf apps/web/.next
   pnpm dev
   ```

3. **Reinstall dependencies:**
   ```bash
   pnpm install
   ```

4. **Verify the package is linked:**
   ```bash
   # Check if the package is in node_modules
   ls node_modules/@repo/jsonforms-sdk
   ```

### 5. File Structure

The package structure is:
```
packages/jsonforms-sdk/
├── src/
│   ├── index.ts              # Main export (exports JsonFormsWeb)
│   ├── web/
│   │   └── index.tsx         # Web implementation
│   ├── react-native/
│   │   └── index.tsx         # React Native implementation
│   └── types.ts              # Shared types
└── package.json
```

The main `index.ts` re-exports from `./web`, so importing from the main package should work.
