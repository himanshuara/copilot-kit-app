/**
 * Standalone entry point for script injection
 * This file is bundled separately as a standalone IIFE bundle
 */

import * as React from "react";
import { createRoot } from "react-dom/client";
import { CopilotKit } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import type { CopilotKitChatConfig } from "./types.js";

interface GlobalConfig extends CopilotKitChatConfig {
  containerId?: string;
  mountPoint?: string;
  position?: CopilotKitChatConfig["position"];
  theme?: CopilotKitChatConfig["theme"];
  showHeader?: CopilotKitChatConfig["showHeader"];
  placeholder?: CopilotKitChatConfig["placeholder"];
}

/**
 * Global API for standalone script injection
 */
const CopilotKitChatStandalone = {
  /**
   * Initialize and mount the chat widget
   */
  init(config: GlobalConfig) {
    const {
      publicApiKey,
      endpoint,
      containerId = "copilotkit-chat-container",
      mountPoint,
      showHeader = true,
      placeholder,
      position = "bottom-right",
      theme,
    } = config;

    // Create container if it doesn't exist
    let container = document.getElementById(containerId);

    if (!container) {
      container = document.createElement("div");
      container.id = containerId;
      
      if (mountPoint) {
        const mountElement = document.querySelector(mountPoint);
        if (mountElement) {
          mountElement.appendChild(container);
        } else {
          // Fallback to body with fixed positioning
          container.style.position = "fixed";
          container.style[position.includes("right") ? "right" : "left"] = "20px";
          container.style[position.includes("bottom") ? "bottom" : "top"] = "20px";
          container.style.zIndex = "9999";
          document.body.appendChild(container);
        }
      } else {
        // Default: fixed position on body
        container.style.position = "fixed";
        container.style[position.includes("right") ? "right" : "left"] = "20px";
        container.style[position.includes("bottom") ? "bottom" : "top"] = "20px";
        container.style.zIndex = "9999";
        document.body.appendChild(container);
      }

      // Apply theme if provided
      if (theme) {
        if (theme.backgroundColor) {
          container.style.backgroundColor = theme.backgroundColor;
        }
        if (theme.textColor) {
          container.style.color = theme.textColor;
        }
      }
    }

    // Render the chat component
    const root = createRoot(container);
    root.render(
      React.createElement(
        CopilotKit,
        {
          runtimeUrl: endpoint || "/api/copilotkit",
          publicApiKey,
          children: React.createElement(
            CopilotSidebar,
            {
              instructions: "You are a helpful assistant. Be concise and friendly.",
              labels: {
                title: showHeader ? "AI Assistant" : undefined,
                initial: placeholder || "Hi! How can I help you today?",
              },
            },
            React.createElement("div", null)
          ),
        }
      )
    );

    return {
      destroy: () => {
        root.unmount();
        if (container && container.parentNode) {
          container.parentNode.removeChild(container);
        }
      },
    };
  },

  /**
   * Destroy the chat widget
   */
  destroy(containerId: string = "copilotkit-chat-container") {
    const container = document.getElementById(containerId);
    if (container) {
      container.remove();
    }
  },
};

// Export to global scope for IIFE bundle
if (typeof window !== "undefined") {
  (window as any).CopilotKitChat = CopilotKitChatStandalone;
}

// Also export as module for compatibility
export default CopilotKitChatStandalone;
