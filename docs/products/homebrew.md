---
name: homebrew
category: homebrew
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/homebrew
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# homebrew — x402 paid API

Homebrew package manager API: formulae and casks metadata from formulae.brew.sh.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/homebrew`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/formula/{name}`

Homebrew formula metadata: version, dependencies, homepage, license.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | Formula name, e.g. wget |

Example:

`GET https://specfleet.kopachelli.workers.dev/homebrew/v1/formula/wget`

### `GET /v1/cask/{name}`

Homebrew cask metadata for a macOS GUI app.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | Cask token, e.g. firefox |

Example:

`GET https://specfleet.kopachelli.workers.dev/homebrew/v1/cask/firefox`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
