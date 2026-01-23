# Publishing Guide

## Building the Package

Before publishing, build the package:

```bash
npm run build
```

This will:
- Bundle all entry points (main, web, react-native) in both ESM and CJS formats
- Generate TypeScript declaration files
- Output everything to the `dist/` directory

## Build Output

After building, you'll have:

```
dist/
├── index.mjs          # Main entry (ESM)
├── index.cjs          # Main entry (CJS)
├── index.d.ts         # Main entry (TypeScript)
├── web.mjs            # Web entry (ESM)
├── web.cjs            # Web entry (CJS)
├── web.d.ts           # Web entry (TypeScript)
├── react-native.mjs   # React Native entry (ESM)
├── react-native.cjs   # React Native entry (CJS)
└── react-native.d.ts  # React Native entry (TypeScript)
```

## Publishing to npm

1. **Update version** in `package.json`:
   ```json
   {
     "version": "1.0.0"
   }
   ```

2. **Build the package**:
   ```bash
   npm run build
   ```

3. **Test the build locally** (optional):
   ```bash
   npm pack
   # This creates a .tgz file you can test
   ```

4. **Publish to npm**:
   ```bash
   npm publish --access public
   ```

   If this is a scoped package and it's your first time:
   ```bash
   npm publish --access public
   ```

## Version Management

Use semantic versioning:
- `1.0.0` - Major release (breaking changes)
- `1.1.0` - Minor release (new features, backward compatible)
- `1.1.1` - Patch release (bug fixes)

## Pre-publish Checklist

- [ ] Update version in `package.json`
- [ ] Run `npm run build` successfully
- [ ] Run `npm run lint` and fix any issues
- [ ] Run `npm run check-types` and fix any type errors
- [ ] Update `README.md` if needed
- [ ] Test the built package locally with `npm pack`
- [ ] Ensure all peer dependencies are correctly listed
- [ ] Verify `files` array in `package.json` includes only necessary files

## Post-publish

After publishing, you can verify the package:

```bash
npm view @repo/jsonforms-sdk
```

Or test installation:

```bash
npm install @repo/jsonforms-sdk@latest
```
