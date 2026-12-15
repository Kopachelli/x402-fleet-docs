---
name: chembl
category: chemistry
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/chembl
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# chembl — x402 paid API

ChEMBL bioactivity database API (EBI): molecules, targets, assays, activities, documents. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/chembl`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/molecule/{id}`

Full molecule record by ChEMBL ID, e.g. CHEMBL25.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | ChEMBL molecule ID, e.g. CHEMBL25 |

Example:

`GET https://specfleet.kopachelli.workers.dev/chembl/v1/molecule/CHEMBL25`

### `GET /v1/molecule/search`

Search molecules by name or ChEMBL ID.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. aspirin |
| `limit` | string | no | max results |

Example:

`GET https://specfleet.kopachelli.workers.dev/chembl/v1/molecule/search?q=aspirin&limit=5`

### `GET /v1/target/{id}`

Target record by ChEMBL target ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | ChEMBL target ID, e.g. CHEMBL203 |

Example:

`GET https://specfleet.kopachelli.workers.dev/chembl/v1/target/CHEMBL203`

### `GET /v1/document/{id}`

Publication/document record by ChEMBL document ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | ChEMBL document ID, e.g. CHEMBL1140511 |

Example:

`GET https://specfleet.kopachelli.workers.dev/chembl/v1/document/CHEMBL1140511`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
