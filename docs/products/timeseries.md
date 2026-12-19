---
name: timeseries
category: crypto
price_usdc: "0.001-0.10"
url: https://timeseries.kopachelli.workers.dev
endpoints: 10
networks: "eip155:8453+137+42161+480"
---
# timeseries — x402 paid API

Use when an agent needs historical crypto market context - what a pair traded at in the past or the spread between exchanges - rather than a live quote. Archived snapshots and spread queries across MEXC, Gate.io, Bybit, OKX, and Kraken.

- **Base URL:** `https://timeseries.kopachelli.workers.dev`
- **Price:** 0.001-0.10 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 10
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/quotes`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/quotes?source=mexc&quote=USDT — $0.01`

### `GET /v1/quote/{symbol}`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/quote/BTC — $0.001`

### `GET /v1/history/{symbol}`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/history/BTC?from=2025-01-01 — $0.005`

### `GET /v1/history/batch`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/history/batch?symbols=BTC,ETH,SOL — $0.02`

### `GET /v1/snapshots`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/snapshots — $0.001`

### `GET /v1/spreads`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/spreads?min_volume=500000 — $0.01`

### `GET /v1/top-volume`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/top-volume?limit=50 — $0.005`

### `GET /v1/movers`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/movers?limit=25 — $0.005`

### `GET /v1/coverage`
Example:

`GET https://timeseries.kopachelli.workers.devGET /v1/coverage — $0.005`

### `POST /v1/collect`
Example:

`POST https://timeseries.kopachelli.workers.devPOST /v1/collect — $0.10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
