---
name: pride
category: proteomics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/pride
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# pride — x402 paid API

PRIDE Archive (EMBL-EBI): search proteomics projects by keyword and fetch project details.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/pride`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/projects`

Search PRIDE proteomics projects by keyword.

| param | type | required | description |
|---|---|---|---|
| `keyword` | string | no | keyword e.g. lung, cancer |
| `size` | string | no | page size |
| `page` | string | no | page number |

Example:

`GET https://specfleet.kopachelli.workers.dev/pride/v1/projects?keyword=lung&size=3`

### `GET /v1/projects/{acc}`

Get a PRIDE project by accession (e.g. PXD001357).

| param | type | required | description |
|---|---|---|---|
| `acc` | string | no | project accession e.g. PXD001357 |

Example:

`GET https://specfleet.kopachelli.workers.dev/pride/v1/projects/PXD001357`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
