import { guide } from "../lib/agency.js";

const visitorTool = {
  name: "get_kaizen_labs_info",
  description: "Get KAIZEN Labs services, selected work, pricing process and contact links.",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  annotations: { readOnlyHint: true },
  async execute() {
    return { content: [{ type: "text", text: guide }] };
  },
};

type WebMCPHost = {
  modelContext?: {
    registerTool(tool: typeof visitorTool): void | Promise<void>;
  };
};

export async function registerGuide() {
  const context = (document as WebMCPHost).modelContext ?? (navigator as WebMCPHost).modelContext;
  if (typeof context?.registerTool !== "function") return;
  try {
    await context.registerTool(visitorTool);
  } catch (error) {
    console.warn("WebMCP registration failed", error);
  }
}
