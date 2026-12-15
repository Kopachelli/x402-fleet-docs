---
name: sec-edgar
category: finance
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/sec-edgar
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# sec-edgar — x402 paid API

SEC EDGAR company filings data: submissions metadata and XBRL company facts

- **Base URL:** `https://specfleet.kopachelli.workers.dev/sec-edgar`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/company/{cik}`

SEC EDGAR submissions JSON for a company (CIK)

| param | type | required | description |
|---|---|---|---|
| `cik` | string | no | CIK number, 10-digit padded, e.g. 0000320193 |

Example:

`GET https://specfleet.kopachelli.workers.dev/sec-edgar/v1/company/0000320193`

### `GET /v1/companyfacts/{cik}`

SEC XBRL company facts (all reported financial concepts) for a CIK

| param | type | required | description |
|---|---|---|---|
| `cik` | string | no | CIK number, 10-digit padded, e.g. 0000320193 |

Example:

`GET https://specfleet.kopachelli.workers.dev/sec-edgar/v1/companyfacts/0000320193`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
