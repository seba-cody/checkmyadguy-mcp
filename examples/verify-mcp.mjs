#!/usr/bin/env node
/**
 * Zero-dependency live smoke test for the Check My Ad Guy remote MCP server.
 * Usage: node examples/verify-mcp.mjs
 */

const MCP_URL = "https://checkmyadguy.com/mcp";

async function rpc(method, params = undefined, id = 1) {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, ...(params ? { params } : {}) })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${method}`);
  return res.json();
}

const init = await rpc("initialize", {
  protocolVersion: "2025-03-26",
  capabilities: {},
  clientInfo: { name: "checkmyadguy-verify", version: "1.0.0" }
}, 1);

console.log("Server:", init.result.serverInfo.name, "v" + init.result.serverInfo.version);
console.log("Protocol:", init.result.protocolVersion);

const listed = await rpc("tools/list", undefined, 2);
const tools = listed.result.tools || [];
console.log(`Tools (${tools.length}):`);
for (const t of tools) {
  const ro = t.annotations?.readOnlyHint === true ? "read-only" : "mutable";
  console.log(`  - ${t.name} [${ro}]`);
}

const flags = await rpc("tools/call", {
  name: "get_contractor_red_flags",
  arguments: {}
}, 3);
const data = flags.result.structuredContent;
console.log(`Red flags verified: ${data.redFlags.length} checks · source: ${data.source}`);
