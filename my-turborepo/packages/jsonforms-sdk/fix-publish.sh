#!/bin/bash

# Script to fix npm publish issues

echo "🔧 Fixing npm publish issues..."
echo ""

# Step 1: Check npm login status
echo "Step 1: Checking npm authentication..."
if npm whoami > /dev/null 2>&1; then
    USERNAME=$(npm whoami)
    echo "✅ Logged in as: $USERNAME"
else
    echo "❌ Not logged in to npm"
    echo ""
    echo "Please run: npm login"
    echo "Then run this script again."
    exit 1
fi

# Step 2: Get username and suggest package name
echo ""
echo "Step 2: Package name suggestion"
echo "Current package name: @repo/jsonforms-sdk"
echo ""
echo "Options:"
echo "  A) Use your username: @$USERNAME/jsonforms-sdk"
echo "  B) Use unscoped name: jsonforms-sdk"
echo "  C) Keep @repo (requires creating npm org)"
echo ""
read -p "Choose option (A/B/C): " choice

case $choice in
    A|a)
        NEW_NAME="@$USERNAME/jsonforms-sdk"
        echo "✅ Will use: $NEW_NAME"
        ;;
    B|b)
        NEW_NAME="jsonforms-sdk"
        echo "✅ Will use: $NEW_NAME"
        echo "⚠️  Note: Check if this name is available on npm"
        ;;
    C|c)
        NEW_NAME="@repo/jsonforms-sdk"
        echo "⚠️  You'll need to create the @repo organization on npm"
        echo "   Visit: https://www.npmjs.com/org/create"
        ;;
    *)
        echo "Invalid choice. Exiting."
        exit 1
        ;;
esac

# Step 3: Update package.json
if [ "$NEW_NAME" != "@repo/jsonforms-sdk" ]; then
    echo ""
    echo "Step 3: Updating package.json..."
    # Use sed to update the package name (works on macOS)
    sed -i '' "s/\"name\": \"@repo\/jsonforms-sdk\"/\"name\": \"$NEW_NAME\"/" package.json
    echo "✅ Updated package.json"
fi

# Step 4: Rebuild
echo ""
echo "Step 4: Rebuilding package..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "Step 5: Ready to publish!"
    echo "Run: npm publish --access public"
else
    echo "❌ Build failed. Please fix errors before publishing."
    exit 1
fi
