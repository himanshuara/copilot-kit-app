"use client";

import { CopilotKit } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";
import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import type { CopilotKitChatProps } from "./types.js";

/**
 * CopilotKitChat Component
 *
 * A chat component that can be used directly in React applications
 */
export function CopilotKitChat({
  publicApiKey,
  endpoint,
  theme,
  position = "bottom-right",
  showHeader = true,
  placeholder,
  containerId,
}: CopilotKitChatProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerId && typeof document !== "undefined") {
      const existingContainer = document.getElementById(containerId);
      if (existingContainer) {
        const root = createRoot(existingContainer);
        root.render(
          <CopilotKit
            runtimeUrl={endpoint || "/api/copilotkit"}
            publicApiKey={publicApiKey}
          >
            <CopilotSidebar
              instructions="You are a helpful assistant. Be concise and friendly."
              labels={{
                title: showHeader ? "AI Assistant" : undefined,
                initial: placeholder || "Hi! How can I help you today?",
              }}
            >
              <div />
            </CopilotSidebar>
          </CopilotKit>
        );
        return () => {
          root.unmount();
        };
      }
    }
  }, [containerId, publicApiKey, endpoint, showHeader, placeholder]);

  if (containerId) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        [position.includes("right") ? "right" : "left"]: "20px",
        [position.includes("bottom") ? "bottom" : "top"]: "20px",
        zIndex: 9999,
        ...(theme?.backgroundColor && {
          backgroundColor: theme.backgroundColor,
        }),
      }}
    >
      <CopilotKit
        runtimeUrl={"/api/copilotkit"}
        publicLicenseKey={process.env.COPILOT_PUBLIC_API_KEY}
      >
        <CopilotSidebar
          instructions="You are a helpful assistant. Be concise and friendly."
          labels={{
            title: showHeader ? "AI Assistant" : undefined,
            initial: placeholder || "Hi! How can I help you today?",
          }}
        >
          <div />
        </CopilotSidebar>
      </CopilotKit>
    </div>
  );
}
