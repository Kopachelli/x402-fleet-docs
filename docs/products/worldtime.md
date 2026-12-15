---
name: worldtime
category: time
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/worldtime
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# worldtime — x402 paid API

World time and timezone data via WorldTimeAPI-compatible host (worldtime.timezone.io)

- **Base URL:** `https://specfleet.kopachelli.workers.dev/worldtime`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/timezone`

Current time for an IANA timezone, e.g. Europe/London

| param | type | required | description |
|---|---|---|---|
| `tz` | string | no | IANA timezone, e.g. Europe/London |

Example:

`GET https://specfleet.kopachelli.workers.dev/worldtime/v1/timezone?tz=Europe%2FLondon`

### `GET /v1/timezones`

List all available IANA timezone names

Example:

`GET https://specfleet.kopachelli.workers.dev/worldtime/v1/timezones`

### `GET /v1/ip`

Current time for the caller/egress IP

Example:

`GET https://specfleet.kopachelli.workers.dev/worldtime/v1/ip`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
