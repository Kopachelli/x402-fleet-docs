---
name: ensembl-info
category: ensembl
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ensembl-info
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# ensembl-info — x402 paid API

Use when an agent needs genome assembly metadata, species lists, or annotation statistics from Ensembl's information endpoints.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ensembl-info`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/info/species`

List all species available in this Ensembl release with assembly info.

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl-info/v1/info/species`

### `GET /v1/info/assembly/{species}`

Genome assembly metadata (top-level sequence, toplevel, repeats masked) for a species.

| param | type | required | description |
|---|---|---|---|
| `species` | string | no | species name e.g. human |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl-info/v1/info/assembly/human`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
