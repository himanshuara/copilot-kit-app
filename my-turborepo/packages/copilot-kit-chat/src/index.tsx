/**
 * Copilot Kit Chat Package
 * 
 * This package provides a chat component that can be used in React applications
 * or injected as a standalone script.
 */

export { CopilotKitChat } from "./CopilotKitChat";
export { CopilotKitChatProvider } from "./CopilotKitChatProvider";
export type { CopilotKitChatConfig, CopilotKitChatProps } from "./types.js";

// Re-export hooks from @copilotkit/react-core
export { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";

