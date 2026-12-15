---
name: dns-cloudflare
category: dns
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/dns-cloudflare
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# dns-cloudflare — x402 paid API

Cloudflare DNS-over-HTTPS JSON API (cloudflare-dns.com/dns-query): resolve A, AAAA, MX, TXT, NS, CNAME

- **Base URL:** `https://specfleet.kopachelli.workers.dev/dns-cloudflare`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/resolve`

Resolve a DNS name via Cloudflare DoH

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | domain name, e.g. example.com |
| `type` | string | no | record type, e.g. A, AAAA, MX, TXT, NS, CNAME |

Example:

`GET https://specfleet.kopachelli.workers.dev/dns-cloudflare/v1/resolve?name=example.com&type=A`

### `GET /v1/resolve/{name}`

Resolve a DNS name via path param

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | domain name, e.g. example.com |
| `type` | string | no | record type, e.g. A, AAAA, MX, TXT, NS, CNAME |

Example:

`GET https://specfleet.kopachelli.workers.dev/dns-cloudflare/v1/resolve/example.com?type=MX`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
