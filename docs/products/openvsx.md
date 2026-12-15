---
name: openvsx
category: vscode
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/openvsx
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# openvsx — x402 paid API

Eclipse Open VSX registry API: search and fetch VS Code extension metadata.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/openvsx`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search Open VSX extensions.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | Search query, e.g. python |
| `size` | string | no | Max results, default 10 |
| `sortBy` | string | no | Sort field |
| `sortOrder` | string | no | Sort order |

Example:

`GET https://specfleet.kopachelli.workers.dev/openvsx/v1/search?query=python&size=5`

### `GET /v1/extension/{namespace}/{name}`

Open VSX extension details: versions, downloads, publisher.

| param | type | required | description |
|---|---|---|---|
| `namespace` | string | no | Publisher namespace, e.g. ms-python |
| `name` | string | no | Extension name, e.g. python |

Example:

`GET https://specfleet.kopachelli.workers.dev/openvsx/v1/extension/ms-python/python`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
