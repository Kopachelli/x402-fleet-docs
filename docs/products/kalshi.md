---
name: kalshi
category: kalshi
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/kalshi
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# kalshi — x402 paid API

Kalshi public Trade API market data: events, markets, orderbook/status endpoints without auth for public data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/kalshi`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/markets`

List/search Kalshi markets.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max results |
| `cursor` | string | no | Pagination cursor |
| `status` | string | no | unopened, open, closed or settled |
| `series_ticker` | string | no | Series ticker filter |
| `event_ticker` | string | no | Event ticker filter |
| `tickers` | string | no | Comma-separated market tickers |

Example:

`GET https://specfleet.kopachelli.workers.dev/kalshi/v1/markets?limit=5&status=open`

### `GET /v1/markets/{ticker}`

Kalshi market detail by ticker.

| param | type | required | description |
|---|---|---|---|
| `ticker` | string | no | Market ticker |

Example:

`GET https://specfleet.kopachelli.workers.dev/kalshi/v1/markets/KXMVECROSSCATEGORY-S2026DM6Y7IUHDWR5QVEJ-L6RTQN5U5`

### `GET /v1/events`

List/search Kalshi events.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max results |
| `cursor` | string | no | Pagination cursor |
| `status` | string | no | Event status filter |
| `series_ticker` | string | no | Series ticker filter |
| `with_nested_markets` | string | no | true/false |

Example:

`GET https://specfleet.kopachelli.workers.dev/kalshi/v1/events?limit=5&status=open`

### `GET /v1/events/{ticker}`

Kalshi event detail by ticker.

| param | type | required | description |
|---|---|---|---|
| `ticker` | string | no | Event ticker |

Example:

`GET https://specfleet.kopachelli.workers.dev/kalshi/v1/events/KXMVECROSSCATEGORY-S2026DM6Y7IUHDWR5QVEJ`

### `GET /v1/exchange-status`

Kalshi exchange status.

Example:

`GET https://specfleet.kopachelli.workers.dev/kalshi/v1/exchange-status`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
