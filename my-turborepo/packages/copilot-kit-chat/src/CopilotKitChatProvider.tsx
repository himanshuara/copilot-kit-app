"use client";

import { CopilotKit } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import type { ReactNode } from "react";

export interface CopilotKitChatProviderProps {
  children: ReactNode;
  publicApiKey: string;
  endpoint?: string;
}

/**
 * Provider component that wraps your app with Copilot Kit context
 * Use this when integrating the package as a React component
 */
export function CopilotKitChatProvider({
  children,
  publicApiKey,
  endpoint="https://api.copilotkit.ai/v1/test-copilot",
}: CopilotKitChatProviderProps) {
  //runtimeUrl="/api/copilotkit"
  return (
    <CopilotKit  runtimeUrl="/api/copilotkit" publicLicenseKey={publicApiKey} agent="default">
      {children}
      <CopilotSidebar
        instructions="You are a helpful assistant. Be concise and friendly."
        labels={{
          title: "AI Assistant",
          initial: "Hi! How can I help you today?",
        }}
      >
        <div />
      </CopilotSidebar>
    </CopilotKit>
  );
}
