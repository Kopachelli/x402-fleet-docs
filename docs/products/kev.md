---
name: kev
category: security
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/kev
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# kev — x402 paid API

Use when an agent handles software, dependencies, or infrastructure and needs to know whether a CVE is actively exploited in the wild right now - not just theoretically severe. The complete CISA Known Exploited Vulnerabilities catalog with due dates and ransomware-use flags, refreshed from the authoritative feed.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/kev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/catalog`

Complete CISA KEV catalog: known exploited vulnerabilities with due dates and ransomware flags.

Example:

`GET https://specfleet.kopachelli.workers.dev/kev/v1/catalog`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
