---
name: nhtsa
category: vehicles
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/nhtsa
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# nhtsa — x402 paid API

NHTSA vehicle data: VIN decoding (make, model, year, engine, plant) and safety recalls by make/model/year. Use when an agent needs US vehicle data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/nhtsa`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/vin/{vin}`

Decode a 17-char VIN into make, model, model year, engine, transmission, plant.

| param | type | required | description |
|---|---|---|---|
| `vin` | string | no | 17-character VIN |

Example:

`GET https://specfleet.kopachelli.workers.dev/nhtsa/v1/vin/1FTFW1ET5DFC10312`

### `GET /v1/recalls`

Safety recalls; params make, model, modelYear (e.g. Honda Civic 2020).

| param | type | required | description |
|---|---|---|---|
| `make` | string | no |  |
| `model` | string | no |  |
| `modelYear` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/nhtsa/v1/recalls?make=Honda&model=Civic&modelYear=2020`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
