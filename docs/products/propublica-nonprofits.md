---
name: propublica-nonprofits
category: nonprofit
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/propublica-nonprofits
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# propublica-nonprofits — x402 paid API

ProPublica Nonprofit Explorer API: search IRS Form 990 nonprofit organizations and fetch organization details by EIN.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/propublica-nonprofits`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search nonprofit organizations by keyword, state, city, NTEE group and data source.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Keyword search, supports +required and -excluded terms |
| `page` | string | no | Zero-indexed page |
| `per_page` | string | no | Results per page |
| `state` | string | no | Two-letter state/territory code, mapped to state[id] |
| `ntee` | string | no | NTEE major group 1-10, mapped to ntee[id] |
| `city` | string | no | City filter |
| `sort` | string | no | Sort field |
| `data_source` | string | no | Data source filter |
| `output` | string | no | Output modifier |

Example:

`GET https://specfleet.kopachelli.workers.dev/propublica-nonprofits/v1/search?q=university&state=CA&ntee=2&page=0&per_page=5`

### `GET /v1/organizations/{ein}`

Nonprofit organization details and filings summary by EIN (digits only).

| param | type | required | description |
|---|---|---|---|
| `ein` | string | no | Employer Identification Number, e.g. 842586731 |
| `data_source` | string | no | Optional data source filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/propublica-nonprofits/v1/organizations/842586731`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
