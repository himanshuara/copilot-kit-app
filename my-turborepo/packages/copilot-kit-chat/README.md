# @repo/copilot-kit-chat

A reusable Copilot Kit chat package that can be integrated into any app in the monorepo or used as a standalone injectable script.

## Features

- 📦 **Module Support**: Import as ESM or CommonJS module
- 🚀 **Standalone Bundle**: Inject as a script tag in any HTML page
- ⚛️ **React Integration**: Use as React components in Next.js or React apps
- 🎨 **Customizable**: Theme, position, and styling options
- 📝 **TypeScript**: Full TypeScript support with type definitions

## Installation

This package is part of the monorepo and can be installed in any app using:

```bash
pnpm add @repo/copilot-kit-chat
```

## Usage

### Option 1: React Component Integration

Use the component directly in your React/Next.js app:

```tsx
import { CopilotKitChatProvider } from "@repo/copilot-kit-chat";

export default function App() {
  return (
    <CopilotKitChatProvider publicApiKey="your-api-key">
      {/* Your app content */}
    </CopilotKitChatProvider>
  );
}
```

Or use the chat component directly:

```tsx
import { CopilotKitChat } from "@repo/copilot-kit-chat";

export default function Page() {
  return (
    <div>
      <CopilotKitChat
        publicApiKey="your-api-key"
        position="bottom-right"
        showHeader={true}
        placeholder="Ask me anything..."
      />
    </div>
  );
}
```

### Option 2: Standalone Script Injection

Build the package first:

```bash
cd packages/copilot-kit-chat
pnpm build
```

Then include the standalone bundle in your HTML:

```html
<!DOCTYPE html>
<html>
<head>
  <title>My App</title>
</head>
<body>
  <h1>My App</h1>

  <!-- Include the standalone bundle -->
  <script src="path/to/standalone.min.js"></script>
  
  <!-- Initialize the chat -->
  <script>
    CopilotKitChat.init({
      publicApiKey: 'your-api-key',
      position: 'bottom-right',
      showHeader: true,
      placeholder: 'Ask me anything...',
      theme: {
        primaryColor: '#0066cc',
        backgroundColor: '#ffffff'
      }
    });
  </script>
</body>
</html>
```

## Configuration Options

### CopilotKitChatConfig

- `publicApiKey` (required): Your Copilot Kit public API key
- `endpoint` (optional): Custom endpoint URL (default: `/api/copilotkit`)
- `position` (optional): Widget position - `"bottom-right" | "bottom-left" | "top-right" | "top-left"` (default: `"bottom-right"`)
- `showHeader` (optional): Show chat header (default: `true`)
- `placeholder` (optional): Input placeholder text
- `theme` (optional): Custom theme configuration
  - `primaryColor`: Primary accent color
  - `backgroundColor`: Background color
  - `textColor`: Text color
- `initialMessages` (optional): Array of initial messages

### Standalone API

When using the standalone bundle, the global `CopilotKitChat` object provides:

- `CopilotKitChat.init(config)`: Initialize and mount the chat widget
- `CopilotKitChat.destroy(containerId?)`: Destroy the chat widget

## Build Outputs

After building, the package generates:

- `dist/index.js` - ESM module
- `dist/index.cjs` - CommonJS module
- `dist/index.d.ts` - TypeScript declarations
- `dist/standalone.js` - Standalone IIFE bundle (development)
- `dist/standalone.min.js` - Standalone IIFE bundle (minified, production)

## Development

```bash
# Build the package
pnpm build

# Watch mode for development
pnpm dev

# Type check
pnpm check-types

# Lint
pnpm lint
```

## Integration Examples

### Next.js App Router

```tsx
// app/layout.tsx
import { CopilotKitChatProvider } from "@repo/copilot-kit-chat";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <CopilotKitChatProvider publicApiKey={process.env.COPILOT_KIT_API_KEY}>
          {children}
        </CopilotKitChatProvider>
      </body>
    </html>
  );
}
```

### Static HTML Page

```html
<!DOCTYPE html>
<html>
<head>
  <script src="./node_modules/@repo/copilot-kit-chat/dist/standalone.min.js"></script>
</head>
<body>
  <script>
    CopilotKitChat.init({
      publicApiKey: 'your-api-key',
    });
  </script>
</body>
</html>
```
