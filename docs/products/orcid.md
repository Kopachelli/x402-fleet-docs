---
name: orcid
category: researchers
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/orcid
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# orcid — x402 paid API

ORCID public API: researcher profiles, works, affiliations by ORCID iD or search. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/orcid`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/record/{orcid}`

ORCID record summary for a researcher iD (0000-0002-1825-0097 format).

| param | type | required | description |
|---|---|---|---|
| `orcid` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/orcid/v1/record/0000-0002-1825-0097`

### `GET /v1/search`

Search ORCID records by name or affiliation. Params: q.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/orcid/v1/search?q=Marie%20Curie`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
