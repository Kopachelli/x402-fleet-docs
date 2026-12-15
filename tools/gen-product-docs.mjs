#!/usr/bin/env node
// Generate docs/products/<name>.md for every fleet product from the live catalog.
// This public repository contains only documentation; operational fleet tooling stays private.
// Files carry YAML frontmatter so the future Draupner Forge website can consume
// the same markdown as its content source (repo = authority, website = renderer).
import { writeFileSync, mkdirSync } from "fs";

const CATALOG = process.env.X402_CATALOG_URL ?? "https://x402-catalog.kopachelli.workers.dev/v1/catalog";
const out = new URL("../docs/products/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
mkdirSync(out, { recursive: true });

const cat = await (await fetch(CATALOG)).json();
const products = cat.products ?? [];
const byCat = {};

for (const p of products) {
  const eps = p.endpoints ?? [];
  const fm = [
    "---",
    `name: ${p.name}`,
    `category: ${p.category ?? "general"}`,
    `price_usdc: "${p.price_usdc}"`,
    `url: ${p.url}`,
    `endpoints: ${eps.length}`,
    `networks: "${p.network ?? ""}"`,
    "---",
    "",
  ].join("\n");
  const lines = [
    `# ${p.name} — x402 paid API`,
    "",
    p.description ?? "",
    "",
    `- **Base URL:** \`${p.url}\``,
    `- **Price:** ${p.price_usdc} USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)`,
    `- **Endpoints:** ${eps.length}`,
    `- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.`,
    "",
    "## Endpoints",
    "",
  ];
  for (const e of eps) {
    lines.push(`### \`${e.method ?? "GET"} ${e.path}\``);
    if (e.price_usdc) lines.push("", `- **Price:** ${e.price_usdc} USDC`, "");
    if (e.desc) lines.push("", e.desc, "");
    const params = Object.entries(e.params ?? {});
    if (params.length) {
      lines.push("| param | type | required | description |", "|---|---|---|---|");
      for (const [k, v] of params) lines.push(`| \`${k}\` | ${v.type ?? "string"} | ${v.required ? "yes" : "no"} | ${(v.description ?? "").replace(/\|/g, "\\|")} |`);
      lines.push("");
    }
    if (e.example) {
      const [examplePath, exampleBody] = e.example.split(" — body: ");
      lines.push("Example:", "", `\`${e.method ?? "GET"} ${p.url}${examplePath}\``, "");
      if (exampleBody) lines.push("```json", exampleBody, "```", "");
    }
  }
  lines.push("## Usage (agents)", "",
    "1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.",
    "2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.",
    "3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.", "",
    "Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.", "",
    `Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — ${products.length} pay-per-call API products for AI agents.`);
  writeFileSync(out + p.name + ".md", fm + lines.join("\n") + "\n");
  (byCat[p.category ?? "general"] ??= []).push(p.name);
}

let idx = `# x402 fleet — product index

${products.length} pay-per-call API products for AI agents, USDC-settled via x402. Each page: endpoints, params, examples.

Use the free job-based endpoint search first: \`https://x402-catalog.kopachelli.workers.dev/v1/search?q=<job>\`. The full machine catalog is at \`/v1/catalog\`.

`;
for (const c of Object.keys(byCat).sort()) {
  idx += `\n## ${c} (${byCat[c].length})\n\n`;
  for (const n of byCat[c].sort()) idx += `- [${n}](products/${n}.md)\n`;
}
writeFileSync(out + "../index.md", idx);
console.log("generated", products.length, "product docs + index");
