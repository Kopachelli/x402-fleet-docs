---
name: dbpedia
category: encyclopedia
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/dbpedia
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# dbpedia — x402 paid API

DBpedia structured encyclopedia data: fetch JSON facts about any entity by name, or run SPARQL queries

- **Base URL:** `https://specfleet.kopachelli.workers.dev/dbpedia`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/entity/{name}`

Get DBpedia JSON facts for an entity (e.g. Albert_Einstein)

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | DBpedia resource name with underscores, e.g. Albert_Einstein |

Example:

`GET https://specfleet.kopachelli.workers.dev/dbpedia/v1/entity/Albert_Einstein`

### `GET /v1/sparql`

Run a SPARQL query against the DBpedia endpoint (results as JSON)

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | SPARQL SELECT query |

Example:

`GET https://specfleet.kopachelli.workers.dev/dbpedia/v1/sparql?query=SELECT%20%3Fs%20%3Fp%20%3Fo%20WHERE%20%7B%20%3Fs%20%3Fp%20%3Fo%20%7D%20LIMIT%203`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
