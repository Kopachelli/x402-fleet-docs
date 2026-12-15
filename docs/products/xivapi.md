---
name: xivapi
category: ffxiv
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/xivapi
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# xivapi — x402 paid API

Final Fantasy XIV XIVAPI search: search items and lore by XIVAPI query syntax

- **Base URL:** `https://specfleet.kopachelli.workers.dev/xivapi`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search XIVAPI sheets (Item, Action, etc). queries syntax e.g. name~"ifrit"

| param | type | required | description |
|---|---|---|---|
| `stacks` | string | no | sheet name e.g. Item, Action, Mount |
| `queries` | string | no | XIVAPI query e.g. name~"ifrit" (URL-encode ~ and quotes) |

Example:

`GET https://specfleet.kopachelli.workers.dev/xivapi/v1/search?stacks=Item&queries=name~%2522ifrit%2522`

### `GET /v1/lore`

Search XIVAPI lore sheets (PlaceName, World, etc)

| param | type | required | description |
|---|---|---|---|
| `stacks` | string | no | lore sheet e.g. World, PlaceName |
| `queries` | string | no | XIVAPI query |

Example:

`GET https://specfleet.kopachelli.workers.dev/xivapi/v1/lore?stacks=World&queries=name~%22limsa%22`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
