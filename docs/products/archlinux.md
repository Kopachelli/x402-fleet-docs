---
name: archlinux
category: arch
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/archlinux
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# archlinux — x402 paid API

Arch Linux official repos: package search and package details.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/archlinux`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search Arch Linux official repository packages.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | Package name to search |
| `repo` | string | no | Filter by repo: core, extra, multilib |
| `arch` | string | no | Filter by arch, e.g. x86_64, any |

Example:

`GET https://specfleet.kopachelli.workers.dev/archlinux/v1/search?name=wget&arch=x86_64`

### `GET /v1/package/{repo}/{arch}/{pkgname}`

Arch Linux package details: version, deps, size, maintainer.

| param | type | required | description |
|---|---|---|---|
| `repo` | string | no | Repo: core, extra, or multilib |
| `arch` | string | no | Architecture, e.g. x86_64 |
| `pkgname` | string | no | Package name, e.g. wget |

Example:

`GET https://specfleet.kopachelli.workers.dev/archlinux/v1/package/extra/x86_64/wget`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
