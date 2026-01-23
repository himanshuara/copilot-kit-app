// Main entry point - exports types and platform-specific components
export * from './types';

// Platform detection and conditional exports
// Web exports (default for main export)
export { JsonFormsWeb as JsonForms } from './web';
export { default as JsonFormsWeb } from './web';

// React Native exports (only available when importing from /react-native)
// These are not exported from main to avoid webpack resolution issues in web builds
