---
name: osf
category: research
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/osf
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# osf — x402 paid API

Open Science Framework API: nodes (projects) and preprints metadata. Free, no key for public data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/osf`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/nodes`

List public OSF nodes (projects).

| param | type | required | description |
|---|---|---|---|
| `page_size` | string | no | items per page |

Example:

`GET https://specfleet.kopachelli.workers.dev/osf/v1/nodes?page_size=5`

### `GET /v1/nodes/{id}`

Node (project) metadata by ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | node id, e.g. ckgp4 |

Example:

`GET https://specfleet.kopachelli.workers.dev/osf/v1/nodes/ckgp4`

### `GET /v1/preprints`

List OSF preprints.

| param | type | required | description |
|---|---|---|---|
| `page_size` | string | no | items per page |

Example:

`GET https://specfleet.kopachelli.workers.dev/osf/v1/preprints?page_size=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
