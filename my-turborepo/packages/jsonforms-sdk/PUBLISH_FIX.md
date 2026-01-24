# Fixing npm publish issues

## Issue 1: Authentication Token Expired

Your npm authentication token has expired. You need to log in again.

### Solution:

1. **Log in to npm:**
   ```bash
   npm login
   ```
   
   This will prompt you for:
   - Username
   - Password
   - Email
   - OTP (if 2FA is enabled)

2. **Verify you're logged in:**
   ```bash
   npm whoami
   ```

3. **If using 2FA, you may need to use an access token instead:**
   - Go to https://www.npmjs.com/settings/YOUR_USERNAME/tokens
   - Create a new "Automation" token
   - Use it with: `npm login --auth-type=legacy`
   - Or add to `~/.npmrc`: `//registry.npmjs.org/:_authToken=YOUR_TOKEN`

## Issue 2: Package Scope `@repo` Not Available

The package name `@repo/jsonforms-sdk` uses a scoped package. The `@repo` scope doesn't exist on npm (or you don't have access to it).

### Solution Options:

**Option A: Use your npm username as scope (Recommended)**
1. Find your npm username: `npm whoami`
2. Change package name in `package.json`:
   ```json
   {
     "name": "@YOUR_USERNAME/jsonforms-sdk"
   }
   ```

**Option B: Use unscoped package name**
1. Change package name in `package.json`:
   ```json
   {
     "name": "jsonforms-sdk"
   }
   ```
   Note: You'll need to check if this name is available on npm.

**Option C: Create/Join `@repo` organization**
1. Go to https://www.npmjs.com/org/create
2. Create an organization named `repo`
3. Then you can publish `@repo/jsonforms-sdk`

### After fixing the package name:

1. **Update all imports in your codebase** that reference `@repo/jsonforms-sdk`
2. **Rebuild the package:**
   ```bash
   npm run build
   ```
3. **Publish:**
   ```bash
   npm publish --access public
   ```

## Quick Fix Script

Run these commands:

```bash
# 1. Log in to npm
npm login

# 2. Check your username
npm whoami

# 3. Update package.json with your username (replace YOUR_USERNAME)
# Then rebuild and publish
npm run build
npm publish --access public
```
