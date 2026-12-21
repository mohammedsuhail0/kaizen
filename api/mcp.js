import { origin, guide, resource, capabilities, serverInfo, protocolVersion } from "../lib/agency.js";

const versions = [protocolVersion, "2025-06-18", "2025-03-26"];

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (req.headers.origin && req.headers.origin !== origin) return res.status(403).end();
  const version = req.headers["mcp-protocol-version"];
  if (version && !versions.includes(version)) return res.status(400).end();
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "")) return res.status(415).end();
  const body = req.body;
  const { id, method, params } = body ?? {};
  const error = (code, message, status = 200) =>
    res.status(status).json({ jsonrpc: "2.0", id: status === 400 ? null : id, error: { code, message } });
  const reply = result => res.json({ jsonrpc: "2.0", id, result });
  if (body?.jsonrpc !== "2.0" || typeof method !== "string") return error(-32600, "Invalid request", 400);
  if (id === undefined) return res.status(202).end();
  if (typeof id !== "string" && !Number.isSafeInteger(id)) return error(-32600, "Invalid request", 400);
  switch (method) {
    case "initialize":
      if (typeof params?.protocolVersion !== "string") return error(-32602, "Missing protocol version");
      return reply({ protocolVersion: versions.includes(params.protocolVersion) ? params.protocolVersion : protocolVersion, capabilities, serverInfo });
    case "ping": return reply({});
    case "resources/list": return reply({ resources: [resource] });
    case "resources/templates/list": return reply({ resourceTemplates: [] });
    case "resources/read":
      if (params?.uri !== resource.uri) return error(-32002, "Resource not found");
      return reply({ contents: [{ uri: resource.uri, mimeType: resource.mimeType, text: guide }] });
    default: return error(-32601, "Method not found");
  }
}
