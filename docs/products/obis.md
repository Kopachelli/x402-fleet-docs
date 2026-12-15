---
name: obis
category: biodiversity
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/obis
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# obis — x402 paid API

OBIS (Ocean Biodiversity Information System): marine species occurrence search and checklist lookup.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/obis`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/occurrences`

Search OBIS marine species occurrence records.

| param | type | required | description |
|---|---|---|---|
| `scientificname` | string | no | scientific name, e.g. Carcharodon carcharias |
| `size` | string | no | max results |
| `startdate` | string | no | start date YYYY-MM-DD |
| `enddate` | string | no | end date YYYY-MM-DD |
| `depth` | string | no | depth range in meters |

Example:

`GET https://specfleet.kopachelli.workers.dev/obis/v1/occurrences?scientificname=Carcharodon%20carcharias&size=5`

### `GET /v1/checklist`

Checklist of taxa at a location or for a taxon ID.

| param | type | required | description |
|---|---|---|---|
| `taxonid` | string | no | taxon ID |
| `size` | string | no | max results |

Example:

`GET https://specfleet.kopachelli.workers.dev/obis/v1/checklist?taxonid=219295`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
