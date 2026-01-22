# @repo/jsonforms-sdk

A cross-platform JSONForms SDK that supports both web and React Native applications.

## Features

- ✅ Web support using Material UI renderers
- ✅ React Native support with custom renderers
- ✅ TypeScript support
- ✅ Unified API for both platforms

## Installation

```bash
pnpm add @repo/jsonforms-sdk
```

For React Native apps, you'll also need:

```bash
pnpm add @react-native-community/datetimepicker react-native
```

## Usage

### Web

```tsx
import { JsonFormsWeb } from '@repo/jsonforms-sdk/web';
// or
import { JsonForms } from '@repo/jsonforms-sdk';

const schema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    age: { type: 'number' },
  },
};

function MyForm() {
  const [data, setData] = useState({});

  return (
    <JsonFormsWeb
      schema={schema}
      data={data}
      onChange={(newData) => setData(newData)}
    />
  );
}
```

### React Native

```tsx
import { JsonFormsReactNative } from '@repo/jsonforms-sdk/react-native';

const schema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    age: { type: 'number' },
  },
};

function MyForm() {
  const [data, setData] = useState({});

  return (
    <JsonFormsReactNative
      schema={schema}
      data={data}
      onChange={(newData) => setData(newData)}
    />
  );
}
```

## Supported Renderers

### Web
- All Material UI renderers from `@jsonforms/material-renderers`

### React Native
- Text Input
- Number Input
- Radio Group
- Checkbox
- Select (Dropdown)
- Date Picker
- Label
- Group
- Categorization (Tabs)

## Custom Renderers

You can extend the SDK with custom renderers. See the renderer implementations in `src/react-native/renderers/` for examples.
