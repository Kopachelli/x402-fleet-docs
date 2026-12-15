---
name: empiar
category: structural-biology
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/empiar
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# empiar — x402 paid API

EMPIAR (Electron Microscopy Public Image Archive, EMBL-EBI): raw cryo-EM image dataset metadata by accession, lookup by linked EMDB entry, and latest citations.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/empiar`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/entry/{id}`

Full metadata for an EMPIAR entry by accession (e.g. EMPIAR-10002).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | EMPIAR accession e.g. EMPIAR-10002 |

Example:

`GET https://specfleet.kopachelli.workers.dev/empiar/v1/entry/EMPIAR-10002`

### `GET /v1/emdb_ref/{id}`

EMPIAR entries linked to an EMDB accession (e.g. EMD-3061).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | EMDB accession e.g. EMD-3061 |

Example:

`GET https://specfleet.kopachelli.workers.dev/empiar/v1/emdb_ref/EMD-3061`

### `GET /v1/latest_citations`

Latest publications citing EMPIAR datasets.

Example:

`GET https://specfleet.kopachelli.workers.dev/empiar/v1/latest_citations`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
