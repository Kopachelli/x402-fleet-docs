---
name: golang-proxy
category: golang
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/golang-proxy
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# golang-proxy — x402 paid API

Go module proxy protocol: latest version, version info for any public Go module. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/golang-proxy`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/{module}/@latest`

Latest version of a Go module, e.g. github.com/caddyserver/caddy/v2.

| param | type | required | description |
|---|---|---|---|
| `module` | string | no | module path, e.g. github.com/caddyserver/caddy/v2 |

Example:

`GET https://specfleet.kopachelli.workers.dev/golang-proxy/v1/github.com%2Fcaddyserver%2Fcaddy%2Fv2/@latest`

### `GET /v1/{module}/@v/{version}.info`

Version info (commit, timestamp) for a specific Go module version.

| param | type | required | description |
|---|---|---|---|
| `module` | string | no | module path |
| `version` | string | no | version, e.g. v2.11.9 |

Example:

`GET https://specfleet.kopachelli.workers.dev/golang-proxy/v1/github.com%2Fcaddyserver%2Fcaddy%2Fv2/@v/v2.11.9.info`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
