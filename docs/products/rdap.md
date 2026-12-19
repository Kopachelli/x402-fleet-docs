---
name: rdap
category: domain
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/rdap
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# rdap — x402 paid API

Domain and IP registration data via RDAP (successor to WHOIS, free JSON). Use when an agent needs registrar, dates, nameservers, or abuse contacts.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/rdap`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/domain/{domain}`

RDAP record for a domain: registrar, created/expiry dates, nameservers, status.

| param | type | required | description |
|---|---|---|---|
| `domain` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/rdap/v1/domain/cloudflare.com`

### `GET /v1/ip/{ip}`

RDAP/RIR record for an IP or CIDR: owner, country, allocation dates.

| param | type | required | description |
|---|---|---|---|
| `ip` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/rdap/v1/ip/8.8.8.8`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
