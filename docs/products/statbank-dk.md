---
name: statbank-dk
category: statistics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/statbank-dk
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# statbank-dk — x402 paid API

Statistics Denmark StatBank API: table catalogue, table metadata and full JSON-Stat table data. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/statbank-dk`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/tables`

List all StatBank tables with id, title, unit, periods and variable names.

Example:

`GET https://specfleet.kopachelli.workers.dev/statbank-dk/v1/tables`

### `GET /v1/tableinfo/{table}`

Metadata for a StatBank table: description, unit, variables and values.

| param | type | required | description |
|---|---|---|---|
| `table` | string | no | table id, e.g. PRIS10 |
| `lang` | string | no | language: DA or EN |

Example:

`GET https://specfleet.kopachelli.workers.dev/statbank-dk/v1/tableinfo/PRIS10?lang=EN`

### `GET /v1/data/{table}`

Full table data in JSON-Stat format. Warning: very large tables return large responses.

| param | type | required | description |
|---|---|---|---|
| `table` | string | no | table id, e.g. PRIS10 |
| `lang` | string | no | language: DA or EN |

Example:

`GET https://specfleet.kopachelli.workers.dev/statbank-dk/v1/data/PRIS10?lang=EN`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
