/**
 * Configuration options for Copilot Kit Chat
 */
export interface CopilotKitChatConfig {
  /**
   * Public API key for Copilot Kit
   */
  publicApiKey: string;
  
  /**
   * Optional: Custom endpoint URL
   */
  endpoint?: string;
  
  /**
   * Optional: Custom theme configuration
   */
  theme?: {
    primaryColor?: string;
    backgroundColor?: string;
    textColor?: string;
  };
  
  /**
   * Optional: Initial messages
   */
  initialMessages?: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
  
  /**
   * Optional: Show header
   */
  showHeader?: boolean;
  
  /**
   * Optional: Position of the chat widget
   */
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  
  /**
   * Optional: Custom placeholder text
   */
  placeholder?: string;
}

/**
 * Props for the CopilotKitChat component
 */
export interface CopilotKitChatProps extends CopilotKitChatConfig {
  /**
   * Optional: Container ID where the chat should be mounted
   * If not provided, chat will be rendered in place
   */
  containerId?: string;
}
