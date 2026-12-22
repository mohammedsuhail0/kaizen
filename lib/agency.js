import { studies, offerings } from "./work.js";

export const origin = "https://kaizen-agency.vercel.app";
export const whatsapp = "https://wa.me/916301633463";
export const clutch = "https://clutch.co/profile/kaizen-labs";
export const instagram = "https://www.instagram.com/kaizen__labs/";


export const guide = `# KAIZEN Labs

> KAIZEN Labs designs and builds websites, online stores and custom software in Hyderabad, India.

## Services and work
- [Services](${origin}/#services): Websites, management systems, customer portals and AI workflows.
${[...studies, ...offerings].map(item => "- [" + item.title + "](" + origin + item.path + "): " + item.description).join("\n")}
- [Selected work](${origin}/#work): Projects including RAWR Gym, with membership, attendance and payment tracking.
- [Plans and pricing](${origin}/pricing): Send a brief for a free preview. KAIZEN agrees on the scope and provides a fixed quote before payment.
- [Frequently asked questions](${origin}/#faq): Timelines, previews and ownership.

## Studio
- [About KAIZEN Labs](${origin}/about)
- [KAIZEN Labs on Clutch](${clutch})
- [Instagram](${instagram})
- [Contact](${origin}/contact): [WhatsApp +91 63016 33463](${whatsapp})
- [Project terms](${origin}/terms)
- [Homepage](${origin}/)

## Agent access
- [MCP server card](${origin}/.well-known/mcp/server-card.json): Read the public studio guide. No project submissions.
`;

export const serverInfo = { name: "kaizen-labs", title: "KAIZEN Labs", version: "1.0.0" };
export const capabilities = { resources: { subscribe: false, listChanged: false } };
export const resource = { uri: origin + "/llms.txt", name: "KAIZEN Labs studio guide", mimeType: "text/plain" };
export const protocolVersion = "2025-11-25";
