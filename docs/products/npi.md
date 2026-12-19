---
name: npi
category: npi
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/npi
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# npi — x402 paid API

US NPI Registry API: search healthcare providers/organizations by name, specialty, location or NPI number.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/npi`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search the NPI registry (version 2.1).

| param | type | required | description |
|---|---|---|---|
| `first_name` | string | no | provider first name |
| `last_name` | string | no | provider last name |
| `organization_name` | string | no | organization name |
| `city` | string | no | city |
| `state` | string | no | 2-letter state |
| `postal_code` | string | no | postal code |
| `taxonomy_description` | string | no | specialty e.g. Cardiology |
| `enumeration_type` | string | no | NPI-1 individual or NPI-2 organization |
| `number` | string | no | exact NPI number |
| `limit` | string | no | max results |

Example:

`GET https://specfleet.kopachelli.workers.dev/npi/v1/search?last_name=Smith&state=CA&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
