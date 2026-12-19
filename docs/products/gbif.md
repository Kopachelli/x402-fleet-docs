---
name: gbif
category: biodiversity
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/gbif
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# gbif — x402 paid API

GBIF biodiversity data: species search/match by name and species detail, plus occurrence search.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/gbif`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/species/search`

Search GBIF species by name.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | species name query, e.g. Panthera tigris |
| `limit` | string | no | max results |
| `rank` | string | no | optional taxonomic rank filter e.g. SPECIES |

Example:

`GET https://specfleet.kopachelli.workers.dev/gbif/v1/species/search?q=Panthera%20tigris&limit=5`

### `GET /v1/species/match`

Match a scientific name to the best GBIF taxon.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | scientific name to match |

Example:

`GET https://specfleet.kopachelli.workers.dev/gbif/v1/species/match?name=Panthera%20tigris`

### `GET /v1/species/{key}`

Full taxon record by GBIF usage key.

| param | type | required | description |
|---|---|---|---|
| `key` | string | no | GBIF usage key, e.g. 5219416 |

Example:

`GET https://specfleet.kopachelli.workers.dev/gbif/v1/species/5219416`

### `GET /v1/occurrences`

Search GBIF species occurrence records.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | query, e.g. a species name or country |
| `limit` | string | no | max results |
| `country` | string | no | ISO country code filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/gbif/v1/occurrences?q=tiger&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
