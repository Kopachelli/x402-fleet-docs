---
name: exoplanet
category: exoplanets
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/exoplanet
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# exoplanet — x402 paid API

NASA Exoplanet Archive: confirmed exoplanets via ADQL. Get top planets by orbital period or run custom SELECT. Returns CSV.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/exoplanet`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/top`

20 shortest-orbital-period confirmed exoplanets (CSV).

Example:

`GET https://specfleet.kopachelli.workers.dev/exoplanet/v1/top`

### `GET /v1/query`

Custom ADQL SELECT on exoplanets (use TOP not LIMIT). Returns CSV. Example: SELECT TOP 5 pl_name,pl_rade FROM pscomppars WHERE pl_rade>1.5

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | Full ADQL SELECT statement |

Example:

`GET https://specfleet.kopachelli.workers.dev/exoplanet/v1/query?query=SELECT%20TOP%205%20pl_name%2Cpl_rade%2Cpl_bmasse%20FROM%20pscomppars%20WHERE%20pl_rade%3E1.5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
